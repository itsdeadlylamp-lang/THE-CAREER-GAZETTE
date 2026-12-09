"""Authentication routes delegating to Supabase Auth REST / GoTrue."""

from typing import Annotated
import httpx
from fastapi import APIRouter, Depends, HTTPException, Request, status
from fastapi.security import HTTPAuthorizationCredentials
from sqlalchemy.orm import Session
from app.core.config import Settings, get_settings
from app.core.rate_limit import limiter
from app.core.security import AuthenticatedUser, bearer_scheme, ensure_profile_row, get_current_user
from app.db.database import get_db
from app.db.models import Profile
from app.schemas import AuthSessionResponse, AuthUserMeResponse, LoginRequest, RegisterRequest

router = APIRouter(prefix="/api/auth", tags=["Authentication"])


def _require_supabase_auth(settings: Settings) -> tuple[str, str]:
    if not settings.supabase_url or not settings.supabase_anon_key:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Supabase Auth is not configured (missing SUPABASE_URL or SUPABASE_ANON_KEY).",
        )
    return settings.supabase_url.rstrip("/"), settings.supabase_anon_key


@router.post("/register", response_model=AuthSessionResponse, status_code=status.HTTP_201_CREATED)
@limiter.limit("10/minute")
async def register_student(
    request: Request,
    payload: RegisterRequest,
    db: Annotated[Session, Depends(get_db)],
    settings: Annotated[Settings, Depends(get_settings)],
):
    supabase_url, anon_key = _require_supabase_auth(settings)
    url = f"{supabase_url}/auth/v1/signup"
    headers = {"apikey": anon_key, "Content-Type": "application/json"}
    body = {
        "email": payload.email,
        "password": payload.password,
        "data": {"full_name": payload.name.strip()},
    }

    try:
        async with httpx.AsyncClient(timeout=10.0) as client:
            resp = await client.post(url, headers=headers, json=body)
    except httpx.HTTPError as exc:
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail="Unable to reach Supabase Auth service.",
        ) from exc

    data = resp.json() if resp.content else {}
    if resp.status_code >= 400:
        msg = data.get("msg") or data.get("error_description") or data.get("message") or "Registration failed."
        raise HTTPException(status_code=resp.status_code, detail=msg)

    user_obj = data.get("user") or data
    user_id = str(user_obj.get("id") or "").strip()
    if not user_id:
        raise HTTPException(status_code=status.HTTP_502_BAD_GATEWAY, detail="Supabase Auth did not return a user id.")

    profile = ensure_profile_row(
        db,
        AuthenticatedUser(user_id=user_id, email=str(payload.email), name=payload.name.strip()),
    )
    access_token = data.get("access_token")
    refresh_token = data.get("refresh_token")

    return AuthSessionResponse(
        user_id=profile.user_id,
        email=profile.email,
        name=profile.name,
        access_token=access_token,
        refresh_token=refresh_token,
        email_confirmation_required=access_token is None,
        survey_completed=profile.survey_completed,
    )


@router.post("/login", response_model=AuthSessionResponse)
@limiter.limit("15/minute")
async def login_student(
    request: Request,
    payload: LoginRequest,
    db: Annotated[Session, Depends(get_db)],
    settings: Annotated[Settings, Depends(get_settings)],
):
    supabase_url, anon_key = _require_supabase_auth(settings)
    url = f"{supabase_url}/auth/v1/token?grant_type=password"
    headers = {"apikey": anon_key, "Content-Type": "application/json"}
    body = {"email": payload.email, "password": payload.password}

    try:
        async with httpx.AsyncClient(timeout=10.0) as client:
            resp = await client.post(url, headers=headers, json=body)
    except httpx.HTTPError as exc:
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail="Unable to reach Supabase Auth service.",
        ) from exc

    data = resp.json() if resp.content else {}
    if resp.status_code >= 400:
        msg = data.get("error_description") or data.get("msg") or "Invalid email or password."
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail=msg)

    user_obj = data.get("user") or {}
    user_id = str(user_obj.get("id") or "").strip()
    user_meta = user_obj.get("user_metadata") or {}
    display_name = str(user_meta.get("full_name") or user_meta.get("name") or payload.email.split("@")[0])

    profile = ensure_profile_row(
        db,
        AuthenticatedUser(user_id=user_id, email=str(payload.email), name=display_name),
    )

    return AuthSessionResponse(
        user_id=profile.user_id,
        email=profile.email,
        name=profile.name,
        access_token=data.get("access_token"),
        refresh_token=data.get("refresh_token"),
        survey_completed=profile.survey_completed,
    )


@router.post("/logout")
async def logout_student(
    user: Annotated[AuthenticatedUser, Depends(get_current_user)],
    credentials: Annotated[HTTPAuthorizationCredentials | None, Depends(bearer_scheme)],
    settings: Annotated[Settings, Depends(get_settings)],
):
    if settings.supabase_url and settings.supabase_anon_key and credentials:
        url = f"{settings.supabase_url.rstrip('/')}/auth/v1/logout"
        headers = {
            "apikey": settings.supabase_anon_key,
            "Authorization": f"Bearer {credentials.credentials}",
        }
        try:
            async with httpx.AsyncClient(timeout=6.0) as client:
                await client.post(url, headers=headers)
        except httpx.HTTPError:
            pass
    return {"status": "signed_out", "user_id": user.user_id}


@router.get("/me", response_model=AuthUserMeResponse)
def get_authenticated_me(
    user: Annotated[AuthenticatedUser, Depends(get_current_user)],
    db: Annotated[Session, Depends(get_db)],
):
    profile = db.get(Profile, user.user_id)
    if not profile:
        profile = ensure_profile_row(db, user)
    return AuthUserMeResponse(
        user_id=profile.user_id,
        email=profile.email,
        name=profile.name,
        survey_completed=profile.survey_completed,
    )
