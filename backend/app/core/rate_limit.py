from fastapi import Request
from slowapi import Limiter
from slowapi.util import get_remote_address
from app.core.config import get_settings


def _rate_limit_key(request: Request) -> str:
    user_id = getattr(request.state, "user_id", None)
    if user_id:
        return f"user:{user_id}"
    return get_remote_address(request)


settings = get_settings()
limiter = Limiter(
    key_func=_rate_limit_key,
    default_limits=[settings.rate_limit_default],
)
