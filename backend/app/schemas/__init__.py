from datetime import datetime
from typing import Literal
from pydantic import BaseModel, ConfigDict, EmailStr, Field, field_validator


# --- Auth Schemas ---
class RegisterRequest(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    email: EmailStr
    password: str = Field(min_length=6, max_length=128)


class LoginRequest(BaseModel):
    email: EmailStr
    password: str = Field(min_length=1, max_length=128)


class AuthSessionResponse(BaseModel):
    user_id: str
    email: str
    name: str
    access_token: str | None = None
    refresh_token: str | None = None
    token_type: str = "bearer"
    email_confirmation_required: bool = False
    survey_completed: bool = False


class AuthUserMeResponse(BaseModel):
    user_id: str
    email: str
    name: str
    survey_completed: bool


# --- Profile & Survey Schemas ---
class SkillInput(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    confidence: int = Field(default=2, ge=1, le=5)


class SkillResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: str
    name: str
    confidence: int


class ProfileUpsertRequest(BaseModel):
    name: str = Field(default="Student Reader", min_length=1, max_length=120)
    interests: list[str] = Field(default_factory=list, max_length=20)
    hobbies: list[str] = Field(default_factory=list, max_length=20)
    dream_job: str = Field(default="", max_length=120)
    favorite_subjects: list[str] = Field(default_factory=list, max_length=20)
    work_preferences: list[str] = Field(default_factory=list, max_length=15)
    weekly_hours: int = Field(default=6, ge=1, le=60)
    learning_style: str = Field(default="Hands-on Projects", max_length=80)
    experience_level: str = Field(default="Just Starting", max_length=40)
    skills: list[SkillInput | str] = Field(default_factory=list, max_length=30)
    survey_completed: bool | None = None
    headline_tag: str = Field(default="Curious Explorer", max_length=80)
    school_or_focus: str = Field(default="", max_length=100)
    bio: str = Field(default="", max_length=320)
    accent_color: Literal["vermilion", "charcoal", "forest", "cobalt"] = "vermilion"
    paper_tone: Literal["ivory", "archival", "sepia"] = "ivory"

    @field_validator("interests", "hobbies", "favorite_subjects", "work_preferences")
    @classmethod
    def sanitize_tag_list(cls, value: list[str]) -> list[str]:
        seen: list[str] = []
        for item in value:
            clean = item.strip()[:120]
            if clean and clean not in seen:
                seen.append(clean)
        return seen


class ProfileResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    user_id: str
    email: str
    name: str
    interests: list[str]
    hobbies: list[str]
    dream_job: str
    favorite_subjects: list[str]
    work_preferences: list[str]
    weekly_hours: int
    learning_style: str
    experience_level: str
    survey_completed: bool
    headline_tag: str
    school_or_focus: str
    bio: str
    accent_color: str
    paper_tone: str
    skills: list[SkillResponse] = Field(default_factory=list)
    created_at: datetime
    updated_at: datetime


# --- Career & Source Schemas ---
class CitationLink(BaseModel):
    title: str
    url: str
    source_name: str = "Web Source"
    retrieved_at: datetime | None = None
    data_origin: Literal["live", "cached", "curated"] = "curated"


class CareerSourceResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: str
    career_id: str
    source_name: str
    source_url: str
    retrieved_at: datetime
    publication_date: str | None = None
    verified_status: str
    data_origin: str
    notes: str = ""


class CareerPathResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: str
    title: str
    section_label: str
    byline: str
    summary: str
    description: str
    starter_skills: list[str]
    required_skills: list[str]
    interests: list[str]
    relevant_hobbies: list[str]
    relevant_subjects: list[str]
    relevant_work_preferences: list[str]
    tools: list[str]
    beginner_projects: list[dict]
    typical_responsibilities: list[str]
    educational_pathways: str
    learning_resources: list[dict]
    onet_soc_code: str | None = None
    esco_uri: str | None = None
    updated_at: datetime
    sources: list[CareerSourceResponse] = Field(default_factory=list)


class PaginatedCareersResponse(BaseModel):
    items: list[CareerPathResponse]
    total: int
    page: int
    page_size: int


# --- Recommendations ---
class ScoreBreakdown(BaseModel):
    interests_points: float
    hobbies_points: float
    subjects_points: float
    skills_points: float
    work_preferences_points: float
    dream_job_points: float
    formula_note: str


class RecommendationItemResponse(BaseModel):
    career: CareerPathResponse
    match_score: float = Field(ge=0, le=100)
    score_breakdown: ScoreBreakdown
    explanation: str
    matched_skills: list[str]
    next_skills: list[str]
    disclaimer: str = (
        "Match scores reflect alignment with your survey interests and starter skills only; "
        "they are not probabilities of employment or career outcomes."
    )


class CompareCareersRequest(BaseModel):
    career_ids: list[str] = Field(min_length=2, max_length=4)


class CompareCareersResponse(BaseModel):
    careers: list[CareerPathResponse]
    comparison_notes: str
    shared_skills: list[str]
    citations: list[CitationLink] = Field(default_factory=list)
    ai_used: bool = False


# --- Four-Week Roadmap Schemas (Strict AI Validation) ---
class RoadmapTaskGenerated(BaseModel):
    task: str = Field(min_length=4, max_length=280)
    description: str = Field(min_length=4, max_length=600)
    estimated_hours: float = Field(gt=0, le=30)
    learning_resources: list[CitationLink] = Field(default_factory=list)


class RoadmapWeekGenerated(BaseModel):
    week: int = Field(ge=1, le=4)
    weekly_objective: str = Field(min_length=6, max_length=400)
    tasks: list[RoadmapTaskGenerated] = Field(min_length=1, max_length=6)
    beginner_project: str = Field(min_length=4, max_length=400)
    expected_learning_outcome: str = Field(min_length=6, max_length=400)
    reflection_question: str = Field(min_length=6, max_length=300)


class FourWeekRoadmapAIOutput(BaseModel):
    career_title: str
    educational_disclaimer: str = (
        "This four-week plan is a structured educational exploration guide, not a guarantee of admission or employment."
    )
    weeks: list[RoadmapWeekGenerated] = Field(min_length=4, max_length=4)

    @field_validator("weeks")
    @classmethod
    def check_exact_weeks(cls, weeks: list[RoadmapWeekGenerated]) -> list[RoadmapWeekGenerated]:
        week_nums = sorted(w.week for w in weeks)
        if week_nums != [1, 2, 3, 4]:
            raise ValueError("Roadmap must contain exactly weeks 1, 2, 3, and 4.")
        return sorted(weeks, key=lambda w: w.week)


class RoadmapGenerateRequest(BaseModel):
    career_id: str = Field(min_length=1, max_length=80)
    preserve_completed: bool = True


class RoadmapStepResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: str
    roadmap_id: str
    week: int
    step_order: int
    week_objective: str
    task: str
    description: str
    estimated_hours: float
    learning_resources: list[dict]
    beginner_project: str
    expected_outcome: str
    reflection_question: str
    completed: bool
    completed_at: datetime | None = None


class RoadmapResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: str
    user_id: str
    career_id: str
    career_title: str
    duration_weeks: int
    weekly_hours: int
    learning_style: str
    ai_generated: bool
    disclaimer: str = (
        "This four-week learning plan supports educational exploration and is not a guarantee of employment."
    )
    created_at: datetime
    updated_at: datetime
    steps: list[RoadmapStepResponse] = Field(default_factory=list)


class RoadmapSaveRequest(BaseModel):
    career_id: str = Field(min_length=1, max_length=80)
    weekly_hours: int | None = Field(default=None, ge=1, le=60)
    learning_style: str | None = Field(default=None, max_length=80)
    preserve_completed: bool = True
    generated_plan: FourWeekRoadmapAIOutput


class RoadmapStepPatchRequest(BaseModel):
    completed: bool


# --- AI Assistant Schemas ---
class AIChatRequest(BaseModel):
    message: str = Field(min_length=1, max_length=1500)
    conversation_id: str | None = None
    use_web_search: bool = False


class AIChatResponse(BaseModel):
    conversation_id: str
    reply: str
    citations: list[CitationLink] = Field(default_factory=list)
    used_web_search: bool = False
    model: str


class ExplainCareerRequest(BaseModel):
    career_id: str = Field(min_length=1, max_length=80)
    use_web_search: bool = False


class ExplainCareerResponse(BaseModel):
    career_id: str
    career_title: str
    explanation: str
    citations: list[CitationLink] = Field(default_factory=list)
    used_web_search: bool = False


# --- Research Job Schemas ---
class ResearchCareerRequest(BaseModel):
    query: str = Field(min_length=2, max_length=160)
    career_id: str | None = Field(default=None, max_length=80)
    include_web_search: bool = False


class ResearchJobResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: str
    query: str
    career_id: str | None = None
    status: str
    result_summary: dict
    error_message: str | None = None
    created_at: datetime
    completed_at: datetime | None = None


# --- Dashboard Schema ---
class DashboardResponse(BaseModel):
    profile: ProfileResponse
    recommendations: list[RecommendationItemResponse]
    roadmaps: list[RoadmapResponse]
    saved_career_ids: list[str]
    career_ticker_titles: list[str]
    latest_conversation_id: str | None = None
