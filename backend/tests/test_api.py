"""Comprehensive automated pytest suite covering all 12 required backend workflows."""

from types import SimpleNamespace
from unittest.mock import MagicMock, patch
import httpx


# 1. Student registration & login (Supabase Auth mocked)
def test_student_registration_and_login(client):
    fake_register_resp = MagicMock(
        status_code=200,
        content=b"{}",
        json=lambda: {
            "user": {"id": "user-reg-1", "email": "new@student.edu"},
            "access_token": "jwt-access-123",
            "refresh_token": "jwt-refresh-123",
        },
    )
    fake_login_resp = MagicMock(
        status_code=200,
        content=b"{}",
        json=lambda: {
            "user": {
                "id": "user-reg-1",
                "email": "new@student.edu",
                "user_metadata": {"full_name": "Nora Chen"},
            },
            "access_token": "jwt-access-456",
            "refresh_token": "jwt-refresh-456",
        },
    )

    with (
        patch("app.api.routes.auth._require_supabase_auth", return_value=("https://demo.supabase.co", "anon")),
        patch("httpx.AsyncClient.post", side_effect=[fake_register_resp, fake_login_resp]),
    ):
        reg = client.post(
            "/api/auth/register",
            json={"name": "Nora Chen", "email": "new@student.edu", "password": "strongpassword123"},
        )
        assert reg.status_code == 201
        assert reg.json()["user_id"] == "user-reg-1"
        assert reg.json()["access_token"] == "jwt-access-123"

        login = client.post(
            "/api/auth/login",
            json={"email": "new@student.edu", "password": "strongpassword123"},
        )
        assert login.status_code == 200
        assert login.json()["name"] == "Nora Chen"


# 2. Survey submission & validation
def test_survey_submission_and_validation(client, student_headers):
    invalid = client.post(
        "/api/profile",
        headers=student_headers,
        json={"name": "Maya Lin", "weekly_hours": 999},  # invalid > 60
    )
    assert invalid.status_code == 422

    valid = client.post(
        "/api/profile",
        headers=student_headers,
        json={
            "name": "Maya Lin",
            "interests": ["Coding", "Design"],
            "hobbies": ["Drawing", "Building things"],
            "favorite_subjects": ["Computer Science", "Art & Design"],
            "skills": [
                {"name": "HTML & CSS", "confidence": 4},
                {"name": "JavaScript or TypeScript", "confidence": 3},
            ],
            "dream_job": "Frontend Engineer",
            "work_preferences": ["Technology", "Creativity"],
            "weekly_hours": 8,
            "learning_style": "Hands-on Projects",
        },
    )
    assert valid.status_code == 200
    body = valid.json()
    assert body["survey_completed"] is True
    assert body["weekly_hours"] == 8
    assert len(body["skills"]) == 2


# 3. Profile persistence across requests
def test_profile_persistence(client, student_headers):
    client.post(
        "/api/profile",
        headers=student_headers,
        json={
            "name": "Maya Lin",
            "interests": ["AI", "Data"],
            "dream_job": "Data Scientist",
            "weekly_hours": 10,
            "headline_tag": "Data Chronicler",
        },
    )
    fetched = client.get("/api/profile/survey", headers=student_headers)
    assert fetched.status_code == 200
    assert fetched.json()["dream_job"] == "Data Scientist"
    assert fetched.json()["headline_tag"] == "Data Chronicler"


# 4. Career recommendation generation & explainable breakdown
def test_career_recommendation_generation(client, student_headers):
    client.post(
        "/api/profile",
        headers=student_headers,
        json={
            "name": "Maya Lin",
            "interests": ["Coding", "Design"],
            "hobbies": ["Drawing"],
            "favorite_subjects": ["Computer Science", "Art & Design"],
            "skills": [{"name": "HTML & CSS", "confidence": 5}],
            "dream_job": "Frontend Engineer",
            "work_preferences": ["Technology", "Creativity"],
            "weekly_hours": 6,
        },
    )
    res = client.post("/api/recommendations/generate", headers=student_headers)
    assert res.status_code == 200
    recs = res.json()
    assert len(recs) >= 6
    assert recs[0]["career"]["id"] == "frontend-development"
    assert 0 <= recs[0]["match_score"] <= 100
    assert "not probabilities of employment" in recs[0]["disclaimer"]


# 5. Career source retrieval
def test_career_source_retrieval(client):
    res = client.get("/api/careers/frontend-development/sources")
    assert res.status_code == 200
    sources = res.json()
    assert len(sources) >= 1
    assert sources[0]["source_url"].startswith("https://")
    assert "retrieved_at" in sources[0]


# 6. AI assistant API integration (OpenAI Responses API mocked)
def test_ai_assistant_api_integration(client, student_headers):
    fake_response = SimpleNamespace(
        output_text="Based on your interest in Design and Coding, start by building a semantic HTML article.",
        output=[
            SimpleNamespace(
                type="message",
                content=[
                    SimpleNamespace(
                        text="Based on your interest in Design and Coding...",
                        annotations=[
                            SimpleNamespace(
                                type="url_citation",
                                url="https://developer.mozilla.org/en-US/docs/Learn",
                                title="MDN Web Docs",
                            )
                        ],
                    )
                ],
            )
        ],
    )
    mock_client = MagicMock()
    mock_client.responses.create.return_value = fake_response

    with patch("app.services.openai_service.OpenAI", return_value=mock_client):
        res = client.post(
            "/api/ai/chat",
            headers=student_headers,
            json={"message": "What starter project fits my survey?", "use_web_search": True},
        )
    assert res.status_code == 200
    data = res.json()
    assert "semantic HTML" in data["reply"]
    assert data["used_web_search"] is True
    assert data["citations"][0]["url"] == "https://developer.mozilla.org/en-US/docs/Learn"


