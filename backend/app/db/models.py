from datetime import datetime, timezone
import uuid
from sqlalchemy import (
    Boolean,
    CheckConstraint,
    DateTime,
    Float,
    ForeignKey,
    Index,
    Integer,
    JSON,
    String,
    Text,
    UniqueConstraint,
)
from sqlalchemy.dialects.postgresql import JSONB
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.db.database import Base

JSON_TYPE = JSON().with_variant(JSONB, "postgresql")


def utc_now() -> datetime:
    return datetime.now(timezone.utc)


def new_uuid() -> str:
    return str(uuid.uuid4())


class Profile(Base):
    __tablename__ = "profiles"
    __table_args__ = (
        CheckConstraint("weekly_hours >= 1 AND weekly_hours <= 60", name="ck_profiles_weekly_hours"),
        Index("ix_profiles_email", "email"),
    )

    user_id: Mapped[str] = mapped_column(String(64), primary_key=True)
    email: Mapped[str] = mapped_column(String(255), nullable=False, unique=True)
    name: Mapped[str] = mapped_column(String(120), nullable=False, default="Student Reader")
    interests: Mapped[list] = mapped_column(JSON_TYPE, nullable=False, default=list)
    hobbies: Mapped[list] = mapped_column(JSON_TYPE, nullable=False, default=list)
    dream_job: Mapped[str] = mapped_column(String(120), nullable=False, default="")
    favorite_subjects: Mapped[list] = mapped_column(JSON_TYPE, nullable=False, default=list)
    work_preferences: Mapped[list] = mapped_column(JSON_TYPE, nullable=False, default=list)
    weekly_hours: Mapped[int] = mapped_column(Integer, nullable=False, default=6)
    learning_style: Mapped[str] = mapped_column(
        String(80), nullable=False, default="Hands-on Projects"
    )
    experience_level: Mapped[str] = mapped_column(
        String(40), nullable=False, default="Just Starting"
    )
    survey_completed: Mapped[bool] = mapped_column(Boolean, nullable=False, default=False)
    headline_tag: Mapped[str] = mapped_column(
        String(80), nullable=False, default="Curious Explorer"
    )
    school_or_focus: Mapped[str] = mapped_column(String(100), nullable=False, default="")
    bio: Mapped[str] = mapped_column(String(320), nullable=False, default="")
    accent_color: Mapped[str] = mapped_column(String(24), nullable=False, default="vermilion")
    paper_tone: Mapped[str] = mapped_column(String(24), nullable=False, default="ivory")
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=utc_now
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=utc_now, onupdate=utc_now
    )

    skills: Mapped[list["Skill"]] = relationship(
        back_populates="profile", cascade="all, delete-orphan"
    )
    roadmaps: Mapped[list["Roadmap"]] = relationship(
        back_populates="profile", cascade="all, delete-orphan"
    )
    conversations: Mapped[list["Conversation"]] = relationship(
        back_populates="profile", cascade="all, delete-orphan"
    )
    recommendations: Mapped[list["CareerRecommendation"]] = relationship(
        back_populates="profile", cascade="all, delete-orphan"
    )
    saved_careers: Mapped[list["SavedCareer"]] = relationship(
        back_populates="profile", cascade="all, delete-orphan"
    )


class Skill(Base):
    __tablename__ = "skills"
    __table_args__ = (
        UniqueConstraint("user_id", "name", name="uq_skills_user_name"),
        CheckConstraint("confidence >= 1 AND confidence <= 5", name="ck_skills_confidence"),
        Index("ix_skills_user_id", "user_id"),
    )

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=new_uuid)
    user_id: Mapped[str] = mapped_column(
        String(64), ForeignKey("profiles.user_id", ondelete="CASCADE"), nullable=False
    )
    name: Mapped[str] = mapped_column(String(120), nullable=False)
    confidence: Mapped[int] = mapped_column(Integer, nullable=False, default=2)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=utc_now
    )

    profile: Mapped["Profile"] = relationship(back_populates="skills")


