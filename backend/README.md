# THE CAREER GAZETTE — Backend API

Production-minded Python 3.12+ / FastAPI backend for **THE CAREER GAZETTE — AI Career Guidance Assistant**.

## Architecture
- **Framework**: FastAPI + Pydantic v2 + SlowAPI rate limiting
- **Database**: PostgreSQL (Supabase) via SQLAlchemy 2.0 + Alembic migrations + Row-Level Security (`supabase_rls.sql`)
- **Authentication**: Supabase Auth JWT verification (`app/core/security.py`); user IDs are derived strictly from verified tokens
- **AI Engine**: OpenAI Responses API (`OPENAI_API_KEY`, `OPENAI_MODEL`) with optional `web_search_preview` citations and Pydantic-validated structured 4-week roadmaps
- **Career Research Engine**: ESCO REST API, O*NET Web Services (`ONET_USERNAME` / `ONET_PASSWORD`), official LinkedIn API status check (no scraping), and OpenAI web search caching

## Local Setup (Python 3.12+)

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
# Fill DATABASE_URL, SUPABASE_*, OPENAI_API_KEY, and FRONTEND_URL in .env
```

## Database Migrations & Seed

```bash
cd backend
alembic upgrade head
python -m app.db.seed
```

To enable PostgreSQL Row-Level Security in Supabase, run `backend/supabase_rls.sql` inside the Supabase SQL Editor.

## Run Development Server

```bash
cd backend
uvicorn app.main:app --reload --port 8000
```

Interactive Swagger docs: `http://localhost:8000/docs`  
Health check: `http://localhost:8000/health`

## Automated Tests

```bash
cd backend
pytest -v
```

## Deploy to Render

1. Connect this repository in Render and pick **New → Web Service** (or Blueprint using `backend/render.yaml`).
2. Set Root Directory to `backend`.
3. Build Command: `pip install -r requirements.txt && alembic upgrade head && python -m app.db.seed`
4. Start Command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
5. Set environment variables: `DATABASE_URL`, `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_JWT_SECRET`, `OPENAI_API_KEY`, `OPENAI_MODEL`, `FRONTEND_URL`.
6. Point the React frontend to this backend by setting `VITE_API_BASE_URL=https://your-service.onrender.com` and `VITE_AUTH_PROVIDER=supabase`.

## Optional Third-Party Credentials
- **O*NET Web Services**: Register at https://services.onetcenter.org/ to set `ONET_USERNAME` and `ONET_PASSWORD`.
- **LinkedIn Official API**: Requires approved LinkedIn partner/OAuth credentials (`LINKEDIN_ACCESS_TOKEN`). When unconfigured, the research endpoint explicitly reports LinkedIn as unavailable without scraping.
