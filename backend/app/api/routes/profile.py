"""Student profile, survey persistence, skills, and saved bookmarks routes."""

from datetime import datetime, timezone
from typing import Annotated
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.core.security import AuthenticatedUser, ensure_profile_row, get_current_user
from app.db.database import get_db
from app.db.models import CareerPath, Profile, SavedCareer, Skill
from app.schemas import ProfileResponse, ProfileUpsertRequest, SkillInput

router = APIRouter(prefix="/api/profile", tags=["Student Profile"])


def _upsert_profile_and_skills(
    db: Session,
    user: AuthenticatedUser,
    payload: ProfileUpsertRequest,
    *,
    mark_survey_completed: bool | None = None,
) -> Profile:
    profile = ensure_profile_row(db, user)
    now = datetime.now(timezone.utc)

    profile.name = payload.name.strip() or profile.name
    profile.interests = payload.interests
    profile.hobbies = payload.hobbies
    profile.dream_job = payload.dream_job.strip()
    profile.favorite_subjects = payload.favorite_subjects
    profile.work_preferences = payload.work_preferences
    profile.weekly_hours = payload.weekly_hours
    profile.learning_style = payload.learning_style.strip()
    profile.experience_level = payload.experience_level.strip()
    profile.headline_tag = payload.headline_tag.strip() or "Curious Explorer"
    profile.school_or_focus = payload.school_or_focus.strip()
    profile.bio = payload.bio.strip()
    profile.accent_color = payload.accent_color
    profile.paper_tone = payload.paper_tone
    profile.updated_at = now

    if mark_survey_completed is not None:
        profile.survey_completed = mark_survey_completed
    elif payload.survey_completed is not None:
        profile.survey_completed = payload.survey_completed

    # Replace skills cleanly, deduplicating by lowercase skill name
    normalized_skills: dict[str, SkillInput] = {}
    for item in payload.skills:
        if isinstance(item, str):
            clean = item.strip()[:120]
            if clean:
                normalized_skills[clean.lower()] = SkillInput(name=clean, confidence=2)
        else:
            clean = item.name.strip()[:120]
            if clean:
                normalized_skills[clean.lower()] = SkillInput(
                    name=clean, confidence=item.confidence
                )

    for old in list(profile.skills):
        db.delete(old)
    db.flush()

    for sk in normalized_skills.values():
        db.add(
            Skill(
                user_id=profile.user_id,
                name=sk.name,
                confidence=sk.confidence,
                created_at=now,
            )
        )

    db.commit()
    db.refresh(profile)
    return profile


@router.get("", response_model=ProfileResponse)
def get_profile(
    user: Annotated[AuthenticatedUser, Depends(get_current_user)],
    db: Annotated[Session, Depends(get_db)],
):
    return ensure_profile_row(db, user)


@router.post("", response_model=ProfileResponse)
def save_survey_profile(
    payload: ProfileUpsertRequest,
    user: Annotated[AuthenticatedUser, Depends(get_current_user)],
    db: Annotated[Session, Depends(get_db)],
):
    return _upsert_profile_and_skills(
        db,
        user,
        payload,
        mark_survey_completed=True if payload.survey_completed is None else payload.survey_completed,
    )


@router.put("", response_model=ProfileResponse)
def update_profile(
    payload: ProfileUpsertRequest,
    user: Annotated[AuthenticatedUser, Depends(get_current_user)],
    db: Annotated[Session, Depends(get_db)],
):
    return _upsert_profile_and_skills(db, user, payload)


@router.get("/survey", response_model=ProfileResponse)
def get_saved_survey(
    user: Annotated[AuthenticatedUser, Depends(get_current_user)],
    db: Annotated[Session, Depends(get_db)],
):
    return ensure_profile_row(db, user)


@router.post("/saved-careers/{career_id}")
def toggle_saved_career(
    career_id: str,
    user: Annotated[AuthenticatedUser, Depends(get_current_user)],
    db: Annotated[Session, Depends(get_db)],
):
    ensure_profile_row(db, user)
    career = db.get(CareerPath, career_id)
    if not career:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Career path not found.")

    existing = (
        db.query(SavedCareer)
        .filter(SavedCareer.user_id == user.user_id, SavedCareer.career_id == career_id)
        .first()
    )
    if existing:
        db.delete(existing)
        db.commit()
        return {"career_id": career_id, "saved": False}

    db.add(SavedCareer(user_id=user.user_id, career_id=career_id, notes=""))
    db.commit()
    return {"career_id": career_id, "saved": True}