class CareerPath(Base):
    __tablename__ = "career_paths"
    __table_args__ = (Index("ix_career_paths_title", "title"),)

    id: Mapped[str] = mapped_column(String(80), primary_key=True)
    title: Mapped[str] = mapped_column(String(140), nullable=False, unique=True)
    section_label: Mapped[str] = mapped_column(String(120), nullable=False, default="")
    byline: Mapped[str] = mapped_column(
        String(120), nullable=False, default="Verified Career Dossier"
    )
    summary: Mapped[str] = mapped_column(Text, nullable=False, default="")
    description: Mapped[str] = mapped_column(Text, nullable=False)
    starter_skills: Mapped[list] = mapped_column(JSON_TYPE, nullable=False, default=list)
    required_skills: Mapped[list] = mapped_column(JSON_TYPE, nullable=False, default=list)
    interests: Mapped[list] = mapped_column(JSON_TYPE, nullable=False, default=list)
    relevant_hobbies: Mapped[list] = mapped_column(JSON_TYPE, nullable=False, default=list)
    relevant_subjects: Mapped[list] = mapped_column(JSON_TYPE, nullable=False, default=list)
    relevant_work_preferences: Mapped[list] = mapped_column(
        JSON_TYPE, nullable=False, default=list
    )
    tools: Mapped[list] = mapped_column(JSON_TYPE, nullable=False, default=list)
    beginner_projects: Mapped[list] = mapped_column(JSON_TYPE, nullable=False, default=list)
    typical_responsibilities: Mapped[list] = mapped_column(JSON_TYPE, nullable=False, default=list)
    educational_pathways: Mapped[str] = mapped_column(Text, nullable=False, default="")
    learning_resources: Mapped[list] = mapped_column(JSON_TYPE, nullable=False, default=list)
    weekly_blueprint: Mapped[list] = mapped_column(JSON_TYPE, nullable=False, default=list)
    onet_soc_code: Mapped[str | None] = mapped_column(String(24), nullable=True)
    esco_uri: Mapped[str | None] = mapped_column(String(255), nullable=True)
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=utc_now, onupdate=utc_now
    )

    sources: Mapped[list["CareerSource"]] = relationship(
        back_populates="career", cascade="all, delete-orphan"
    )


class CareerSource(Base):
    __tablename__ = "career_sources"
    __table_args__ = (
        UniqueConstraint("career_id", "source_url", name="uq_career_sources_career_url"),
        Index("ix_career_sources_career_id", "career_id"),
    )

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=new_uuid)
    career_id: Mapped[str] = mapped_column(
        String(80), ForeignKey("career_paths.id", ondelete="CASCADE"), nullable=False
    )
    source_name: Mapped[str] = mapped_column(String(160), nullable=False)
    source_url: Mapped[str] = mapped_column(String(500), nullable=False)
    retrieved_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=utc_now
    )
    publication_date: Mapped[str | None] = mapped_column(String(64), nullable=True)
    verified_status: Mapped[str] = mapped_column(
        String(40), nullable=False, default="verified"
    )
    data_origin: Mapped[str] = mapped_column(
        String(24), nullable=False, default="curated"
    )  # live | cached | curated
    notes: Mapped[str] = mapped_column(Text, nullable=False, default="")

    career: Mapped["CareerPath"] = relationship(back_populates="sources")


class Roadmap(Base):
    __tablename__ = "roadmaps"
    __table_args__ = (
        CheckConstraint("duration_weeks = 4", name="ck_roadmaps_four_weeks"),
        CheckConstraint("weekly_hours >= 1 AND weekly_hours <= 60", name="ck_roadmaps_hours"),
        Index("ix_roadmaps_user_career", "user_id", "career_id"),
    )

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=new_uuid)
    user_id: Mapped[str] = mapped_column(
        String(64), ForeignKey("profiles.user_id", ondelete="CASCADE"), nullable=False
    )
    career_id: Mapped[str] = mapped_column(
        String(80), ForeignKey("career_paths.id", ondelete="CASCADE"), nullable=False
    )
    career_title: Mapped[str] = mapped_column(String(140), nullable=False)
    duration_weeks: Mapped[int] = mapped_column(Integer, nullable=False, default=4)
    weekly_hours: Mapped[int] = mapped_column(Integer, nullable=False, default=6)
    learning_style: Mapped[str] = mapped_column(
        String(80), nullable=False, default="Hands-on Projects"
    )
    ai_generated: Mapped[bool] = mapped_column(Boolean, nullable=False, default=False)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=utc_now
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=utc_now, onupdate=utc_now
    )

    profile: Mapped["Profile"] = relationship(back_populates="roadmaps")
    steps: Mapped[list["RoadmapStep"]] = relationship(
        back_populates="roadmap",
        cascade="all, delete-orphan",
        order_by="RoadmapStep.week, RoadmapStep.step_order",
    )


class RoadmapStep(Base):
    __tablename__ = "roadmap_steps"
    __table_args__ = (
        CheckConstraint("week >= 1 AND week <= 4", name="ck_roadmap_steps_week"),
        CheckConstraint("estimated_hours > 0 AND estimated_hours <= 40", name="ck_roadmap_steps_hours"),
        Index("ix_roadmap_steps_roadmap_week", "roadmap_id", "week"),
    )

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=new_uuid)
    roadmap_id: Mapped[str] = mapped_column(
        String(36), ForeignKey("roadmaps.id", ondelete="CASCADE"), nullable=False
    )
    week: Mapped[int] = mapped_column(Integer, nullable=False)
    step_order: Mapped[int] = mapped_column(Integer, nullable=False, default=1)
    week_objective: Mapped[str] = mapped_column(Text, nullable=False, default="")
    task: Mapped[str] = mapped_column(String(300), nullable=False)
    description: Mapped[str] = mapped_column(Text, nullable=False, default="")
    estimated_hours: Mapped[float] = mapped_column(Float, nullable=False, default=2.0)
    learning_resources: Mapped[list] = mapped_column(JSON_TYPE, nullable=False, default=list)
    beginner_project: Mapped[str] = mapped_column(Text, nullable=False, default="")
    expected_outcome: Mapped[str] = mapped_column(Text, nullable=False, default="")
    reflection_question: Mapped[str] = mapped_column(Text, nullable=False, default="")
    completed: Mapped[bool] = mapped_column(Boolean, nullable=False, default=False)
    completed_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)

    roadmap: Mapped["Roadmap"] = relationship(back_populates="steps")


