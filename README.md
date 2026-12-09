# THE CAREER GAZETTE

**THE CAREER GAZETTE** is an interactive, broadsheet-inspired career discovery and four-week learning planner built for students. Combining editorial typography, animated newsprint craft, personalized skill matching across 21 interdisciplinary careers, customizable four-week exploration roadmaps, and a live server-side **AI Career Guidance Desk**, the application helps students explore career directions at their own weekly pace without exaggerated claims or employment promises.

---

## Table of Contents

1. [Project Overview & Routes](#1-project-overview--routes)
2. [Tech Stack & Directory Structure](#2-tech-stack--directory-structure)
3. [Setup & Seed Instructions](#3-setup--seed-instructions)
4. [Profiles Storage & Permissions](#4-profiles-storage--permissions)
5. [Assistive AI Feature: Live API vs. Mock Status](#5-assistive-ai-feature-live-api-vs-mock-status)
6. [Six Completed Test Results](#6-six-completed-test-results)
7. [Environment Variables Reference](#7-environment-variables-reference)

---

## 1. Project Overview & Routes

| Route | View | Key Capabilities |
| :--- | :--- | :--- |
| `/` | **Front Page (`CoverPage`)** | Broadsheet cover with live breaking-careers ticker, rotating editorial magazine showcase backdrop, animated paper airplanes, quick-start onboarding, and 21 featured pathways. |
| `/login` | **Reader Sign-In (`LoginPage`)** | Switch or create local SQLite Student Reader profiles, or sign in with Google / Email & Password via Firebase Auth (or Supabase Auth in FastAPI mode). |
| `/survey` | **7-Step Discovery Survey (`SurveyPage`)** | Animated multi-step questionnaire capturing interests, hobbies, favorite subjects, skills, experience level, dream career, work preferences, weekly hours (`1–60`), and learning style. |
| `/dashboard` | **Personal Edition (`DashboardPage`)** | Ranked career recommendations with transparent match breakdown, **Compare with AI Desk** side-by-side synthesis, **AI Career Guidance Desk**, active 4-week roadmap tracker, and bookmarked paths. |
| `/interests` | **Interest Desk (`InterestsPage`)** | Interactive exploration of interest tags and hobby pairings mapped to career families. |
| `/careers` | **Career Directory (`CareersPage`)** | Searchable, filterable broadsheet archive of all **21 career paths** with category filters and bookmarking. |
| `/careers/:id` | **Career Dossier (`CareerDetailPage`)** | Full article dossier with custom editorial artwork, starter & required skills, **Field Pioneers & Inspiring Jobs** sketches, verified **O*NET / BLS / ESCO** citations, and a scoped **Ask the AI Career Desk About This Path** drawer. |
| `/roadmap` | **4-Week Learning Planner (`RoadmapPage`)** | Personalized 4-week exploration schedule where students can adjust weekly hours, check off milestones, add custom tasks, edit task details/minutes, and hide built-in template tasks. |
| `/profile` | **Press Pass & Studio (`ProfilePage`)** | Full profile customization studio: display name, headline byline, school/focus, editorial bio, cohort label, personal motto, 6 press ink accents, 5 newsprint paper tones, 8 press seal emblems, 4 frame styles, and 4 animated background motifs synced consistently across all tabs. |

---

## 2. Tech Stack & Directory Structure

- **Frontend:** React 19, TypeScript, Vite 8, Tailwind CSS v4, Motion (`motion/react`), React Router v7, Lucide Icons
- **Primary Server & API Proxy:** Node.js + Express (`server.ts` on port `3000`) serving Vite middleware in dev and `dist/` in production
- **AI Engine:** Server-side `@google/genai` SDK (`gemini-4-hydrogen` primary with automatic fallback to `gemini-3.1-flash-lite`) and optional OpenAI Responses API (`gpt-4.1-mini`)
- **Persistence:**
  - **Local-First Mode:** Node built-in `node:sqlite` (`data/career_gazette.db`) + `localStorage` workspace cache
  - **Cloud Mode (Signed-In):** Firebase Authentication + Cloud Firestore (`ai-studio-remixthecareerga-96f305f3-daff-4339-b361-0c320b66e2b2`) mirrored locally in SQLite
  - **Optional Relational Backend (`backend/`):** Python 3.12+, FastAPI, SQLAlchemy 2.0, Alembic, PostgreSQL (Supabase), SlowAPI

```text
.
├── server.ts                      # Express server: AI Desk, ESCO research jobs, SQLite CRUD routes, Vite SPA host
├── server/localDb.ts              # SQLite schema & CRUD (users, surveys, roadmaps, saved_careers, cache, jobs)
├── firebase-applet-config.json    # Firebase project & explicit Firestore database ID config
├── firebase-blueprint.json        # Canonical JSON Schema for Firestore entities and collection paths
├── firestore.rules                # Hardened Firestore security rules (owner isolation, key/size/enum validation)
├── security_spec.md               # Phase 0 data invariants & 12 adversarial payload rules checklist
├── eslint.config.mjs              # ESLint config including @firebase/eslint-plugin-security-rules
├── metadata.json                  # App metadata and MAJOR_CAPABILITY_SERVER_SIDE_GEMINI_API capability flag
├── src/
│   ├── App.tsx                    # Root providers (ErrorBoundary, MotionConfig, ThemeProvider, AuthProvider) & routes
│   ├── layouts/GazetteLayout.tsx  # Shared broadsheet shell applying consistent paper tone & animated backdrop
│   ├── hooks/                     # useAuth.tsx (Firebase/Local/Supabase workspace sync), useTheme.tsx
│   ├── data/                      # careers.ts (21 dossiers & 4-week plans), pioneers.ts, profileTheme.ts
│   ├── services/                  # firebase.ts, api.ts, localApi.ts, backendApi.ts
│   ├── components/                # CareerAssistantPanel, DashboardBackdrop, ProfileSealBadge, RoadmapTimeline, etc.
│   └── pages/                     # CoverPage, LoginPage, SurveyPage, DashboardPage, CareersPage, CareerDetailPage,
│                                  # InterestsPage, RoadmapPage, ProfilePage
└── backend/                       # Optional Python FastAPI + PostgreSQL/Supabase backend & pytest suite
    ├── alembic/                   # Database migrations
    ├── app/db/seed.py             # Idempotent seeder for 21 CareerPath dossiers & CareerSource citations
    ├── supabase_rls.sql           # PostgreSQL Row-Level Security policies
    └── tests/test_api.py          # 12 FastAPI integration tests
```

---

## 3. Setup & Seed Instructions

### A. Primary Web App + Express + SQLite Runtime (Recommended)

1. **Install dependencies** (Node.js 22+ required for built-in `node:sqlite`):
   ```bash
   npm install
   ```

2. **Configure environment variables**:
   ```bash
   cp .env.example .env
   ```
   Set at least one server-side AI key so the AI Career Guidance Desk and Career Comparison features run live:
   - `GEMINI_API_KEY`: Used by `@google/genai` in `server.ts` (automatically injected when running in AI Studio).
   - `OPENAI_API_KEY` *(optional)*: If set, `server.ts` routes AI calls through the OpenAI Responses API (`OPENAI_MODEL`, default `gpt-4.1-mini`).

3. **Start the development server (port `3000`)**:
   ```bash
   npm run dev
   ```
   On startup, `server.ts` automatically executes `getLocalDb()` (`server/localDb.ts`), which creates `data/career_gazette.db`, applies schema migrations (`ALTER TABLE` column checks), and enables `WAL` mode and `PRAGMA foreign_keys = ON`.

4. **Production build & start**:
   ```bash
   npm run build
   NODE_ENV=production npm start
   ```

### B. Catalog & Database Seeding

- **Primary Frontend & Express/SQLite Mode (Automatic Seed):**
  - The 21 interdisciplinary career dossiers, matching metadata, curated O*NET/BLS/OWASP/NIST source citations, 4-week roadmap templates (`src/data/careers.ts`), and field pioneer profiles (`src/data/pioneers.ts`) are bundled and loaded automatically at startup.
  - Local Student Reader accounts are initialized automatically on first visit via `POST /api/local/readers` or `GET /api/local/workspace/:uid`.
  - Live ESCO occupational lookup results (`POST /api/research/career`) are cached automatically into SQLite table `career_sources_cache`.

- **Optional Python FastAPI + PostgreSQL/Supabase Backend (`backend/`):**
  ```bash
  cd backend
  python3 -m venv .venv
  source .venv/bin/activate
  pip install -r requirements.txt
  cp .env.example .env
  # Configure DATABASE_URL, SUPABASE_URL, SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY,
  # SUPABASE_JWT_SECRET, OPENAI_API_KEY, OPENAI_MODEL, and FRONTEND_URL

  # 1. Run schema migrations
  alembic upgrade head

  # 2. Seed all 21 career dossiers and verified reference citations (idempotent)
  python -m app.db.seed

  # 3. Start API server on port 8000
  uvicorn app.main:app --reload --port 8000
  ```
  - If using Supabase PostgreSQL, run `backend/supabase_rls.sql` in the Supabase SQL Editor to enforce Row-Level Security.
  - To connect the React frontend to the FastAPI backend, set `VITE_API_BASE_URL` and `VITE_AUTH_PROVIDER=supabase` (or `FASTAPI_BACKEND_URL` in `.env` to proxy `/api/*` through Express).

### C. Firebase Firestore & Security Rules Setup

The project connects to Cloud Firestore using the explicit named database configured in `firebase-applet-config.json`:
- `projectId`: `gen-lang-client-0645122695`
- `firestoreDatabaseId`: `ai-studio-remixthecareerga-96f305f3-daff-4339-b361-0c320b66e2b2`

Validate `firestore.rules` locally at any time with:
```bash
npx eslint firestore.rules
```
Deploy updated rules via Firebase CLI (`firebase deploy --only firestore:rules`) or the AI Studio Firebase deployment action.

---

## 4. Profiles Storage & Permissions

THE CAREER GAZETTE uses a **dual-sync architecture** so student profiles work immediately without requiring sign-in, while signed-in accounts gain cross-device cloud persistence protected by hardened security rules.

### Layer 1: Cloud Firestore + Firebase Auth (Signed-In Users)

Configured in `src/services/firebase.ts` using `getFirestore(app, firebaseConfig.firestoreDatabaseId)` with multi-tab persistent IndexedDB caching (`persistentLocalCache` + `persistentMultipleTabManager`).

#### Collection Schema (`firebase-blueprint.json`)
| Collection Path | Document Schema | Key Stored Fields |
| :--- | :--- | :--- |
| `/users/{userId}` | `UserProfile` | `uid`, `displayName` (1–120 chars), `email` (3–200 chars), `surveyCompleted`, `headlineTag` (<= 80), `schoolOrFocus` (<= 100), `bio` (<= 320), `cohortLabel` (<= 40), `personalMotto` (<= 140), `accentColor` (`vermilion \| charcoal \| forest \| cobalt \| plum \| ochre`), `paperTone` (`ivory \| archival \| sepia \| sage \| slate`), `avatarIcon` (`initials \| compass \| quill \| code \| microscope \| palette \| rocket \| book`), `frameStyle` (`classic \| stamp \| archival \| ribbon`), `backdropStyle` (`airplanes-notes \| airplanes-only \| notes-only \| minimal`), `createdAt`, `updatedAt` |
| `/users/{userId}/survey/{surveyId}` | `CareerSurvey` | `userId`, `interests` (<= 15), `hobbies` (<= 15), `subjects` (<= 15), `skills` (<= 20), `experienceLevel`, `dreamCareer` (<= 120), `workPreferences` (<= 10), `weeklyHours` (`1–60`), `learningStyle`, `createdAt`, `updatedAt` |
| `/users/{userId}/roadmaps/{careerId}` | `ExplorationRoadmap` | `userId`, `careerId`, `careerTitle`, `weeklyHours` (`1–60`), `completedTaskIds` (<= 50), `customTasks` (<= 40 objects with `id`, `weekNumber` 1–4, `title` <= 140, `description` <= 320, `estimatedMinutes` 5–600), `removedTaskIds` (<= 50), `createdAt`, `updatedAt` |
| `/users/{userId}/savedCareers/{careerId}` | `SavedCareer` | `userId`, `careerId`, `notes` (<= 500), `createdAt`, `updatedAt` |

#### Firestore Permissions & Enforcement (`firestore.rules` & `security_spec.md`)
1. **Default Deny Safety Net:** All unmatched paths fail closed (`allow read, write: if false`).
2. **Strict Owner-Only PII Isolation (`/users/{userId}`):**
   - `get`, `create`, and `update` require `request.auth != null && request.auth.uid == userId` and `uid == request.auth.uid`.
   - Blanket collection queries (`allow list`) on `/users` are **strictly denied (`false`)** so student emails and display names can never be enumerated.
   - Profile deletion (`allow delete`) from the client is denied (`false`).
3. **Subcollection Parent Gate & List Isolation:**
   - Creating or updating `/survey`, `/roadmaps`, or `/savedCareers` requires `isOwner(userId)`, `incoming().userId == request.auth.uid`, and `exists(/databases/$(database)/documents/users/$(userId))`.
   - `allow list` on user subcollections is allowed only when `isOwner(userId) && resource.data.userId == request.auth.uid`.
4. **Immutability, Key Allowlists & DoS Bounds:**
   - `uid`, `userId`, `careerId`, and `createdAt` cannot be modified after creation.
   - `create` enforces `createdAt == request.time && updatedAt == request.time`; `update` enforces `updatedAt == request.time`.
   - Every write enforces exact `hasAll` + `hasOnly` (or `diff(existing()).affectedKeys().hasOnly(...)` on updates) to block shadow/admin field injection (e.g., `isAdmin: true`).
   - All document/path IDs must match `^[a-zA-Z0-9_\-]+$` (1–128 chars), blocking path traversal.
   - Client writes run `runTransaction` in `src/services/api.ts` (`ensureUserProfile`) and structured error logging via `handleFirestoreError()` surfaced in `ErrorBoundary`.

### Layer 2: Local SQLite Database (`server/localDb.ts` -> `data/career_gazette.db`)

- **Default Local Reader Flow:** Unauthenticated visitors immediately receive a persistent `local-<uuid>` reader ID stored in `localStorage` (`career_gazette_active_local_uid`). Multiple local reader profiles can be created and switched in `/login` via `GET/POST /api/local/readers`.
- **Cloud-to-Local Mirroring:** When a user signs in with Google/Firebase, `AuthProvider` (`src/hooks/useAuth.tsx`) syncs their workspace to both Firestore and a local SQLite mirror keyed by their UID (`authProvider: 'google'`), migrating any prior local survey progress if the cloud survey is empty.
- **Validation & Input Boundaries:** `server/localDb.ts` validates UIDs (`^[a-zA-Z0-9_.\-@]{2,128}$`), career slugs (`^[a-zA-Z0-9_\-]{1,80}$`), enum allowlists for themes/icons/backdrops, string length limits, and parameterized prepared statements (`DatabaseSync`) with foreign-key cascading deletes (`ON DELETE CASCADE`). `localStorage` (`career_gazette_workspace_<uid>`) serves strictly as an offline read cache.

### Layer 3: Optional FastAPI + Supabase PostgreSQL (`VITE_AUTH_PROVIDER=supabase`)

- JWT access tokens are stored **exclusively in JavaScript memory** (`src/services/backendApi.ts`), never in `localStorage` or `sessionStorage`.
- `backend/supabase_rls.sql` enables PostgreSQL Row-Level Security across student tables (`auth.uid() = user_id`), while FastAPI dependencies (`get_current_user`) derive identity strictly from verified Supabase JWTs rather than request bodies.

---

## 5. Assistive AI Feature: Live API vs. Mock Status

**The assistive AI features use a real, live server-side AI API — NOT a mock.**

| Feature | Component & Endpoint | Implementation | Mock Fallback? |
| :--- | :--- | :--- | :--- |
| **AI Career Guidance Desk** | `CareerAssistantPanel.tsx` & `CareerDetailPage.tsx` -> `POST /api/assistant` | Calls `callConfiguredAI()` inside `server.ts` using the official **`@google/genai` SDK** with server-side `GEMINI_API_KEY` (or OpenAI Responses API if `OPENAI_API_KEY` is provided). Includes optional Google Search grounding (`tools: [{ googleSearch: {} }]`) with verified HTTP/HTTPS citation extraction. | **No.** Never emits canned or simulated replies when keys are missing or upstream APIs fail. |
| **Compare with AI Desk** | `DashboardPage.tsx` -> `POST /api/ai/compare-careers` | Calls `callConfiguredAI()` to synthesize beginner overlaps, day-to-day differences, and starter next steps for 2–4 chosen careers tailored to the student's survey context. | **No.** Returns HTTP `503`/`502` with clear error messaging if AI is unreachable. |
| **High-Demand Resilience** | `server.ts` (`callConfiguredAI`) | Attempts `gemini-4-hydrogen` (`ThinkingLevel.LOW`) up to **3 attempts** with exponential backoff + jitter on transient `429`/`503 UNAVAILABLE` spikes, and automatically falls back to **`gemini-3.1-flash-lite`** (up to 2 attempts). Cleanly maps upstream JSON errors into plain-language guidance with a UI **Retry** button. | **No.** Uses real Gemini model fallback rather than fake responses. |
| **Career Source Research** | `CareerDetailPage.tsx` -> `POST /api/research/career` & `GET /api/careers/:id/sources` | Queries the **live ESCO API** (`ec.europa.eu/esco/api/search`, tagged `dataOrigin: 'live'`, cached in SQLite as `'cached'`), merges explicitly labelled **`dataOrigin: 'curated'`** links (O*NET, BLS, OWASP, NIST), enables O*NET Web Services when `ONET_USERNAME`/`ONET_PASSWORD` are set, and honestly reports LinkedIn as unavailable without `LINKEDIN_ACCESS_TOKEN` (no scraping). | Curated external references are explicitly tagged `'curated'`. |

*(Note: Isolated unit tests inside `backend/tests/test_api.py` mock external HTTP/AI clients for deterministic offline pytest execution; the running application itself uses live server-side API calls.)*

---

## 6. Six Completed Test Results

All six verification checks below were executed and passed against the current codebase and live server runtime on `2026-12-09`:

| # | Test Suite / Check | Command / Target | Assertions Verified | Result |
| :-: | :--- | :--- | :--- | :--- |
| **1** | **TypeScript Static Type Check** | `npm run lint` (`tsc --noEmit`) | Zero type errors across React frontend, Express server (`server.ts`), SQLite persistence (`server/localDb.ts`), and shared types. | **PASS** (exit code `0`) |
| **2** | **Vite Production Bundle Build** | `npm run build` (`vite build`) | Successfully transformed `2,129` modules and emitted production client bundle (`dist/index.html`, CSS, and JS assets in `1.50s`). | **PASS** (exit code `0`) |
| **3** | **Firestore Security Rules Audit** | `npx eslint firestore.rules` | Validated `firestore.rules` with `@firebase/eslint-plugin-security-rules` flat/recommended ruleset; zero rule vulnerabilities or syntax errors. | **PASS** (exit code `0`) |
| **4** | **Server Health & Capability Flags** | `GET http://localhost:3000/api/health` | Confirmed HTTP `200 OK`, `localDbConnected: true`, `aiConfigured: true`, and accurate status reporting for optional integrations (`openaiConfigured`, `onetConfigured`, `linkedinAvailable`). | **PASS** (`HTTP 200`) |
| **5** | **SQLite Profile, Survey & Roadmap Persistence + Validation** | `PUT /api/local/profile`, `PUT /api/local/survey`, `PATCH /api/local/roadmaps/:id/customize`, `GET /api/local/workspace/:uid` | Verified invalid UID (`bad/uid!`) is rejected with `HTTP 400`; valid profile theme customization (`accentColor: "cobalt"`, `paperTone: "archival"`, `avatarIcon: "compass"`, `frameStyle: "stamp"`), survey submission (`surveyCompleted: true`), and custom 4-week roadmap task state (`completedTaskIds: ["custom-w1-1"]`) all return `HTTP 200` and round-trip cleanly from `data/career_gazette.db`. | **PASS** (`HTTP 400` reject + `HTTP 200` CRUD round-trip) |
| **6** | **Live AI Career Desk & Career Comparison Endpoints** | `POST /api/assistant` & `POST /api/ai/compare-careers` | Verified empty/whitespace message rejection returns `HTTP 400`; live `POST /api/assistant` returned `HTTP 200` (`model: "gemini-4-hydrogen"`, `2,183` chars); live `POST /api/ai/compare-careers` comparing `frontend-development` and `ui-ux-design` returned `HTTP 200` (`aiUsed: true`, `3,594` chars); grounded search fallback verified cleanly on `gemini-3.1-flash-lite`. | **PASS** (`HTTP 400` validation + live `HTTP 200` AI responses) |

*(An additional 12-test integration suite covering Supabase JWT auth, Pydantic bounds, schema-malformed AI output rejection, and cross-user 403 ownership isolation is also provided for the optional Python backend in `backend/tests/test_api.py` via `pytest -v`.)*

---

## 7. Environment Variables Reference

| Variable | Scope | Purpose |
| :--- | :--- | :--- |
| `GEMINI_API_KEY` | Server (`server.ts`) | Google Gemini API key powering `@google/genai` Career Desk & AI Comparison (`gemini-4-hydrogen` / `gemini-3.1-flash-lite`). |
| `OPENAI_API_KEY` | Server (`server.ts` / FastAPI) | Optional OpenAI API key to use OpenAI Responses API instead of Gemini. |
| `OPENAI_MODEL` | Server | Optional OpenAI model ID (defaults to `gpt-4.1-mini`). |
| `PORT` | Server | Express server port (defaults to `3000`). |
| `FASTAPI_BACKEND_URL` | Server | Optional upstream URL to proxy `/api/*` requests to a deployed FastAPI backend. |
| `VITE_API_BASE_URL` | Client (Vite) | Optional Render/FastAPI URL when switching frontend off Firebase/local mode. |
| `VITE_AUTH_PROVIDER` | Client (Vite) | `firebase` (default, paired with local SQLite guest mode) or `supabase`. |
| `ONET_USERNAME`, `ONET_PASSWORD` | Server / FastAPI | Optional O*NET Web Services credentials for live occupational lookups. |
| `LINKEDIN_ACCESS_TOKEN` | Server / FastAPI | Optional official LinkedIn API token (no scraping is ever performed). |
