"""Transparent Hybrid Personalized Career Recommendation Engine.

Stage 1: Deterministic rule-based scoring over the student's actual survey & skill confidence.
Stage 2: Optional AI explanation synthesis grounded strictly in actual student inputs,
         career catalog facts, and verified career sources.
"""

from datetime import datetime, timezone
from sqlalchemy.orm import Session
from app.db.models import CareerPath, CareerRecommendation, Profile, Skill
from app.schemas import ScoreBreakdown


def _norm_set(values: list[str] | None) -> set[str]:
    return {str(v).strip().lower() for v in (values or []) if str(v).strip()}


def _overlap(student_items: set[str], target_items: list[str] | None) -> list[str]:
    matched: list[str] = []
    for target in target_items or []:
        t_clean = str(target).strip()
        if not t_clean:
            continue
        t_lower = t_clean.lower()
        if any(s in t_lower or t_lower in s for s in student_items):
            matched.append(t_clean)
    return matched


def compute_rule_based_score(
    profile: Profile,
    skills: list[Skill],
    career: CareerPath,
) -> tuple[float, ScoreBreakdown, list[str], list[str], str]:
    s_interests = _norm_set(profile.interests)
    s_hobbies = _norm_set(profile.hobbies)
    s_subjects = _norm_set(profile.favorite_subjects)
    s_work_prefs = _norm_set(profile.work_preferences)

    skill_confidence_map = {
        sk.name.strip().lower(): max(1, min(5, int(sk.confidence)))
        for sk in skills
        if sk.name.strip()
    }
    s_skill_names = set(skill_confidence_map.keys())

    m_interests = _overlap(s_interests, career.interests)
    m_hobbies = _overlap(s_hobbies, career.relevant_hobbies)
    m_subjects = _overlap(s_subjects, career.relevant_subjects)
    m_work = _overlap(s_work_prefs, career.relevant_work_preferences)

    all_career_skills = list(
        dict.fromkeys([*(career.starter_skills or []), *(career.required_skills or [])])
    )
    m_skills = _overlap(s_skill_names, all_career_skills)
    next_skills = [sk for sk in all_career_skills if sk not in m_skills]

    # Transparent point allocation summing to max 100
    interests_pts = round(
        30.0 * (len(m_interests) / max(1, min(len(career.interests or []), max(1, len(s_interests))))),
        1,
    )
    interests_pts = min(30.0, interests_pts)

    hobbies_pts = round(min(12.0, len(m_hobbies) * 6.0), 1)
    subjects_pts = round(min(15.0, len(m_subjects) * 7.5), 1)

    skill_weight_sum = 0.0
    for matched_name in m_skills:
        matched_lower = matched_name.lower()
        conf = next(
            (c for k, c in skill_confidence_map.items() if k in matched_lower or matched_lower in k),
            2,
        )
        skill_weight_sum += 2.5 + (conf * 0.7)
    skills_pts = round(min(18.0, skill_weight_sum), 1)

    work_pts = round(min(15.0, len(m_work) * 7.5), 1)

    dream = (profile.dream_job or "").strip().lower()
    dream_match = bool(
        dream
        and dream != "still exploring"
        and (
            dream in career.title.lower()
            or career.title.lower() in dream
            or any(word in career.title.lower() for word in dream.split() if len(word) >= 4)
        )
    )
    dream_pts = 10.0 if dream_match else 0.0

    total = round(
        min(100.0, interests_pts + hobbies_pts + subjects_pts + skills_pts + work_pts + dream_pts),
        1,
    )

    breakdown = ScoreBreakdown(
        interests_points=interests_pts,
        hobbies_points=hobbies_pts,
        subjects_points=subjects_pts,
        skills_points=skills_pts,
        work_preferences_points=work_pts,
        dream_job_points=dream_pts,
        formula_note=(
            "Weighted alignment score (max 100): Interests (30) + Skills & confidence (18) + "
            "Subjects (15) + Work preferences (15) + Hobbies (12) + Dream direction (10). "
            "Reflects survey overlap only—not probability of employment."
        ),
    )

    reasons: list[str] = []
    if dream_match:
        reasons.append(f"Directly aligns with your stated dream career ('{profile.dream_job}').")
    if m_interests:
        reasons.append(f"Matches your selected interests in {', '.join(m_interests)}.")
    if m_subjects:
        reasons.append(f"Connects with your favourite subjects ({', '.join(m_subjects)}).")
    if m_skills:
        reasons.append(f"Builds directly on skills you already have ({', '.join(m_skills[:3])}).")
    if m_work:
        reasons.append(f"Fits your work style preferences ({', '.join(m_work)}).")
    if m_hobbies:
        reasons.append(f"Draws on hobbies you enjoy ({', '.join(m_hobbies)}).")

    if not reasons:
        reasons.append(
            f"Offers a beginner-friendly entry path starting with {career.starter_skills[0] if career.starter_skills else 'foundational exercises'} "
            f"paced around {profile.weekly_hours} hrs/week ({profile.learning_style})."
        )

    explanation = " ".join(reasons)
    return total, breakdown, m_skills, next_skills, explanation


def rank_and_persist_recommendations(
    db: Session,
    profile: Profile,
    skills: list[Skill],
    careers: list[CareerPath],
) -> list[tuple[CareerPath, float, ScoreBreakdown, str, list[str], list[str]]]:
    scored: list[tuple[CareerPath, float, ScoreBreakdown, str, list[str], list[str]]] = []
    for career in careers:
        score, breakdown, matched_skills, next_skills, explanation = compute_rule_based_score(
            profile, skills, career
        )
        scored.append((career, score, breakdown, explanation, matched_skills, next_skills))

    scored.sort(key=lambda row: row[1], reverse=True)

    now = datetime.now(timezone.utc)
    for career, score, breakdown, explanation, matched_skills, next_skills in scored:
        existing = (
            db.query(CareerRecommendation)
            .filter(
                CareerRecommendation.user_id == profile.user_id,
                CareerRecommendation.career_id == career.id,
            )
            .first()
        )
        if existing:
            existing.match_score = score
            existing.score_breakdown = breakdown.model_dump()
            existing.explanation = explanation
            existing.matched_skills = matched_skills
            existing.next_skills = next_skills
            existing.created_at = now
        else:
            db.add(
                CareerRecommendation(
                    user_id=profile.user_id,
                    career_id=career.id,
                    match_score=score,
                    score_breakdown=breakdown.model_dump(),
                    explanation=explanation,
                    matched_skills=matched_skills,
                    next_skills=next_skills,
                    created_at=now,
                )
            )
    db.commit()
    return scored