class Conversation(Base):
    __tablename__ = "conversations"
    __table_args__ = (Index("ix_conversations_user_id", "user_id"),)

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=new_uuid)
    user_id: Mapped[str] = mapped_column(
        String(64), ForeignKey("profiles.user_id", ondelete="CASCADE"), nullable=False
    )
    title: Mapped[str] = mapped_column(
        String(160), nullable=False, default="Career Desk Consultation"
    )
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=utc_now
    )

    profile: Mapped["Profile"] = relationship(back_populates="conversations")
    messages: Mapped[list["ChatMessage"]] = relationship(
        back_populates="conversation",
        cascade="all, delete-orphan",
        order_by="ChatMessage.created_at",
    )


class ChatMessage(Base):
    __tablename__ = "chat_messages"
    __table_args__ = (
        CheckConstraint("role IN ('user', 'assistant')", name="ck_chat_messages_role"),
        Index("ix_chat_messages_conversation_id", "conversation_id"),
    )

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=new_uuid)
    conversation_id: Mapped[str] = mapped_column(
        String(36), ForeignKey("conversations.id", ondelete="CASCADE"), nullable=False
    )
    role: Mapped[str] = mapped_column(String(16), nullable=False)
    message: Mapped[str] = mapped_column(Text, nullable=False)
    citations: Mapped[list] = mapped_column(JSON_TYPE, nullable=False, default=list)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=utc_now
    )

    conversation: Mapped["Conversation"] = relationship(back_populates="messages")


class CareerRecommendation(Base):
    __tablename__ = "career_recommendations"
    __table_args__ = (
        UniqueConstraint("user_id", "career_id", name="uq_career_rec_user_career"),
        CheckConstraint("match_score >= 0 AND match_score <= 100", name="ck_career_rec_score"),
        Index("ix_career_recommendations_user_id", "user_id"),
    )

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=new_uuid)
    user_id: Mapped[str] = mapped_column(
        String(64), ForeignKey("profiles.user_id", ondelete="CASCADE"), nullable=False
    )
    career_id: Mapped[str] = mapped_column(
        String(80), ForeignKey("career_paths.id", ondelete="CASCADE"), nullable=False
    )
    match_score: Mapped[float] = mapped_column(Float, nullable=False)
    score_breakdown: Mapped[dict] = mapped_column(JSON_TYPE, nullable=False, default=dict)
    explanation: Mapped[str] = mapped_column(Text, nullable=False)
    matched_skills: Mapped[list] = mapped_column(JSON_TYPE, nullable=False, default=list)
    next_skills: Mapped[list] = mapped_column(JSON_TYPE, nullable=False, default=list)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=utc_now
    )

    profile: Mapped["Profile"] = relationship(back_populates="recommendations")
    career: Mapped["CareerPath"] = relationship()


class SavedCareer(Base):
    __tablename__ = "saved_careers"
    __table_args__ = (
        UniqueConstraint("user_id", "career_id", name="uq_saved_career_user_career"),
        Index("ix_saved_careers_user_id", "user_id"),
    )

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=new_uuid)
    user_id: Mapped[str] = mapped_column(
        String(64), ForeignKey("profiles.user_id", ondelete="CASCADE"), nullable=False
    )
    career_id: Mapped[str] = mapped_column(
        String(80), ForeignKey("career_paths.id", ondelete="CASCADE"), nullable=False
    )
    notes: Mapped[str] = mapped_column(String(500), nullable=False, default="")
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=utc_now
    )

    profile: Mapped["Profile"] = relationship(back_populates="saved_careers")


class ResearchJob(Base):
    __tablename__ = "research_jobs"
    __table_args__ = (Index("ix_research_jobs_status", "status"),)

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=new_uuid)
    requested_by: Mapped[str] = mapped_column(String(64), nullable=False)
    query: Mapped[str] = mapped_column(String(200), nullable=False)
    career_id: Mapped[str | None] = mapped_column(String(80), nullable=True)
    status: Mapped[str] = mapped_column(String(24), nullable=False, default="queued")
    result_summary: Mapped[dict] = mapped_column(JSON_TYPE, nullable=False, default=dict)
    error_message: Mapped[str | None] = mapped_column(Text, nullable=True)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=utc_now
    )
    completed_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
