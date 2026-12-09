"""Initial Career Gazette schema with indexes, constraints, and optional Supabase RLS.

Revision ID: 0001_initial_schema
Revises:
Create Date: 2026-12-08
"""

from typing import Sequence, Union
from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects import postgresql

revision: str = "0001_initial_schema"
down_revision: Union[str, None] = None
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None

JSON_TYPE = sa.JSON().with_variant(postgresql.JSONB(astext_type=sa.Text()), "postgresql")


def upgrade() -> None:
    op.create_table(
        "profiles",
        sa.Column("user_id", sa.String(length=64), primary_key=True),
        sa.Column("email", sa.String(length=255), nullable=False, unique=True),
        sa.Column("name", sa.String(length=120), nullable=False, server_default="Student Reader"),
        sa.Column("interests", JSON_TYPE, nullable=False),
        sa.Column("hobbies", JSON_TYPE, nullable=False),
        sa.Column("dream_job", sa.String(length=120), nullable=False, server_default=""),
        sa.Column("favorite_subjects", JSON_TYPE, nullable=False),
        sa.Column("work_preferences", JSON_TYPE, nullable=False),
        sa.Column("weekly_hours", sa.Integer(), nullable=False, server_default="6"),
        sa.Column("learning_style", sa.String(length=80), nullable=False, server_default="Hands-on Projects"),
        sa.Column("experience_level", sa.String(length=40), nullable=False, server_default="Just Starting"),
        sa.Column("survey_completed", sa.Boolean(), nullable=False, server_default=sa.false()),
        sa.Column("headline_tag", sa.String(length=80), nullable=False, server_default="Curious Explorer"),
        sa.Column("school_or_focus", sa.String(length=100), nullable=False, server_default=""),
        sa.Column("bio", sa.String(length=320), nullable=False, server_default=""),
        sa.Column("accent_color", sa.String(length=24), nullable=False, server_default="vermilion"),
        sa.Column("paper_tone", sa.String(length=24), nullable=False, server_default="ivory"),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("updated_at", sa.DateTime(timezone=True), nullable=False),
        sa.CheckConstraint("weekly_hours >= 1 AND weekly_hours <= 60", name="ck_profiles_weekly_hours"),
    )
    op.create_index("ix_profiles_email", "profiles", ["email"])

    op.create_table(
        "career_paths",
        sa.Column("id", sa.String(length=80), primary_key=True),
        sa.Column("title", sa.String(length=140), nullable=False, unique=True),
        sa.Column("section_label", sa.String(length=120), nullable=False, server_default=""),
        sa.Column("byline", sa.String(length=120), nullable=False, server_default="Verified Career Dossier"),
        sa.Column("summary", sa.Text(), nullable=False, server_default=""),
        sa.Column("description", sa.Text(), nullable=False),
        sa.Column("starter_skills", JSON_TYPE, nullable=False),
        sa.Column("required_skills", JSON_TYPE, nullable=False),
        sa.Column("interests", JSON_TYPE, nullable=False),
        sa.Column("relevant_hobbies", JSON_TYPE, nullable=False),
        sa.Column("relevant_subjects", JSON_TYPE, nullable=False),
        sa.Column("relevant_work_preferences", JSON_TYPE, nullable=False),
        sa.Column("tools", JSON_TYPE, nullable=False),
        sa.Column("beginner_projects", JSON_TYPE, nullable=False),
        sa.Column("typical_responsibilities", JSON_TYPE, nullable=False),
        sa.Column("educational_pathways", sa.Text(), nullable=False, server_default=""),
        sa.Column("learning_resources", JSON_TYPE, nullable=False),
        sa.Column("weekly_blueprint", JSON_TYPE, nullable=False),
        sa.Column("onet_soc_code", sa.String(length=24), nullable=True),
        sa.Column("esco_uri", sa.String(length=255), nullable=True),
        sa.Column("updated_at", sa.DateTime(timezone=True), nullable=False),
    )
    op.create_index("ix_career_paths_title", "career_paths", ["title"])

    op.create_table(
        "skills",
        sa.Column("id", sa.String(length=36), primary_key=True),
        sa.Column("user_id", sa.String(length=64), sa.ForeignKey("profiles.user_id", ondelete="CASCADE"), nullable=False),
        sa.Column("name", sa.String(length=120), nullable=False),
        sa.Column("confidence", sa.Integer(), nullable=False, server_default="2"),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
        sa.UniqueConstraint("user_id", "name", name="uq_skills_user_name"),
        sa.CheckConstraint("confidence >= 1 AND confidence <= 5", name="ck_skills_confidence"),
    )
    op.create_index("ix_skills_user_id", "skills", ["user_id"])

    op.create_table(
        "career_sources",
        sa.Column("id", sa.String(length=36), primary_key=True),
        sa.Column("career_id", sa.String(length=80), sa.ForeignKey("career_paths.id", ondelete="CASCADE"), nullable=False),
        sa.Column("source_name", sa.String(length=160), nullable=False),
        sa.Column("source_url", sa.String(length=500), nullable=False),
        sa.Column("retrieved_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("publication_date", sa.String(length=64), nullable=True),
        sa.Column("verified_status", sa.String(length=40), nullable=False, server_default="verified"),
        sa.Column("data_origin", sa.String(length=24), nullable=False, server_default="curated"),
        sa.Column("notes", sa.Text(), nullable=False, server_default=""),
        sa.UniqueConstraint("career_id", "source_url", name="uq_career_sources_career_url"),
    )
    op.create_index("ix_career_sources_career_id", "career_sources", ["career_id"])

    op.create_table(
        "roadmaps",
        sa.Column("id", sa.String(length=36), primary_key=True),
        sa.Column("user_id", sa.String(length=64), sa.ForeignKey("profiles.user_id", ondelete="CASCADE"), nullable=False),
        sa.Column("career_id", sa.String(length=80), sa.ForeignKey("career_paths.id", ondelete="CASCADE"), nullable=False),
        sa.Column("career_title", sa.String(length=140), nullable=False),
        sa.Column("duration_weeks", sa.Integer(), nullable=False, server_default="4"),
        sa.Column("weekly_hours", sa.Integer(), nullable=False, server_default="6"),
        sa.Column("learning_style", sa.String(length=80), nullable=False, server_default="Hands-on Projects"),
        sa.Column("ai_generated", sa.Boolean(), nullable=False, server_default=sa.false()),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("updated_at", sa.DateTime(timezone=True), nullable=False),
        sa.CheckConstraint("duration_weeks = 4", name="ck_roadmaps_four_weeks"),
        sa.CheckConstraint("weekly_hours >= 1 AND weekly_hours <= 60", name="ck_roadmaps_hours"),
    )
    op.create_index("ix_roadmaps_user_career", "roadmaps", ["user_id", "career_id"])

    op.create_table(
        "roadmap_steps",
        sa.Column("id", sa.String(length=36), primary_key=True),
        sa.Column("roadmap_id", sa.String(length=36), sa.ForeignKey("roadmaps.id", ondelete="CASCADE"), nullable=False),
        sa.Column("week", sa.Integer(), nullable=False),
        sa.Column("step_order", sa.Integer(), nullable=False, server_default="1"),
        sa.Column("week_objective", sa.Text(), nullable=False, server_default=""),
        sa.Column("task", sa.String(length=300), nullable=False),
        sa.Column("description", sa.Text(), nullable=False, server_default=""),
        sa.Column("estimated_hours", sa.Float(), nullable=False, server_default="2.0"),
        sa.Column("learning_resources", JSON_TYPE, nullable=False),
        sa.Column("beginner_project", sa.Text(), nullable=False, server_default=""),
        sa.Column("expected_outcome", sa.Text(), nullable=False, server_default=""),
        sa.Column("reflection_question", sa.Text(), nullable=False, server_default=""),
        sa.Column("completed", sa.Boolean(), nullable=False, server_default=sa.false()),
        sa.Column("completed_at", sa.DateTime(timezone=True), nullable=True),
        sa.CheckConstraint("week >= 1 AND week <= 4", name="ck_roadmap_steps_week"),
        sa.CheckConstraint("estimated_hours > 0 AND estimated_hours <= 40", name="ck_roadmap_steps_hours"),
    )
    op.create_index("ix_roadmap_steps_roadmap_week", "roadmap_steps", ["roadmap_id", "week"])

    op.create_table(
        "conversations",
        sa.Column("id", sa.String(length=36), primary_key=True),
        sa.Column("user_id", sa.String(length=64), sa.ForeignKey("profiles.user_id", ondelete="CASCADE"), nullable=False),
        sa.Column("title", sa.String(length=160), nullable=False, server_default="Career Desk Consultation"),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
    )
    op.create_index("ix_conversations_user_id", "conversations", ["user_id"])

    op.create_table(
        "chat_messages",
        sa.Column("id", sa.String(length=36), primary_key=True),
        sa.Column("conversation_id", sa.String(length=36), sa.ForeignKey("conversations.id", ondelete="CASCADE"), nullable=False),
        sa.Column("role", sa.String(length=16), nullable=False),
        sa.Column("message", sa.Text(), nullable=False),
        sa.Column("citations", JSON_TYPE, nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
        sa.CheckConstraint("role IN ('user', 'assistant')", name="ck_chat_messages_role"),
    )
    op.create_index("ix_chat_messages_conversation_id", "chat_messages", ["conversation_id"])

    op.create_table(
        "career_recommendations",
        sa.Column("id", sa.String(length=36), primary_key=True),
        sa.Column("user_id", sa.String(length=64), sa.ForeignKey("profiles.user_id", ondelete="CASCADE"), nullable=False),
        sa.Column("career_id", sa.String(length=80), sa.ForeignKey("career_paths.id", ondelete="CASCADE"), nullable=False),
        sa.Column("match_score", sa.Float(), nullable=False),
        sa.Column("score_breakdown", JSON_TYPE, nullable=False),
        sa.Column("explanation", sa.Text(), nullable=False),
        sa.Column("matched_skills", JSON_TYPE, nullable=False),
        sa.Column("next_skills", JSON_TYPE, nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
        sa.UniqueConstraint("user_id", "career_id", name="uq_career_rec_user_career"),
        sa.CheckConstraint("match_score >= 0 AND match_score <= 100", name="ck_career_rec_score"),
    )
    op.create_index("ix_career_recommendations_user_id", "career_recommendations", ["user_id"])

    op.create_table(
        "saved_careers",
        sa.Column("id", sa.String(length=36), primary_key=True),
        sa.Column("user_id", sa.String(length=64), sa.ForeignKey("profiles.user_id", ondelete="CASCADE"), nullable=False),
        sa.Column("career_id", sa.String(length=80), sa.ForeignKey("career_paths.id", ondelete="CASCADE"), nullable=False),
        sa.Column("notes", sa.String(length=500), nullable=False, server_default=""),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
        sa.UniqueConstraint("user_id", "career_id", name="uq_saved_career_user_career"),
    )
    op.create_index("ix_saved_careers_user_id", "saved_careers", ["user_id"])

    op.create_table(
        "research_jobs",
        sa.Column("id", sa.String(length=36), primary_key=True),
        sa.Column("requested_by", sa.String(length=64), nullable=False),
        sa.Column("query", sa.String(length=200), nullable=False),
        sa.Column("career_id", sa.String(length=80), nullable=True),
        sa.Column("status", sa.String(length=24), nullable=False, server_default="queued"),
        sa.Column("result_summary", JSON_TYPE, nullable=False),
        sa.Column("error_message", sa.Text(), nullable=True),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("completed_at", sa.DateTime(timezone=True), nullable=True),
    )
    op.create_index("ix_research_jobs_status", "research_jobs", ["status"])


def downgrade() -> None:
    op.drop_table("research_jobs")
    op.drop_table("saved_careers")
    op.drop_table("career_recommendations")
    op.drop_table("chat_messages")
    op.drop_table("conversations")
    op.drop_table("roadmap_steps")
    op.drop_table("roadmaps")
    op.drop_table("career_sources")
    op.drop_table("skills")
    op.drop_table("career_paths")
    op.drop_table("profiles")
