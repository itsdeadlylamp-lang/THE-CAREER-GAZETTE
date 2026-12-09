"""Career paths, search, and verified sources REST routes."""

from typing import Annotated
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy import or_
from sqlalchemy.orm import Session
from app.db.database import get_db
from app.db.models import CareerPath, CareerSource
from app.schemas import CareerPathResponse, CareerSourceResponse, PaginatedCareersResponse

router = APIRouter(prefix="/api/careers", tags=["Careers"])


@router.get("", response_model=PaginatedCareersResponse)
def list_careers(
    db: Annotated[Session, Depends(get_db)],
    page: int = Query(default=1, ge=1),
    page_size: int = Query(default=12, ge=1, le=50),
    interest: str | None = Query(default=None, max_length=60),
):
    query = db.query(CareerPath)
    all_items = query.order_by(CareerPath.section_label, CareerPath.title).all()

    if interest and interest.lower() != "all":
        needle = interest.strip().lower()
        all_items = [
            c
            for c in all_items
            if any(needle == str(tag).lower() for tag in (c.interests or []))
        ]

    total = len(all_items)
    start = (page - 1) * page_size
    sliced = all_items[start : start + page_size]

    return PaginatedCareersResponse(
        items=[CareerPathResponse.model_validate(c) for c in sliced],
        total=total,
        page=page,
        page_size=page_size,
    )


@router.get("/search", response_model=list[CareerPathResponse])
def search_careers(
    db: Annotated[Session, Depends(get_db)],
    q: str = Query(min_length=1, max_length=120),
):
    needle = q.strip().lower()
    rows = db.query(CareerPath).filter(
        or_(
            CareerPath.title.ilike(f"%{needle}%"),
            CareerPath.summary.ilike(f"%{needle}%"),
            CareerPath.description.ilike(f"%{needle}%"),
        )
    ).all()

    # Also match JSON arrays in Python for cross-dialect Postgres/SQLite parity
    all_careers = db.query(CareerPath).all()
    matched_ids = {r.id for r in rows}
    results = list(rows)
    for c in all_careers:
        if c.id in matched_ids:
            continue
        tokens = [
            *(c.starter_skills or []),
            *(c.required_skills or []),
            *(c.tools or []),
            *(c.interests or []),
        ]
        if any(needle in str(tok).lower() for tok in tokens):
            results.append(c)

    return [CareerPathResponse.model_validate(c) for c in results]


@router.get("/{career_id}", response_model=CareerPathResponse)
def get_career_detail(
    career_id: str,
    db: Annotated[Session, Depends(get_db)],
):
    career = db.get(CareerPath, career_id)
    if not career:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Career path not found.")
    return CareerPathResponse.model_validate(career)


@router.get("/{career_id}/sources", response_model=list[CareerSourceResponse])
def get_career_sources(
    career_id: str,
    db: Annotated[Session, Depends(get_db)],
):
    career = db.get(CareerPath, career_id)
    if not career:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Career path not found.")
    sources = (
        db.query(CareerSource)
        .filter(CareerSource.career_id == career_id)
        .order_by(CareerSource.retrieved_at.desc())
        .all()
    )
    return [CareerSourceResponse.model_validate(s) for s in sources]
