"""Career Information Research Engine.

Retrieves and normalizes occupational data from permitted, reputable APIs:
- O*NET Web Services (requires ONET_USERNAME + ONET_PASSWORD)
- ESCO Public REST API (ec.europa.eu/esco/api)
- Official LinkedIn API interface (never scrapes; reports unavailable if unconfigured)
- OpenAI Responses API web_search tool (requires OPENAI_API_KEY)
"""

from datetime import datetime, timedelta, timezone
import logging
from urllib.parse import urlparse
import httpx
from sqlalchemy.orm import Session
from app.core.config import Settings
from app.db.models import CareerPath, CareerSource, ResearchJob

logger = logging.getLogger("career_gazette.research")

CACHE_TTL_HOURS = 24
ALLOWED_SCHEMES = {"http", "https"}
BLOCKED_HOSTS = {"localhost", "127.0.0.1", "0.0.0.0", "169.254.169.254", "::1"}


def is_safe_public_url(url: str) -> bool:
    try:
        parsed = urlparse(url.strip())
        if parsed.scheme not in ALLOWED_SCHEMES:
            return False
        host = (parsed.hostname or "").lower()
        if not host or host in BLOCKED_HOSTS or host.endswith(".local"):
            return False
        return True
    except Exception:
        return False


def upsert_career_source(
    db: Session,
    *,
    career_id: str,
    source_name: str,
    source_url: str,
    publication_date: str | None,
    verified_status: str,
    data_origin: str,
    notes: str = "",
) -> CareerSource | None:
    if not is_safe_public_url(source_url):
        return None
    now = datetime.now(timezone.utc)
    existing = (
        db.query(CareerSource)
        .filter(
            CareerSource.career_id == career_id,
            CareerSource.source_url == source_url,
        )
        .first()
    )
    if existing:
        existing.source_name = source_name[:160]
        existing.retrieved_at = now
        existing.publication_date = publication_date or existing.publication_date
        existing.verified_status = verified_status
        existing.data_origin = data_origin
        if notes:
            existing.notes = notes
        return existing

    created = CareerSource(
        career_id=career_id,
        source_name=source_name[:160],
        source_url=source_url[:500],
        retrieved_at=now,
        publication_date=publication_date,
        verified_status=verified_status,
        data_origin=data_origin,
        notes=notes,
    )
    db.add(created)
    return created


async def fetch_esco_occupations(query_text: str, settings: Settings) -> dict:
    base_url = settings.esco_api_base_url.rstrip("/")
    if not is_safe_public_url(base_url):
        return {"provider": "esco", "available": False, "reason": "Invalid ESCO base URL.", "items": []}
    url = f"{base_url}/search"
    params = {"text": query_text, "type": "occupation", "language": "en", "limit": 3}
    try:
        async with httpx.AsyncClient(timeout=8.0, headers={"User-Agent": "CareerGazette/1.0"}) as client:
            resp = await client.get(url, params=params)
            if resp.status_code != 200:
                return {
                    "provider": "esco",
                    "available": False,
                    "reason": f"ESCO API returned HTTP {resp.status_code}",
                    "items": [],
                }
            data = resp.json()
            results = data.get("_embedded", {}).get("results", [])
            items = []
            for entry in results[:3]:
                title = entry.get("title") or ""
                uri = entry.get("uri") or ""
                if title and uri and is_safe_public_url(uri):
                    items.append(
                        {
                            "title": title,
                            "source_url": uri,
                            "source_name": f"ESCO Classification — {title}",
                            "data_origin": "live",
                            "verified_status": "verified",
                        }
                    )
            return {"provider": "esco", "available": True, "items": items}
    except httpx.HTTPError as exc:
        logger.warning("ESCO lookup failed cleanly: %s", exc)
        return {"provider": "esco", "available": False, "reason": str(exc), "items": []}


async def fetch_onet_occupation(query_text: str, settings: Settings) -> dict:
    if not settings.onet_username or not settings.onet_password:
        return {
            "provider": "onet",
            "available": False,
            "reason": "O*NET Web Services credentials (ONET_USERNAME / ONET_PASSWORD) are not configured.",
            "items": [],
        }

    url = "https://services.onetcenter.org/ws/online/search"
    try:
        async with httpx.AsyncClient(
            timeout=8.0,
            auth=(settings.onet_username, settings.onet_password),
            headers={"Accept": "application/json", "User-Agent": "CareerGazette/1.0"},
        ) as client:
            resp = await client.get(url, params={"keyword": query_text, "end": 3})
            if resp.status_code != 200:
                return {
                    "provider": "onet",
                    "available": False,
                    "reason": f"O*NET API returned HTTP {resp.status_code}",
                    "items": [],
                }
            data = resp.json()
            occupations = data.get("occupation", [])
            items = []
            for occ in occupations[:3]:
                code = occ.get("code")
                title = occ.get("title")
                if code and title:
                    items.append(
                        {
                            "code": code,
                            "title": title,
                            "source_name": f"O*NET Web Services — {title} ({code})",
                            "source_url": f"https://www.onetonline.org/link/summary/{code}",
                            "data_origin": "live",
                            "verified_status": "verified",
                        }
                    )
            return {"provider": "onet", "available": True, "items": items}
    except httpx.HTTPError as exc:
        logger.warning("O*NET lookup failed cleanly: %s", exc)
        return {"provider": "onet", "available": False, "reason": str(exc), "items": []}