# 7, 8 & 9. Roadmap generation, saving, and task completion persistence
def test_roadmap_generation_saving_and_task_completion(client, student_headers):
    valid_ai_roadmap = {
        "career_title": "Frontend Development",
        "educational_disclaimer": "Educational guide only, not a job guarantee.",
        "weeks": [
            {
                "week": wk,
                "weekly_objective": f"Week {wk} foundational exploration objective",
                "tasks": [
                    {
                        "task": f"Week {wk} core exercise",
                        "description": "Practice semantic layout and accessibility.",
                        "estimated_hours": 3.0,
                        "learning_resources": [],
                    }
                ],
                "beginner_project": f"Week {wk} starter artifact",
                "expected_learning_outcome": f"Understand week {wk} fundamentals clearly.",
                "reflection_question": f"What felt easiest or hardest in week {wk}?",
            }
            for wk in (1, 2, 3, 4)
        ],
    }
    import json

    mock_client = MagicMock()
    mock_client.responses.create.return_value = SimpleNamespace(
        output_text=json.dumps(valid_ai_roadmap),
        output=[],
    )

    with patch("app.services.openai_service.OpenAI", return_value=mock_client):
        gen = client.post(
            "/api/roadmaps/generate",
            headers=student_headers,
            json={"career_id": "frontend-development", "preserve_completed": True},
        )
    assert gen.status_code == 200
    roadmap = gen.json()
    assert roadmap["duration_weeks"] == 4
    assert len(roadmap["steps"]) == 4

    step_id = roadmap["steps"][0]["id"]
    patched = client.patch(
        f"/api/roadmaps/steps/{step_id}",
        headers=student_headers,
        json={"completed": True},
    )
    assert patched.status_code == 200
    assert patched.json()["completed"] is True

    fetched = client.get(f"/api/roadmaps/{roadmap['id']}", headers=student_headers)
    assert fetched.status_code == 200
    assert fetched.json()["steps"][0]["completed"] is True


# 10. Unauthorized database access prevention
def test_unauthorized_database_access_prevention(client, student_headers, other_student_headers):
    # Unauthenticated access rejected
    unauth = client.get("/api/profile")
    assert unauth.status_code == 401

    # Student 1 saves a roadmap
    import json

    valid_plan = {
        "career_title": "Frontend Development",
        "weeks": [
            {
                "week": wk,
                "weekly_objective": f"Objective {wk} for web craft",
                "tasks": [{"task": f"Task {wk}", "description": "Build page", "estimated_hours": 2.0}],
                "beginner_project": "Portfolio card",
                "expected_learning_outcome": "Clean HTML structure",
                "reflection_question": "What worked well?",
            }
            for wk in (1, 2, 3, 4)
        ],
    }
    saved = client.post(
        "/api/roadmaps/save",
        headers=student_headers,
        json={"career_id": "frontend-development", "generated_plan": valid_plan},
    )
    assert saved.status_code == 200
    roadmap_id = saved.json()["id"]
    step_id = saved.json()["steps"][0]["id"]

    # Student 2 CANNOT read, update, or delete Student 1's roadmap
    assert client.get(f"/api/roadmaps/{roadmap_id}", headers=other_student_headers).status_code == 403
    assert (
        client.patch(
            f"/api/roadmaps/steps/{step_id}",
            headers=other_student_headers,
            json={"completed": True},
        ).status_code
        == 403
    )
    assert client.delete(f"/api/roadmaps/{roadmap_id}", headers=other_student_headers).status_code == 403


# 11. Invalid AI response handling (never saves malformed AI output)
def test_invalid_ai_response_handling(client, student_headers):
    mock_client = MagicMock()
    mock_client.responses.create.return_value = SimpleNamespace(
        output_text='{"career_title": "Broken", "weeks": [{"week": 1}]}',
        output=[],
    )

    with patch("app.services.openai_service.OpenAI", return_value=mock_client):
        res = client.post(
            "/api/roadmaps/generate",
            headers=student_headers,
            json={"career_id": "frontend-development"},
        )
    assert res.status_code == 502
    assert "failed schema validation" in res.json()["detail"]


# 12. External API failure handling (ESCO/O*NET/LinkedIn compliance)
def test_external_api_failure_handling(client, student_headers):
    with (
        patch("httpx.AsyncClient.get", side_effect=httpx.ConnectTimeout("timeout")),
        patch("app.services.research_engine.OpenAI", create=True),
    ):
        job_res = client.post(
            "/api/research/career",
            headers=student_headers,
            json={"query": "Frontend Development", "career_id": "frontend-development"},
        )
    assert job_res.status_code == 202
    job_id = job_res.json()["id"]

    status_res = client.get(f"/api/research/status/{job_id}", headers=student_headers)
    assert status_res.status_code == 200
    assert status_res.json()["status"] in ("queued", "running", "completed")
