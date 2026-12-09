"""Personalized recommendation & career comparison routes."""

from typing import Annotated
from fastapi import APIRouter, Depends, HTTPException, Request, status
from sqlalchemy.orm import Session
from app.core.config import Settings, get_settings
from app.core.rate_limit import limiter
from app.core.security import AuthenticatedUser, ensure_profile_row, get_current_user
from app.db.database import get_db
from app.db.models import CareerPath, CareerRecommendation, CareerSource
from app.schemas import (
    CareerPathResponse,
    CitationLink,
    CompareCareersRequest,
    CompareCareersResponse,
    RecommendationItemResponse,
    ScoreBreakdown,
)
from app.services.openai_service import AIServiceError, compare_careers_ai
from app.services.recommendation_engine import rank_and_persist_recommendations

router = APIRouter(prefix="/api/recommendations", tags=["Recommendations"])


@router.post("/generate", response_model=list[RecommendationItemResponse])
@limiter.limit("30/minute")
def generate_recommendations(
    request: Request,
    user: Annotated[AuthenticatedUser, Depends(get_current_user)],
    db: Annotated[Session, Depends(get_db)],
):
    profile = ensure_profile_row(db, user)
    careers = db.query(CareerPath).all()
    if not careers:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Career catalog is empty. Run database seeding first.",
        )

    scored = rank_and_persist_recommendations(db, profile, list(profile.skills), careers)
    return [
        RecommendationItemResponse(
            career=CareerPathResponse.model_validate(career),
            match_score=score,
            score_breakdown=breakdown,
            explanation=explanation,
            matched_skills=matched_skills,
            next_skills=next_skills,
        )
        for career, score, breakdown, explanation, matched_skills, next_skills in scored
    ]


@router.get("/my", response_model=list[RecommendationItemResponse])
def get_my_recommendations(
    user: Annotated[AuthenticatedUser, Depends(get_current_user)],
    db: Annotated[Session, Depends(get_db)],
):
    profile = ensure_profile_row(db, user)
    rows = (
        db.query(CareerRecommendation)
        .filter(CareerRecommendation.user_id == profile.user_id)
        .order_by(CareerRecommendation.match_score.desc())
        .all()
    )
    if not rows:
        careers = db.query(CareerPath).all()
        scored = rank_and_persist_recommendations(db, profile, list(profile.skills), careers)
        return [
            RecommendationItemResponse(
                career=CareerPathResponse.model_validate(career),
                match_score=score,
                score_breakdown=breakdown,
                explanation=explanation,
                matched_skills=matched_skills,
                next_skills=next_skills,
            )
            for career, score, breakdown, explanation, matched_skills, next_skills in scored
        ]

    output: list[RecommendationItemResponse] = []
    for rec in rows:
        career = db.get(CareerPath, rec.career_id)
        if not career:
            continue
        output.append(
            RecommendationItemResponse(
                career=CareerPathResponse.model_validate(career),
                match_score=rec.match_score,
                score_breakdown=ScoreBreakdown.model_validate(rec.score_breakdown),
                explanation=rec.explanation,
                matched_skills=list(rec.matched_skills or []),
                next_skills=list(rec.next_skills or []),
            )
        )
    return output


@router.post("/compare", response_model=CompareCareersResponse)
@limiter.limit("20/minute")
def compare_recommendations(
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

    ai_used = False
    try:
        notes = compare_careers_ai(
            settings=settings,
            profile=profile,
            skills=list(profile.skills),
            careers=careers,
        )
        ai_used = True
    except AIServiceError:
        notes = (
            f"Comparing {' vs. '.join(c.title for c in careers)} for {profile.name} "
            f"({profile.weekly_hours} hrs/week, {profile.learning_style}). "
            + (
                f"Shared starter skills include {', '.join(shared_skills)}."
                if shared_skills
                else "Each path builds a distinct starter toolkit."
            )
        )

    return CompareCareersResponse(
        careers=[CareerPathResponse.model_validate(c) for c in careers],
        comparison_notes=notes,
        shared_skills=shared_skills,
        citations=citations,
        ai_used=ai_used,
    )
