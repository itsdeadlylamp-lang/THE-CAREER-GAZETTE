"""FastAPI main application entry point for THE CAREER GAZETTE."""

from contextlib import asynccontextmanager
import logging
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from slowapi import _rate_limit_exceeded_handler
from slowapi.errors import RateLimitExceeded
from app.api.routes.ai_research_dashboard import ai_router, dashboard_router, research_router
from app.api.routes.auth import router as auth_router
from app.api.routes.careers import router as careers_router
from app.api.routes.profile import router as profile_router
from app.api.routes.recommendations import router as recommendations_router
from app.api.routes.roadmaps import router as roadmaps_router
from app.core.config import get_settings
from app.core.rate_limit import limiter
from app.db.database import Base, SessionLocal, engine
from app.db.seed import seed_database

settings = get_settings()

logging.basicConfig(
    level=getattr(logging, settings.log_level.upper(), logging.INFO),
    format="%(asctime)s [%(levelname)s] %(name)s: %(message)s",
)
logger = logging.getLogger("career_gazette.main")


@asynccontextmanager
async def lifespan(_app: FastAPI):
    # Ensure local dev tables exist and seed catalog idempotently.
    # On Supabase PostgreSQL, run `alembic upgrade head` first during Render build/release.
    try:
        if settings.normalized_database_url.startswith("sqlite"):
            Base.metadata.create_all(bind=engine)
        with SessionLocal() as db:
            seed_database(db)
    except Exception as exc:
        logger.warning("Startup seed check deferred (run migrations if tables are pending): %s", exc)
    yield


app = FastAPI(
    title="THE CAREER GAZETTE — Backend API",
    description=(
        "Production-minded FastAPI backend for THE CAREER GAZETTE AI Career Guidance Assistant. "
        "Powered by PostgreSQL (Supabase), SQLAlchemy, OpenAI Responses API, and verified career source integrations."
    ),
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
    lifespan=lifespan,
)

app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allow_headers=["Authorization", "Content-Type", "X-Requested-With"],
)


@app.exception_handler(Exception)
async def global_exception_handler(_request: Request, exc: Exception):
    logger.exception("Unhandled server exception: %s", exc)
    return JSONResponse(
        status_code=500,
        content={"detail": "An internal server error occurred. Please retry."},
    )


@app.get("/health", tags=["Health"])
@app.get("/api/health", tags=["Health"])
def health_check():
    return {
        "status": "ok",
        "service": "career-gazette-backend",
        "environment": settings.environment,
        "supabase_configured": bool(settings.supabase_url and settings.supabase_anon_key),
        "openai_configured": bool(settings.openai_api_key and not settings.openai_api_key.startswith("YOUR_")),
        "openai_model": settings.openai_model,
        "onet_configured": bool(settings.onet_username and settings.onet_password),
        "linkedin_available": bool(settings.linkedin_access_token),
    }


app.include_router(auth_router)
app.include_router(profile_router)
app.include_router(careers_router)
app.include_router(recommendations_router)
app.include_router(roadmaps_router)
app.include_router(ai_router)
app.include_router(research_router)
app.include_router(dashboard_router)