def check_linkedin_availability(settings: Settings) -> dict:
    """LinkedIn integration policy: official API only; never scrape or bypass authentication."""
    if not settings.linkedin_access_token:
        return {
            "provider": "linkedin",
            "available": False,
            "status": "unavailable",
            "reason": (
                "Official LinkedIn API access is unavailable (LINKEDIN_ACCESS_TOKEN not configured). "
                "The research engine never scrapes LinkedIn pages or invents LinkedIn claims."
            ),
        }
    return {
        "provider": "linkedin",
        "available": True,
        "status": "configured_authorized_token",
        "reason": "Authorized LinkedIn OAuth token present; only permitted partner endpoints may be called.",
    }


def has_fresh_cached_sources(db: Session, career_id: str) -> bool:
    cutoff = datetime.now(timezone.utc) - timedelta(hours=CACHE_TTL_HOURS)
    recent = (
        db.query(CareerSource)
        .filter(
            CareerSource.career_id == career_id,
            CareerSource.retrieved_at >= cutoff,
        )
        .first()
    )
    return recent is not None


async def run_career_research_job(
    job_id: str,
    settings: Settings,
    db_factory,
    include_web_search: bool = False,
) -> None:
    """Background synchronization job executing permitted source lookups and caching results."""
    from app.services.openai_service import run_career_web_research

    with db_factory() as db:
        job = db.get(ResearchJob, job_id)
        if not job:
            return
        job.status = "running"
        db.commit()

        query_text = job.query
        career_id = job.career_id
        if not career_id:
            matched = (
                db.query(CareerPath)
                .filter(CareerPath.title.ilike(f"%{query_text}%"))
                .first()
            )
            career_id = matched.id if matched else None

        provider_reports = []
        added_sources = 0

        try:
            esco_res = await fetch_esco_occupations(query_text, settings)
            provider_reports.append(
                {"provider": "esco", "available": esco_res["available"], "count": len(esco_res.get("items", []))}
            )
            if career_id:
                for item in esco_res.get("items", []):
                    src = upsert_career_source(
                        db,
                        career_id=career_id,
                        source_name=item["source_name"],
                        source_url=item["source_url"],
                        publication_date=None,
                        verified_status="verified",
                        data_origin="live",
                        notes="Synced from ESCO public classification API.",
                    )
                    if src:
                        added_sources += 1

            onet_res = await fetch_onet_occupation(query_text, settings)
            provider_reports.append(
                {
                    "provider": "onet",
                    "available": onet_res["available"],
                    "reason": onet_res.get("reason"),
                    "count": len(onet_res.get("items", [])),
                }
            )
            if career_id:
                for item in onet_res.get("items", []):
                    src = upsert_career_source(
                        db,
                        career_id=career_id,
                        source_name=item["source_name"],
                        source_url=item["source_url"],
                        publication_date=None,
                        verified_status="verified",
                        data_origin="live",
                        notes="Synced from O*NET Web Services.",
                    )
                    if src:
                        added_sources += 1

            linkedin_status = check_linkedin_availability(settings)
            provider_reports.append(linkedin_status)

            web_citations: list[dict] = []
            if include_web_search:
                web_res = run_career_web_research(query_text, settings)
                provider_reports.append(
                    {
                        "provider": "openai_web_search",
                        "available": web_res["available"],
                        "reason": web_res.get("reason"),
                        "count": len(web_res.get("citations", [])),
                    }
                )
                web_citations = web_res.get("citations", [])
                if career_id:
                    for cite in web_citations:
                        src = upsert_career_source(
                            db,
                            career_id=career_id,
                            source_name=cite.get("title") or "OpenAI Web Search Citation",
                            source_url=cite["url"],
                            publication_date=None,
                            verified_status="verified_citation",
                            data_origin="live",
                            notes="Retrieved via OpenAI Responses API web_search.",
                        )
                        if src:
                            added_sources += 1

            job.status = "completed"
            job.completed_at = datetime.now(timezone.utc)
            job.result_summary = {
                "career_id": career_id,
                "sources_upserted": added_sources,
                "providers": provider_reports,
                "web_citations": web_citations,
                "retrieved_at": job.completed_at.isoformat(),
            }
            db.commit()
        except Exception as exc:
            logger.exception("Career research job %s failed", job_id)
            job.status = "failed"
            job.error_message = str(exc)
            job.completed_at = datetime.now(timezone.utc)
            db.commit()
