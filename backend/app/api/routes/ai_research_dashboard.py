"""AI Assistant, Career Research Jobs, and Personalized Dashboard routes."""

from datetime import datetime, timezone
from typing import Annotated
from fastapi import APIRouter, BackgroundTasks, Depends, HTTPException, Request, status
from sqlalchemy.orm import Session
from app.core.config import Settings, get_settings
from app.core.rate_limit import limiter
from app.core.security import AuthenticatedUser, ensure_profile_row, get_current_user
from app.db.database import SessionLocal, get_db
from app.db.models import (
    CareerPath,
    CareerRecommendation,
    CareerSource,
    ChatMessage,
    Conversation,
    ResearchJob,
    Roadmap,
    SavedCareer,
)
from app.schemas import (
    AIChatRequest,
    AIChatResponse,
    CareerPathResponse,
    CitationLink,
    CompareCareersRequest,
    CompareCareersResponse,
    DashboardResponse,
    ExplainCareerRequest,
    ExplainCareerResponse,
    RecommendationItemResponse,
    ResearchCareerRequest,
    ResearchJobResponse,
    RoadmapResponse,
    ScoreBreakdown,
)
from app.services.openai_service import (
    AIServiceError,
    compare_careers_ai,
    generate_career_explanation_ai,
    run_ai_chat,
)
from app.services.recommendation_engine import (
    compute_rule_based_score,
    rank_and_persist_recommendations,
)
from app.services.research_engine import run_career_research_job

ai_router = APIRouter(prefix="/api/ai", tags=["AI Career Assistant"])
research_router = APIRouter(prefix="/api/research", tags=["Career Research Engine"])
dashboard_router = APIRouter(prefix="/api/dashboard", tags=["Dashboard"])


@ai_router.post("/chat", response_model=AIChatResponse)
@limiter.limit("20/minute")
def ai_chat(
    request: Request,
    payload: AIChatRequest,
    user: Annotated[AuthenticatedUser, Depends(get_current_user)],
    db: Annotated[Session, Depends(get_db)],
    settings: Annotated[Settings, Depends(get_settings)],
):
    profile = ensure_profile_row(db, user)

    conversation: Conversation | None = None
    if payload.conversation_id:
        conversation = db.get(Conversation, payload.conversation_id)
        if not conversation:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Conversation not found.")
        if conversation.user_id != user.user_id:
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Access denied.")
    else:
        conversation = Conversation(user_id=user.user_id, title=payload.message.strip()[:80])
        db.add(conversation)
        db.flush()

    history = list(conversation.messages)
    careers = db.query(CareerPath).all()

    try:
        reply_text, citations, used_web = run_ai_chat(
            settings=settings,
            profile=profile,
            skills=list(profile.skills),
            history=history,
            user_message=payload.message.strip(),
            career_context=careers,
            use_web_search=payload.use_web_search,
        )
    except AIServiceError as exc:
        db.rollback()
        raise HTTPException(status_code=exc.status_code, detail=exc.message) from exc

    now = datetime.now(timezone.utc)
    db.add(
        ChatMessage(
            conversation_id=conversation.id,
            role="user",
            message=payload.message.strip(),
            citations=[],
            created_at=now,
        )
    )
    db.add(
        ChatMessage(
            conversation_id=conversation.id,
            role="assistant",
            message=reply_text,
            citations=[c.model_dump(mode="json") for c in citations],
            created_at=now,
        )
    )
    db.commit()

    return AIChatResponse(
        conversation_id=conversation.id,
        reply=reply_text,
        citations=citations,
        used_web_search=used_web,
        model=settings.openai_model,
    )


@ai_router.post("/explain-career", response_model=ExplainCareerResponse)
@limiter.limit("20/minute")
def ai_explain_career(
    request: Request,
    payload: ExplainCareerRequest,
    user: Annotated[AuthenticatedUser, Depends(get_current_user)],
    db: Annotated[Session, Depends(get_db)],
    settings: Annotated[Settings, Depends(get_settings)],
):
    profile = ensure_profile_row(db, user)
    career = db.get(CareerPath, payload.career_id)
    if not career:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Career path not found.")

    score, breakdown, _, _, _ = compute_rule_based_score(profile, list(profile.skills), career)
    sources = db.query(CareerSource).filter(CareerSource.career_id == career.id).all()

    try:
        explanation, citations = generate_career_explanation_ai(
            settings=settings,
            profile=profile,
            skills=list(profile.skills),
            career=career,
            sources=sources,
            match_score=score,
            score_note=breakdown.formula_note,
            use_web_search=payload.use_web_search,
        )
    except AIServiceError as exc:
        raise HTTPException(status_code=exc.status_code, detail=exc.message) from exc

    return ExplainCareerResponse(
        career_id=career.id,
        career_title=career.title,
        explanation=explanation,
        citations=citations,
        used_web_search=payload.use_web_search,
    )


