"""Four-week roadmap CRUD, AI generation, and step progress routes."""

from typing import Annotated
from fastapi import APIRouter, Depends, HTTPException, Request, status
from sqlalchemy.orm import Session
from app.core.config import Settings, get_settings
from app.core.rate_limit import limiter
from app.core.security import AuthenticatedUser, ensure_profile_row, get_current_user
from app.db.database import get_db
from app.db.models import CareerPath, Roadmap
from app.schemas import (
    RoadmapGenerateRequest,
    RoadmapResponse,
    RoadmapSaveRequest,
    RoadmapStepPatchRequest,
    RoadmapStepResponse,
)
from app.services.openai_service import AIServiceError
from app.services.roadmap_service import (
    generate_and_save_roadmap,
    save_validated_roadmap,
    toggle_roadmap_step,
)

router = APIRouter(prefix="/api/roadmaps", tags=["Roadmaps"])


@router.post("/generate", response_model=RoadmapResponse)
@limiter.limit("12/minute")
def generate_roadmap(
    request: Request,
    payload: RoadmapGenerateRequest,
    user: Annotated[AuthenticatedUser, Depends(get_current_user)],
    db: Annotated[Session, Depends(get_db)],
    settings: Annotated[Settings, Depends(get_settings)],
):
    profile = ensure_profile_row(db, user)
    career = db.get(CareerPath, payload.career_id)
    if not career:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Career path not found.")

    try:
        roadmap = generate_and_save_roadmap(
            db,
            settings=settings,
            profile=profile,
            skills=list(profile.skills),
            career=career,
            preserve_completed=payload.preserve_completed,
        )
    except AIServiceError as exc:
        raise HTTPException(status_code=exc.status_code, detail=exc.message) from exc

    return RoadmapResponse.model_validate(roadmap)


@router.post("/save", response_model=RoadmapResponse)
def save_roadmap(
    payload: RoadmapSaveRequest,
    user: Annotated[AuthenticatedUser, Depends(get_current_user)],
    db: Annotated[Session, Depends(get_db)],
):
    profile = ensure_profile_row(db, user)
    career = db.get(CareerPath, payload.career_id)
    if not career:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Career path not found.")

    roadmap = save_validated_roadmap(
        db,
        user_id=profile.user_id,
        career=career,
        weekly_hours=payload.weekly_hours or profile.weekly_hours,
        learning_style=payload.learning_style or profile.learning_style,
        plan=payload.generated_plan,
        ai_generated=False,
        preserve_completed=payload.preserve_completed,
    )
    return RoadmapResponse.model_validate(roadmap)


@router.get("/my", response_model=list[RoadmapResponse])
def list_my_roadmaps(
    user: Annotated[AuthenticatedUser, Depends(get_current_user)],
    db: Annotated[Session, Depends(get_db)],
):
    ensure_profile_row(db, user)
    rows = (
        db.query(Roadmap)
        .filter(Roadmap.user_id == user.user_id)
        .order_by(Roadmap.updated_at.desc())
        .all()
    )
    return [RoadmapResponse.model_validate(r) for r in rows]


@router.get("/{roadmap_id}", response_model=RoadmapResponse)
def get_roadmap(
    roadmap_id: str,
    user: Annotated[AuthenticatedUser, Depends(get_current_user)],
    db: Annotated[Session, Depends(get_db)],
):
    roadmap = db.get(Roadmap, roadmap_id)
    if not roadmap:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Roadmap not found.")
    if roadmap.user_id != user.user_id:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Access denied.")
    return RoadmapResponse.model_validate(roadmap)


@router.patch("/steps/{step_id}", response_model=RoadmapStepResponse)
def update_roadmap_step(
    step_id: str,
    payload: RoadmapStepPatchRequest,
    user: Annotated[AuthenticatedUser, Depends(get_current_user)],
    db: Annotated[Session, Depends(get_db)],
):
    step = toggle_roadmap_step(
        db, user_id=user.user_id, step_id=step_id, completed=payload.completed
    )
    return RoadmapStepResponse.model_validate(step)


@router.delete("/{roadmap_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_roadmap(
    roadmap_id: str,
    user: Annotated[AuthenticatedUser, Depends(get_current_user)],
    db: Annotated[Session, Depends(get_db)],
):
    roadmap = db.get(Roadmap, roadmap_id)
    if not roadmap:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Roadmap not found.")
    if roadmap.user_id != user.user_id:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Access denied.")
    db.delete(roadmap)
    db.commit()
    return None
