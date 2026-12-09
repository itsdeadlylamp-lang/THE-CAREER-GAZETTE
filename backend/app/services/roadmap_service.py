"""Four-Week Roadmap Service.

Handles persisting validated AI-generated four-week plans into `roadmaps` + `roadmap_steps`,
preserving completed steps across regeneration when requested, and enforcing user ownership.
"""

from datetime import datetime, timezone
from fastapi import HTTPException, status
from sqlalchemy.orm import Session
from app.db.models import CareerPath, CareerSource, Profile, Roadmap, RoadmapStep, Skill
from app.schemas import FourWeekRoadmapAIOutput
from app.services.openai_service import generate_structured_roadmap_ai


def save_validated_roadmap(
    db: Session,
    *,
    user_id: str,
    career: CareerPath,
    weekly_hours: int,
    learning_style: str,
    plan: FourWeekRoadmapAIOutput,
    ai_generated: bool = True,
    preserve_completed: bool = True,
) -> Roadmap:
    now = datetime.now(timezone.utc)
    existing = (
        db.query(Roadmap)
        .filter(Roadmap.user_id == user_id, Roadmap.career_id == career.id)
        .first()
    )

    previously_completed_tasks: set[str] = set()
    if existing:
        if preserve_completed:
            previously_completed_tasks = {
                step.task.strip().lower()
                for step in existing.steps
                if step.completed
            }
        existing.weekly_hours = weekly_hours
        existing.learning_style = learning_style
        existing.ai_generated = ai_generated
        existing.updated_at = now
        for old_step in list(existing.steps):
            db.delete(old_step)
        db.flush()
        roadmap = existing
    else:
        roadmap = Roadmap(
            user_id=user_id,
            career_id=career.id,
            career_title=career.title,
            duration_weeks=4,
            weekly_hours=weekly_hours,
            learning_style=learning_style,
            ai_generated=ai_generated,
            created_at=now,
            updated_at=now,
        )
        db.add(roadmap)
        db.flush()

    for week in plan.weeks:
        for idx, item in enumerate(week.tasks, start=1):
            was_done = item.task.strip().lower() in previously_completed_tasks
            step = RoadmapStep(
                roadmap_id=roadmap.id,
                week=week.week,
                step_order=idx,
                week_objective=week.weekly_objective,
                task=item.task[:300],
                description=item.description,
                estimated_hours=float(item.estimated_hours),
                learning_resources=[r.model_dump(mode="json") for r in item.learning_resources],
                beginner_project=week.beginner_project,
                expected_outcome=week.expected_learning_outcome,
                reflection_question=week.reflection_question,
                completed=was_done,
                completed_at=now if was_done else None,
            )
            db.add(step)

    db.commit()
    db.refresh(roadmap)
    return roadmap


def generate_and_save_roadmap(
    db: Session,
    *,
    settings,
    profile: Profile,
    skills: list[Skill],
    career: CareerPath,
    preserve_completed: bool = True,
) -> Roadmap:
    sources = (
        db.query(CareerSource)
        .filter(CareerSource.career_id == career.id)
        .all()
    )
    ai_plan = generate_structured_roadmap_ai(
        settings=settings,
        profile=profile,
        skills=skills,
        career=career,
        sources=sources,
    )
    return save_validated_roadmap(
        db,
        user_id=profile.user_id,
        career=career,
        weekly_hours=profile.weekly_hours,
        learning_style=profile.learning_style,
        plan=ai_plan,
        ai_generated=True,
        preserve_completed=preserve_completed,
    )


def toggle_roadmap_step(
    db: Session,
    *,
    user_id: str,
    step_id: str,
    completed: bool,
) -> RoadmapStep:
    step = db.get(RoadmapStep, step_id)
    if not step:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Roadmap step not found.")
    roadmap = db.get(Roadmap, step.roadmap_id)
    if not roadmap or roadmap.user_id != user_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You do not have permission to update this roadmap step.",
        )

    now = datetime.now(timezone.utc)
    step.completed = completed
    step.completed_at = now if completed else None
    roadmap.updated_at = now
    db.commit()
    db.refresh(step)
    return step