@ai_router.post("/compare-careers", response_model=CompareCareersResponse)
@limiter.limit("20/minute")
def ai_compare_careers(
    request: Request,
    payload: CompareCareersRequest,
    user: Annotated[AuthenticatedUser, Depends(get_current_user)],
    db: Annotated[Session, Depends(get_db)],
    settings: Annotated[Settings, Depends(get_settings)],
):
    profile = ensure_profile_row(db, user)
    careers = db.query(CareerPath).filter(CareerPath.id.in_(payload.career_ids)).all()
    if len(careers) < 2:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Provide at least two valid career_ids to compare.",
        )

    try:
        notes = compare_careers_ai(
            settings=settings,
            profile=profile,
            skills=list(profile.skills),
            careers=careers,
        )
    except AIServiceError as exc:
        raise HTTPException(status_code=exc.status_code, detail=exc.message) from exc

    skill_sets = [set(c.starter_skills or []) for c in careers]
    shared_skills = sorted(set.intersection(*skill_sets)) if skill_sets else []
    sources = (
        db.query(CareerSource)
        .filter(CareerSource.career_id.in_([c.id for c in careers]))
        .all()
    )
    citations = [
        CitationLink(
            title=s.source_name,
            url=s.source_url,
            source_name=s.source_name,
            retrieved_at=s.retrieved_at,
            data_origin=s.data_origin if s.data_origin in ("live", "cached", "curated") else "curated",
        )
        for s in sources
    ]

    return CompareCareersResponse(
        careers=[CareerPathResponse.model_validate(c) for c in careers],
        comparison_notes=notes,
        shared_skills=shared_skills,
        citations=citations,
        ai_used=True,
    )


@research_router.post("/career", response_model=ResearchJobResponse, status_code=status.HTTP_202_ACCEPTED)
@limiter.limit("10/minute")
def trigger_career_research(
    request: Request,
    payload: ResearchCareerRequest,
    background_tasks: BackgroundTasks,
    user: Annotated[AuthenticatedUser, Depends(get_current_user)],
    db: Annotated[Session, Depends(get_db)],
    settings: Annotated[Settings, Depends(get_settings)],
):
    job = ResearchJob(
        requested_by=user.user_id,
        query=payload.query.strip(),
        career_id=payload.career_id,
        status="queued",
        result_summary={},
    )
    db.add(job)
    db.commit()
    db.refresh(job)

    background_tasks.add_task(
        run_career_research_job,
        job.id,
        settings,
        SessionLocal,
        payload.include_web_search,
    )
    return ResearchJobResponse.model_validate(job)


@research_router.get("/status/{job_id}", response_model=ResearchJobResponse)
def get_research_status(
    job_id: str,
    user: Annotated[AuthenticatedUser, Depends(get_current_user)],
    db: Annotated[Session, Depends(get_db)],
):
    job = db.get(ResearchJob, job_id)
    if not job:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Research job not found.")
    if job.requested_by != user.user_id:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Access denied.")
    return ResearchJobResponse.model_validate(job)


@dashboard_router.get("", response_model=DashboardResponse)
def get_personalized_dashboard(
    user: Annotated[AuthenticatedUser, Depends(get_current_user)],
    db: Annotated[Session, Depends(get_db)],
):
    profile = ensure_profile_row(db, user)
    careers = db.query(CareerPath).all()

    recs_rows = (
        db.query(CareerRecommendation)
        .filter(CareerRecommendation.user_id == profile.user_id)
        .order_by(CareerRecommendation.match_score.desc())
        .all()
    )
    if not recs_rows and careers:
        scored = rank_and_persist_recommendations(db, profile, list(profile.skills), careers)
        recommendations = [
            RecommendationItemResponse(
                career=CareerPathResponse.model_validate(c),
                match_score=score,
                score_breakdown=breakdown,
                explanation=explanation,
                matched_skills=matched_skills,
                next_skills=next_skills,
            )
            for c, score, breakdown, explanation, matched_skills, next_skills in scored
        ]
    else:
        career_map = {c.id: c for c in careers}
        recommendations = [
            RecommendationItemResponse(
                career=CareerPathResponse.model_validate(career_map[r.career_id]),
                match_score=r.match_score,
                score_breakdown=ScoreBreakdown.model_validate(r.score_breakdown),
                explanation=r.explanation,
                matched_skills=list(r.matched_skills or []),
                next_skills=list(r.next_skills or []),
            )
            for r in recs_rows
            if r.career_id in career_map
        ]

    roadmaps = (
        db.query(Roadmap)
        .filter(Roadmap.user_id == profile.user_id)
        .order_by(Roadmap.updated_at.desc())
        .all()
    )
    saved = db.query(SavedCareer).filter(SavedCareer.user_id == profile.user_id).all()
    latest_conv = (
        db.query(Conversation)
        .filter(Conversation.user_id == profile.user_id)
        .order_by(Conversation.created_at.desc())
        .first()
    )

    return DashboardResponse(
        profile=profile,
        recommendations=recommendations,
        roadmaps=[RoadmapResponse.model_validate(r) for r in roadmaps],
        saved_career_ids=[s.career_id for s in saved],
        career_ticker_titles=[c.title for c in careers],
        latest_conversation_id=latest_conv.id if latest_conv else None,
    )
