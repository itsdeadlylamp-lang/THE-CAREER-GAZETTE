from dataclasses import dataclass
from typing import Annotated
import jwt
from jwt import PyJWKClient
from fastapi import Depends, HTTPException, Request, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from sqlalchemy.orm import Session
from app.core.config import Settings, get_settings
from app.db.database import get_db
from app.db.models import Profile

bearer_scheme = HTTPBearer(auto_error=False)


@dataclass(frozen=True)
class AuthenticatedUser:
    user_id: str
    email: str
    name: str


_jwks_client_cache: dict[str, PyJWKClient] = {}


def _get_jwks_client(supabase_url: str) -> PyJWKClient:
    jwks_url = f"{supabase_url.rstrip('/')}/auth/v1/.well-known/jwks.json"
    if jwks_url not in _jwks_client_cache:
        _jwks_client_cache[jwks_url] = PyJWKClient(jwks_url)
    return _jwks_client_cache[jwks_url]


def verify_supabase_jwt(token: str, settings: Settings) -> AuthenticatedUser:
    if not token:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Missing authentication token.",
        )

    unverified_header = {}
    try:
        unverified_header = jwt.get_unverified_header(token)
    except jwt.PyJWTError as exc:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid authentication token header.",
        ) from exc

    alg = unverified_header.get("alg", "HS256")
    payload: dict | None = None

    try:
        if alg.startswith("HS") and settings.supabase_jwt_secret:
            payload = jwt.decode(
                token,
                settings.supabase_jwt_secret,
                algorithms=["HS256"],
                audience="authenticated",
                options={"verify_aud": False},
            )
        elif settings.supabase_url:
            if alg in ("ES256", "RS256"):
                jwks_client = _get_jwks_client(settings.supabase_url)
                signing_key = jwks_client.get_signing_key_from_jwt(token)
                payload = jwt.decode(
                    token,
                    signing_key.key,
                    algorithms=[alg],
                    options={"verify_aud": False},
                )
            elif settings.supabase_jwt_secret:
                payload = jwt.decode(
                    token,
                    settings.supabase_jwt_secret,
                    algorithms=["HS256"],
                    options={"verify_aud": False},
                )
    except jwt.ExpiredSignatureError as exc:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Session expired. Please sign in again.",
        ) from exc
    except jwt.PyJWTError as exc:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Could not validate authentication credentials.",
        ) from exc

    if payload is None:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Authentication verification is not configured on this server (missing SUPABASE_URL / SUPABASE_JWT_SECRET).",
        )

    user_id = str(payload.get("sub") or "").strip()
    if not user_id:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Token does not contain a valid user subject.",
        )

    user_meta = payload.get("user_metadata") or {}
    email = str(payload.get("email") or user_meta.get("email") or f"{user_id}@careergazette.edu")
    name = str(user_meta.get("full_name") or user_meta.get("name") or email.split("@")[0])
    return AuthenticatedUser(user_id=user_id, email=email, name=name)


def get_current_user(
    request: Request,
    credentials: Annotated[HTTPAuthorizationCredentials | None, Depends(bearer_scheme)],
    settings: Annotated[Settings, Depends(get_settings)],
) -> AuthenticatedUser:
    if not credentials or credentials.scheme.lower() != "bearer":
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication required. Provide a Bearer JWT token.",
            headers={"WWW-Authenticate": "Bearer"},
        )
    user = verify_supabase_jwt(credentials.credentials, settings)
    request.state.user_id = user.user_id
    return user


def ensure_profile_row(db: Session, user: AuthenticatedUser) -> Profile:
    profile = db.get(Profile, user.user_id)
    if profile:
        return profile
    profile = Profile(
        user_id=user.user_id,
        email=user.email,
        name=user.name or "Student Reader",
        interests=[],
        hobbies=[],
        dream_job="",
        favorite_subjects=[],
        work_preferences=[],
        weekly_hours=6,
        learning_style="Hands-on Projects",
        experience_level="Just Starting",
        survey_completed=False,
    )
    db.add(profile)
    db.commit()
    db.refresh(profile)
    return profile
