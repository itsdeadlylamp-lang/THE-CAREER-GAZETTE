import os
import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

os.environ.setdefault("DATABASE_URL", "sqlite:///:memory:")
os.environ.setdefault("SUPABASE_JWT_SECRET", "test-secret-key-for-pytest-only-32bytes")
os.environ.setdefault("OPENAI_API_KEY", "test-openai-key")
os.environ.setdefault("OPENAI_MODEL", "gpt-4.1-mini")

import jwt
from app.core.security import AuthenticatedUser, get_current_user
from app.db.database import Base, get_db
from app.db.seed import seed_database
from app.main import app


@pytest.fixture()
def db_session():
    engine = create_engine(
        "sqlite:///:memory:",
        connect_args={"check_same_thread": False},
        poolclass=StaticPool,
    )
    TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
    Base.metadata.create_all(bind=engine)
    session = TestingSessionLocal()
    seed_database(session)
    try:
        yield session
    finally:
        session.close()
        Base.metadata.drop_all(bind=engine)


@pytest.fixture()
def client(db_session):
    def override_get_db():
        try:
            yield db_session
        finally:
            pass

    app.dependency_overrides[get_db] = override_get_db
    with TestClient(app) as test_client:
        yield test_client
    app.dependency_overrides.clear()


def make_test_token(user_id: str, email: str = "student@test.edu", name: str = "Maya Lin") -> str:
    return jwt.encode(
        {
            "sub": user_id,
            "email": email,
            "aud": "authenticated",
            "user_metadata": {"full_name": name},
        },
        os.environ["SUPABASE_JWT_SECRET"],
        algorithm="HS256",
    )


@pytest.fixture()
def student_headers():
    token = make_test_token("student-uid-001", "maya@university.edu", "Maya Lin")
    return {"Authorization": f"Bearer {token}"}


@pytest.fixture()
def other_student_headers():
    token = make_test_token("student-uid-999", "alex@university.edu", "Alex Rivera")
    return {"Authorization": f"Bearer {token}"}
