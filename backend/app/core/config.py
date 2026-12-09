from functools import lru_cache
from typing import List
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )

    environment: str = "development"
    log_level: str = "INFO"

    # Database
    database_url: str = "sqlite:///./career_gazette_dev.db"

    # Supabase
    supabase_url: str = ""
    supabase_anon_key: str = ""
    supabase_service_role_key: str = ""
    supabase_jwt_secret: str = ""

    # OpenAI Responses API
    openai_api_key: str = ""
    openai_model: str = "gpt-4.1-mini"

    # Frontend / CORS
    frontend_url: str = "http://localhost:3000"
    additional_cors_origins: str = ""

    # Career Research APIs
    onet_username: str = ""
    onet_password: str = ""
    esco_api_base_url: str = "https://ec.europa.eu/esco/api"
    us_bls_api_key: str = ""
    careeronestop_user_id: str = ""
    careeronestop_api_key: str = ""
    linkedin_access_token: str = ""

    # Rate Limiting
    rate_limit_default: str = "60/minute"
    rate_limit_ai: str = "20/minute"

    @property
    def cors_origins(self) -> List[str]:
        origins = [
            o.strip().rstrip("/")
            for o in self.frontend_url.split(",")
            if o.strip()
        ]
        if self.additional_cors_origins:
            origins.extend(
                o.strip().rstrip("/")
                for o in self.additional_cors_origins.split(",")
                if o.strip()
            )
        if self.environment == "development" and "http://localhost:3000" not in origins:
            origins.append("http://localhost:3000")
        return list(dict.fromkeys(origins))

    @property
    def normalized_database_url(self) -> str:
        url = self.database_url.strip()
        if url.startswith("postgres://"):
            url = url.replace("postgres://", "postgresql+psycopg://", 1)
        elif url.startswith("postgresql://") and "+psycopg" not in url:
            url = url.replace("postgresql://", "postgresql+psycopg://", 1)
        return url


@lru_cache
def get_settings() -> Settings:
    return Settings()
