import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.resolve(__dirname, '..', 'data');
const DB_PATH = path.join(DATA_DIR, 'career_gazette.db');

export interface LocalUserProfileRow {
  uid: string;
  displayName: string;
  email: string;
  authProvider: 'local' | 'google';
  surveyCompleted: boolean;
  headlineTag: string;
  schoolOrFocus: string;
  bio: string;
  accentColor: 'vermilion' | 'charcoal' | 'forest' | 'cobalt' | 'plum' | 'ochre';
  paperTone: 'ivory' | 'archival' | 'sepia' | 'sage' | 'slate';
  avatarIcon: 'initials' | 'compass' | 'quill' | 'code' | 'microscope' | 'palette' | 'rocket' | 'book';
  frameStyle: 'classic' | 'stamp' | 'archival' | 'ribbon';
  backdropStyle: 'airplanes-notes' | 'airplanes-only' | 'notes-only' | 'minimal';
  cohortLabel: string;
  personalMotto: string;
  createdAt: string;
  updatedAt: string;
}

export interface LocalSurveyRecord {
  userId: string;
  interests: string[];
  hobbies: string[];
  subjects: string[];
  skills: string[];
  experienceLevel: string;
  dreamCareer: string;
  workPreferences: string[];
  weeklyHours: number;
  learningStyle: string;
  createdAt: string;
  updatedAt: string;
}

export interface CustomRoadmapTaskRow {
  id: string;
  weekNumber: number;
  title: string;
  description: string;
  estimatedMinutes: number;
}

export interface LocalRoadmapRecord {
  userId: string;
  careerId: string;
  careerTitle: string;
  weeklyHours: number;
  completedTaskIds: string[];
  customTasks: CustomRoadmapTaskRow[];
  removedTaskIds: string[];
  createdAt: string;
  updatedAt: string;
}

export interface LocalSavedCareerRecord {
  userId: string;
  careerId: string;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export interface LocalWorkspace {
  profile: LocalUserProfileRow;
  survey: LocalSurveyRecord | null;
  roadmaps: LocalRoadmapRecord[];
  savedCareers: LocalSavedCareerRecord[];
}

export interface CachedCitationRow {
  title: string;
  url: string;
  sourceName: string;
  retrievedAt: string;
  dataOrigin: 'live' | 'cached' | 'curated';
}

export interface PersistedResearchJob {
  id: string;
  query: string;
  careerId: string | null;
  status: 'queued' | 'running' | 'completed' | 'failed';
  resultSummary: Record<string, unknown>;
  errorMessage: string | null;
  createdAt: string;
  completedAt: string | null;
}

const VALID_ACCENTS = new Set(['vermilion', 'charcoal', 'forest', 'cobalt', 'plum', 'ochre']);
const VALID_TONES = new Set(['ivory', 'archival', 'sepia', 'sage', 'slate']);
const VALID_AVATARS = new Set(['initials', 'compass', 'quill', 'code', 'microscope', 'palette', 'rocket', 'book']);
const VALID_FRAMES = new Set(['classic', 'stamp', 'archival', 'ribbon']);
const VALID_BACKDROPS = new Set(['airplanes-notes', 'airplanes-only', 'notes-only', 'minimal']);
const UID_REGEX = /^[a-zA-Z0-9_.\-@]{2,128}$/;
const SLUG_REGEX = /^[a-zA-Z0-9_\-]{1,80}$/;

export function isValidUid(uid: string): boolean {
  return UID_REGEX.test(uid);
}

export function isValidCareerSlug(id: string): boolean {
  return SLUG_REGEX.test(id);
}

function sanitizeText(val: unknown, maxLen: number): string {
  return typeof val === 'string' ? val.trim().slice(0, maxLen) : '';
}

function sanitizeStringArray(val: unknown, maxItems: number, maxLen = 120): string[] {
  if (!Array.isArray(val)) return [];
  const clean = new Set<string>();
  for (const entry of val) {
    if (typeof entry === 'string') {
      const trimmed = entry.trim().slice(0, maxLen);
      if (trimmed) clean.add(trimmed);
    }
    if (clean.size >= maxItems) break;
  }
  return Array.from(clean);
}

function safeParseJsonArray(raw: unknown): string[] {
  if (typeof raw !== 'string') return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function sanitizeCustomTasks(val: unknown): CustomRoadmapTaskRow[] {
  if (!Array.isArray(val)) return [];
  const seen = new Set<string>();
  const out: CustomRoadmapTaskRow[] = [];
  for (const item of val) {
    if (!item || typeof item !== 'object') continue;
    const raw = item as Record<string, unknown>;
    const id = typeof raw.id === 'string' ? raw.id.trim().slice(0, 128) : '';
    if (!id || !/^[a-zA-Z0-9_\-]+$/.test(id) || seen.has(id)) continue;
    const weekNum = Math.round(Number(raw.weekNumber));
    if (weekNum < 1 || weekNum > 4) continue;
    const title = sanitizeText(raw.title, 140);
    if (!title) continue;
    const description = sanitizeText(raw.description, 320);
    const estimatedMinutes = Math.max(5, Math.min(600, Math.round(Number(raw.estimatedMinutes) || 60)));
    seen.add(id);
    out.push({ id, weekNumber: weekNum, title, description, estimatedMinutes });
    if (out.length >= 40) break;
  }
  return out;
}

function safeParseCustomTasks(raw: unknown): CustomRoadmapTaskRow[] {
  if (typeof raw !== 'string') return [];
  try {
    return sanitizeCustomTasks(JSON.parse(raw));
  } catch {
    return [];
  }
}

let dbInstance: DatabaseSync | null = null;

export function getLocalDb(): DatabaseSync {
  if (dbInstance) return dbInstance;

  fs.mkdirSync(DATA_DIR, { recursive: true });
  const db = new DatabaseSync(DB_PATH);

  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS users (
      uid TEXT PRIMARY KEY,
      display_name TEXT NOT NULL,
      email TEXT NOT NULL DEFAULT '',
      auth_provider TEXT NOT NULL DEFAULT 'local',
      survey_completed INTEGER NOT NULL DEFAULT 0,
      headline_tag TEXT NOT NULL DEFAULT 'Curious Explorer',
      school_or_focus TEXT NOT NULL DEFAULT '',
      bio TEXT NOT NULL DEFAULT '',
      accent_color TEXT NOT NULL DEFAULT 'vermilion',
      paper_tone TEXT NOT NULL DEFAULT 'ivory',
      avatar_icon TEXT NOT NULL DEFAULT 'initials',
      frame_style TEXT NOT NULL DEFAULT 'classic',
      backdrop_style TEXT NOT NULL DEFAULT 'airplanes-notes',
      cohort_label TEXT NOT NULL DEFAULT '',
      personal_motto TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS surveys (
      user_id TEXT PRIMARY KEY REFERENCES users(uid) ON DELETE CASCADE,
      interests_json TEXT NOT NULL,
      hobbies_json TEXT NOT NULL,
      subjects_json TEXT NOT NULL,
      skills_json TEXT NOT NULL,
      experience_level TEXT NOT NULL,
      dream_career TEXT NOT NULL DEFAULT '',
      work_preferences_json TEXT NOT NULL,
      weekly_hours INTEGER NOT NULL DEFAULT 6,
      learning_style TEXT NOT NULL DEFAULT 'Hands-on Projects',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS roadmaps (
      user_id TEXT NOT NULL REFERENCES users(uid) ON DELETE CASCADE,
      career_id TEXT NOT NULL,
      career_title TEXT NOT NULL,
      weekly_hours INTEGER NOT NULL DEFAULT 6,
      completed_task_ids_json TEXT NOT NULL DEFAULT '[]',
      custom_tasks_json TEXT NOT NULL DEFAULT '[]',
      removed_task_ids_json TEXT NOT NULL DEFAULT '[]',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      PRIMARY KEY (user_id, career_id)
    );

    CREATE TABLE IF NOT EXISTS saved_careers (
      user_id TEXT NOT NULL REFERENCES users(uid) ON DELETE CASCADE,
      career_id TEXT NOT NULL,
      notes TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      PRIMARY KEY (user_id, career_id)
    );

    CREATE TABLE IF NOT EXISTS career_sources_cache (
      career_id TEXT NOT NULL,
      url TEXT NOT NULL,
      title TEXT NOT NULL,
      source_name TEXT NOT NULL,
      retrieved_at TEXT NOT NULL,
      data_origin TEXT NOT NULL DEFAULT 'live',
      PRIMARY KEY (career_id, url)
    );

    CREATE TABLE IF NOT EXISTS research_jobs (
      id TEXT PRIMARY KEY,
      query TEXT NOT NULL,
      career_id TEXT,
      status TEXT NOT NULL,
      result_summary_json TEXT NOT NULL,
      error_message TEXT,
      created_at TEXT NOT NULL,
      completed_at TEXT
    );
  `);

  const roadmapCols = db
    .prepare('PRAGMA table_info(roadmaps)')
    .all() as { name?: string }[];
  const colNames = new Set(roadmapCols.map((c) => c.name));
  if (!colNames.has('custom_tasks_json')) {
    db.exec("ALTER TABLE roadmaps ADD COLUMN custom_tasks_json TEXT NOT NULL DEFAULT '[]';");
  }
  if (!colNames.has('removed_task_ids_json')) {
    db.exec("ALTER TABLE roadmaps ADD COLUMN removed_task_ids_json TEXT NOT NULL DEFAULT '[]';");
  }

  const userCols = db
    .prepare('PRAGMA table_info(users)')
    .all() as { name?: string }[];
  const userColNames = new Set(userCols.map((c) => c.name));
  if (!userColNames.has('avatar_icon')) {
    db.exec("ALTER TABLE users ADD COLUMN avatar_icon TEXT NOT NULL DEFAULT 'initials';");
  }
  if (!userColNames.has('frame_style')) {
    db.exec("ALTER TABLE users ADD COLUMN frame_style TEXT NOT NULL DEFAULT 'classic';");
  }
  if (!userColNames.has('backdrop_style')) {
    db.exec("ALTER TABLE users ADD COLUMN backdrop_style TEXT NOT NULL DEFAULT 'airplanes-notes';");
  }
  if (!userColNames.has('cohort_label')) {
    db.exec("ALTER TABLE users ADD COLUMN cohort_label TEXT NOT NULL DEFAULT '';");
  }
  if (!userColNames.has('personal_motto')) {
    db.exec("ALTER TABLE users ADD COLUMN personal_motto TEXT NOT NULL DEFAULT '';");
  }

  dbInstance = db;
  return db;
}

function mapUserRow(row: Record<string, unknown>): LocalUserProfileRow {
  const accent = String(row.accent_color || 'vermilion');
  const tone = String(row.paper_tone || 'ivory');
  const avatar = String(row.avatar_icon || 'initials');
  const frame = String(row.frame_style || 'classic');
  const backdrop = String(row.backdrop_style || 'airplanes-notes');
  return {
    uid: String(row.uid),
    displayName: String(row.display_name || 'Student Reader'),
    email: String(row.email || ''),
    authProvider: row.auth_provider === 'google' ? 'google' : 'local',
    surveyCompleted: Number(row.survey_completed) === 1,
    headlineTag: String(row.headline_tag || 'Curious Explorer'),
    schoolOrFocus: String(row.school_or_focus || ''),
    bio: String(row.bio || ''),
    accentColor: (VALID_ACCENTS.has(accent) ? accent : 'vermilion') as LocalUserProfileRow['accentColor'],
    paperTone: (VALID_TONES.has(tone) ? tone : 'ivory') as LocalUserProfileRow['paperTone'],
    avatarIcon: (VALID_AVATARS.has(avatar) ? avatar : 'initials') as LocalUserProfileRow['avatarIcon'],
    frameStyle: (VALID_FRAMES.has(frame) ? frame : 'classic') as LocalUserProfileRow['frameStyle'],
    backdropStyle: (VALID_BACKDROPS.has(backdrop) ? backdrop : 'airplanes-notes') as LocalUserProfileRow['backdropStyle'],
    cohortLabel: String(row.cohort_label || ''),
    personalMotto: String(row.personal_motto || ''),
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
  };
}

export function ensureLocalUser(params: {
  uid: string;
  displayName?: string;
  email?: string;
  authProvider?: 'local' | 'google';
}): LocalUserProfileRow {
  const db = getLocalDb();
  const existing = db
    .prepare('SELECT * FROM users WHERE uid = ?')
    .get(params.uid) as Record<string, unknown> | undefined;

  if (existing) {
    return mapUserRow(existing);
  }

  const now = new Date().toISOString();
  const displayName = sanitizeText(params.displayName, 120) || 'Student Reader';
  const email = sanitizeText(params.email, 200);
  const authProvider = params.authProvider === 'google' ? 'google' : 'local';

  db.prepare(
    `INSERT INTO users (
      uid, display_name, email, auth_provider, survey_completed,
      headline_tag, school_or_focus, bio, accent_color, paper_tone,
      created_at, updated_at
    ) VALUES (?, ?, ?, ?, 0, 'Curious Explorer', '', '', 'vermilion', 'ivory', ?, ?)`
  ).run(params.uid, displayName, email, authProvider, now, now);

  const inserted = db
    .prepare('SELECT * FROM users WHERE uid = ?')
    .get(params.uid) as Record<string, unknown>;
  return mapUserRow(inserted);
}

export function listLocalReaders(): {
  uid: string;
  displayName: string;
  headlineTag: string;
  accentColor: LocalUserProfileRow['accentColor'];
  surveyCompleted: boolean;
  updatedAt: string;
}[] {
  const db = getLocalDb();
  const rows = db
    .prepare(
      `SELECT uid, display_name, headline_tag, accent_color, survey_completed, updated_at
       FROM users
       WHERE auth_provider = 'local'
       ORDER BY updated_at DESC
       LIMIT 25`
    )
    .all() as Record<string, unknown>[];

  return rows.map((row) => {
    const accent = String(row.accent_color || 'vermilion');
    return {
      uid: String(row.uid),
      displayName: String(row.display_name || 'Student Reader'),
      headlineTag: String(row.headline_tag || 'Curious Explorer'),
      accentColor: (VALID_ACCENTS.has(accent) ? accent : 'vermilion') as LocalUserProfileRow['accentColor'],
      surveyCompleted: Number(row.survey_completed) === 1,
      updatedAt: String(row.updated_at),
    };
  });
}

export function getLocalWorkspace(params: {
  uid: string;
  displayName?: string;
  email?: string;
  authProvider?: 'local' | 'google';
}): LocalWorkspace {
  const db = getLocalDb();
  const profile = ensureLocalUser(params);

  const surveyRow = db
    .prepare('SELECT * FROM surveys WHERE user_id = ?')
    .get(params.uid) as Record<string, unknown> | undefined;

  const survey: LocalSurveyRecord | null = surveyRow
    ? {
        userId: String(surveyRow.user_id),
        interests: safeParseJsonArray(surveyRow.interests_json),
        hobbies: safeParseJsonArray(surveyRow.hobbies_json),
        subjects: safeParseJsonArray(surveyRow.subjects_json),
        skills: safeParseJsonArray(surveyRow.skills_json),
        experienceLevel: String(surveyRow.experience_level || 'Just Starting'),
        dreamCareer: String(surveyRow.dream_career || ''),
        workPreferences: safeParseJsonArray(surveyRow.work_preferences_json),
        weeklyHours: Number(surveyRow.weekly_hours) || 6,
        learningStyle: String(surveyRow.learning_style || 'Hands-on Projects'),
        createdAt: String(surveyRow.created_at),
        updatedAt: String(surveyRow.updated_at),
      }
    : null;

  const roadmapRows = db
    .prepare('SELECT * FROM roadmaps WHERE user_id = ? ORDER BY updated_at DESC')
    .all(params.uid) as Record<string, unknown>[];

  const roadmaps: LocalRoadmapRecord[] = roadmapRows.map((row) => ({
    userId: String(row.user_id),
    careerId: String(row.career_id),
    careerTitle: String(row.career_title),
    weeklyHours: Number(row.weekly_hours) || 6,
    completedTaskIds: safeParseJsonArray(row.completed_task_ids_json),
    customTasks: safeParseCustomTasks(row.custom_tasks_json),
    removedTaskIds: safeParseJsonArray(row.removed_task_ids_json),
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
  }));

  const savedRows = db
    .prepare('SELECT * FROM saved_careers WHERE user_id = ? ORDER BY updated_at DESC')
    .all(params.uid) as Record<string, unknown>[];

  const savedCareers: LocalSavedCareerRecord[] = savedRows.map((row) => ({
    userId: String(row.user_id),
    careerId: String(row.career_id),
    notes: String(row.notes || ''),
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
  }));

  return { profile, survey, roadmaps, savedCareers };
}

export function updateLocalProfile(params: {
  uid: string;
  displayName: string;
  headlineTag?: string;
  schoolOrFocus?: string;
  bio?: string;
  accentColor?: string;
  paperTone?: string;
  avatarIcon?: string;
  frameStyle?: string;
  backdropStyle?: string;
  cohortLabel?: string;
  personalMotto?: string;
  email?: string;
  authProvider?: 'local' | 'google';
}): LocalUserProfileRow {
  const db = getLocalDb();
  ensureLocalUser({
    uid: params.uid,
    displayName: params.displayName,
    email: params.email,
    authProvider: params.authProvider,
  });

  const displayName = sanitizeText(params.displayName, 120);
  if (!displayName) {
    throw new Error('Display name cannot be empty.');
  }
  const headlineTag = sanitizeText(params.headlineTag, 80) || 'Curious Explorer';
  const schoolOrFocus = sanitizeText(params.schoolOrFocus, 100);
  const bio = sanitizeText(params.bio, 320);
  const accentColor = VALID_ACCENTS.has(params.accentColor || '') ? params.accentColor! : 'vermilion';
  const paperTone = VALID_TONES.has(params.paperTone || '') ? params.paperTone! : 'ivory';
  const avatarIcon = VALID_AVATARS.has(params.avatarIcon || '') ? params.avatarIcon! : 'initials';
  const frameStyle = VALID_FRAMES.has(params.frameStyle || '') ? params.frameStyle! : 'classic';
  const backdropStyle = VALID_BACKDROPS.has(params.backdropStyle || '')
    ? params.backdropStyle!
    : 'airplanes-notes';
  const cohortLabel = sanitizeText(params.cohortLabel, 40);
  const personalMotto = sanitizeText(params.personalMotto, 140);
  const now = new Date().toISOString();

  db.prepare(
    `UPDATE users
     SET display_name = ?, headline_tag = ?, school_or_focus = ?, bio = ?,
         accent_color = ?, paper_tone = ?, avatar_icon = ?, frame_style = ?,
         backdrop_style = ?, cohort_label = ?, personal_motto = ?, updated_at = ?
     WHERE uid = ?`
  ).run(
    displayName,
    headlineTag,
    schoolOrFocus,
    bio,
    accentColor,
    paperTone,
    avatarIcon,
    frameStyle,
    backdropStyle,
    cohortLabel,
    personalMotto,
    now,
    params.uid
  );

  const updated = db
    .prepare('SELECT * FROM users WHERE uid = ?')
    .get(params.uid) as Record<string, unknown>;
  return mapUserRow(updated);
}

export function saveLocalSurvey(params: {
  uid: string;
  authProvider?: 'local' | 'google';
  interests: string[];
  hobbies: string[];
  subjects: string[];
  skills: string[];
  experienceLevel: string;
  dreamCareer: string;
  workPreferences: string[];
  weeklyHours: number;
  learningStyle: string;
}): LocalSurveyRecord {
  const db = getLocalDb();
  ensureLocalUser({ uid: params.uid, authProvider: params.authProvider });
  const now = new Date().toISOString();

  const existing = db
    .prepare('SELECT created_at FROM surveys WHERE user_id = ?')
    .get(params.uid) as { created_at?: string } | undefined;

  const createdAt = existing?.created_at || now;
  const interests = sanitizeStringArray(params.interests, 15);
  const hobbies = sanitizeStringArray(params.hobbies, 15);
  const subjects = sanitizeStringArray(params.subjects, 15);
  const skills = sanitizeStringArray(params.skills, 20);
  const workPreferences = sanitizeStringArray(params.workPreferences, 10);
  const experienceLevel = sanitizeText(params.experienceLevel, 40) || 'Just Starting';
  const dreamCareer = sanitizeText(params.dreamCareer, 120);
  const weeklyHours = Math.max(1, Math.min(60, Math.round(Number(params.weeklyHours) || 6)));
  const learningStyle = sanitizeText(params.learningStyle, 80) || 'Hands-on Projects';

  db.prepare(
    `INSERT INTO surveys (
      user_id, interests_json, hobbies_json, subjects_json, skills_json,
      experience_level, dream_career, work_preferences_json, weekly_hours,
      learning_style, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(user_id) DO UPDATE SET
      interests_json = excluded.interests_json,
      hobbies_json = excluded.hobbies_json,
      subjects_json = excluded.subjects_json,
      skills_json = excluded.skills_json,
      experience_level = excluded.experience_level,
      dream_career = excluded.dream_career,
      work_preferences_json = excluded.work_preferences_json,
      weekly_hours = excluded.weekly_hours,
      learning_style = excluded.learning_style,
      updated_at = excluded.updated_at`
  ).run(
    params.uid,
    JSON.stringify(interests),
    JSON.stringify(hobbies),
    JSON.stringify(subjects),
    JSON.stringify(skills),
    experienceLevel,
    dreamCareer,
    JSON.stringify(workPreferences),
    weeklyHours,
    learningStyle,
    createdAt,
    now
  );

  db.prepare('UPDATE users SET survey_completed = 1, updated_at = ? WHERE uid = ?').run(now, params.uid);

  return {
    userId: params.uid,
    interests,
    hobbies,
    subjects,
    skills,
    experienceLevel,
    dreamCareer,
    workPreferences,
    weeklyHours,
    learningStyle,
    createdAt,
    updatedAt: now,
  };
}

export function saveLocalRoadmap(params: {
  uid: string;
  careerId: string;
  careerTitle: string;
  weeklyHours: number;
  completedTaskIds?: string[];
  customTasks?: CustomRoadmapTaskRow[];
  removedTaskIds?: string[];
  authProvider?: 'local' | 'google';
}): LocalRoadmapRecord {
  const db = getLocalDb();
  ensureLocalUser({ uid: params.uid, authProvider: params.authProvider });
  const now = new Date().toISOString();

  const existing = db
    .prepare('SELECT * FROM roadmaps WHERE user_id = ? AND career_id = ?')
    .get(params.uid, params.careerId) as Record<string, unknown> | undefined;

  const existingTasks = existing ? safeParseJsonArray(existing.completed_task_ids_json) : [];
  const mergedTasks =
    params.completedTaskIds && params.completedTaskIds.length > 0
      ? sanitizeStringArray([...existingTasks, ...params.completedTaskIds], 50, 120)
      : existingTasks;

  const existingCustomTasks = existing ? safeParseCustomTasks(existing.custom_tasks_json) : [];
  const nextCustomTasks =
    params.customTasks !== undefined
      ? sanitizeCustomTasks(params.customTasks)
      : existingCustomTasks;

  const existingRemoved = existing ? safeParseJsonArray(existing.removed_task_ids_json) : [];
  const nextRemoved =
    params.removedTaskIds !== undefined
      ? sanitizeStringArray(params.removedTaskIds, 50, 120)
      : existingRemoved;

  const createdAt = existing?.created_at ? String(existing.created_at) : now;
  const careerTitle = sanitizeText(params.careerTitle, 120) || params.careerId;
  const weeklyHours = Math.max(1, Math.min(60, Math.round(Number(params.weeklyHours) || 6)));

  db.prepare(
    `INSERT INTO roadmaps (
      user_id, career_id, career_title, weekly_hours, completed_task_ids_json,
      custom_tasks_json, removed_task_ids_json, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(user_id, career_id) DO UPDATE SET
      career_title = excluded.career_title,
      weekly_hours = excluded.weekly_hours,
      completed_task_ids_json = excluded.completed_task_ids_json,
      custom_tasks_json = excluded.custom_tasks_json,
      removed_task_ids_json = excluded.removed_task_ids_json,
      updated_at = excluded.updated_at`
  ).run(
    params.uid,
    params.careerId,
    careerTitle,
    weeklyHours,
    JSON.stringify(mergedTasks),
    JSON.stringify(nextCustomTasks),
    JSON.stringify(nextRemoved),
    createdAt,
    now
  );

  db.prepare('UPDATE users SET updated_at = ? WHERE uid = ?').run(now, params.uid);

  return {
    userId: params.uid,
    careerId: params.careerId,
    careerTitle,
    weeklyHours,
    completedTaskIds: mergedTasks,
    customTasks: nextCustomTasks,
    removedTaskIds: nextRemoved,
    createdAt,
    updatedAt: now,
  };
}

export function updateLocalRoadmapTasks(params: {
  uid: string;
  careerId: string;
  completedTaskIds: string[];
}): LocalRoadmapRecord {
  const db = getLocalDb();
  const existing = db
    .prepare('SELECT * FROM roadmaps WHERE user_id = ? AND career_id = ?')
    .get(params.uid, params.careerId) as Record<string, unknown> | undefined;

  const cleanTasks = sanitizeStringArray(params.completedTaskIds, 50, 120);
  const now = new Date().toISOString();

  if (!existing) {
    return saveLocalRoadmap({
      uid: params.uid,
      careerId: params.careerId,
      careerTitle: params.careerId,
      weeklyHours: 6,
      completedTaskIds: cleanTasks,
    });
  }

  db.prepare(
    'UPDATE roadmaps SET completed_task_ids_json = ?, updated_at = ? WHERE user_id = ? AND career_id = ?'
  ).run(JSON.stringify(cleanTasks), now, params.uid, params.careerId);

  db.prepare('UPDATE users SET updated_at = ? WHERE uid = ?').run(now, params.uid);

  return {
    userId: params.uid,
    careerId: params.careerId,
    careerTitle: String(existing.career_title),
    weeklyHours: Number(existing.weekly_hours) || 6,
    completedTaskIds: cleanTasks,
    customTasks: safeParseCustomTasks(existing.custom_tasks_json),
    removedTaskIds: safeParseJsonArray(existing.removed_task_ids_json),
    createdAt: String(existing.created_at),
    updatedAt: now,
  };
}

export function updateLocalRoadmapCustomization(params: {
  uid: string;
  careerId: string;
  weeklyHours?: number;
  customTasks: CustomRoadmapTaskRow[];
  removedTaskIds: string[];
  completedTaskIds: string[];
}): LocalRoadmapRecord {
  const db = getLocalDb();
  const existing = db
    .prepare('SELECT * FROM roadmaps WHERE user_id = ? AND career_id = ?')
    .get(params.uid, params.careerId) as Record<string, unknown> | undefined;

  const cleanCustomTasks = sanitizeCustomTasks(params.customTasks);
  const cleanRemoved = sanitizeStringArray(params.removedTaskIds, 50, 120);
  const cleanCompleted = sanitizeStringArray(params.completedTaskIds, 50, 120);
  const now = new Date().toISOString();

  if (!existing) {
    return saveLocalRoadmap({
      uid: params.uid,
      careerId: params.careerId,
      careerTitle: params.careerId,
      weeklyHours: params.weeklyHours ?? 6,
      completedTaskIds: cleanCompleted,
      customTasks: cleanCustomTasks,
      removedTaskIds: cleanRemoved,
    });
  }

  const nextWeeklyHours =
    params.weeklyHours !== undefined
      ? Math.max(1, Math.min(60, Math.round(Number(params.weeklyHours) || 6)))
      : Number(existing.weekly_hours) || 6;

  db.prepare(
    `UPDATE roadmaps
     SET weekly_hours = ?, custom_tasks_json = ?, removed_task_ids_json = ?,
         completed_task_ids_json = ?, updated_at = ?
     WHERE user_id = ? AND career_id = ?`
  ).run(
    nextWeeklyHours,
    JSON.stringify(cleanCustomTasks),
    JSON.stringify(cleanRemoved),
    JSON.stringify(cleanCompleted),
    now,
    params.uid,
    params.careerId
  );

  db.prepare('UPDATE users SET updated_at = ? WHERE uid = ?').run(now, params.uid);

  return {
    userId: params.uid,
    careerId: params.careerId,
    careerTitle: String(existing.career_title),
    weeklyHours: nextWeeklyHours,
    completedTaskIds: cleanCompleted,
    customTasks: cleanCustomTasks,
    removedTaskIds: cleanRemoved,
    createdAt: String(existing.created_at),
    updatedAt: now,
  };
}

export function toggleLocalSavedCareer(params: {
  uid: string;
  careerId: string;
  notes?: string;
}): { saved: boolean } {
  const db = getLocalDb();
  ensureLocalUser({ uid: params.uid });
  const existing = db
    .prepare('SELECT career_id FROM saved_careers WHERE user_id = ? AND career_id = ?')
    .get(params.uid, params.careerId);

  const now = new Date().toISOString();
  if (existing) {
    db.prepare('DELETE FROM saved_careers WHERE user_id = ? AND career_id = ?').run(params.uid, params.careerId);
    db.prepare('UPDATE users SET updated_at = ? WHERE uid = ?').run(now, params.uid);
    return { saved: false };
  }

  const notes = sanitizeText(params.notes, 500);
  db.prepare(
    `INSERT INTO saved_careers (user_id, career_id, notes, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?)`
  ).run(params.uid, params.careerId, notes, now, now);
  db.prepare('UPDATE users SET updated_at = ? WHERE uid = ?').run(now, params.uid);
  return { saved: true };
}

export function upsertCachedCareerSources(careerId: string, items: CachedCitationRow[]): void {
  if (!items.length) return;
  const db = getLocalDb();
  const stmt = db.prepare(
    `INSERT INTO career_sources_cache (career_id, url, title, source_name, retrieved_at, data_origin)
     VALUES (?, ?, ?, ?, ?, ?)
     ON CONFLICT(career_id, url) DO UPDATE SET
       title = excluded.title,
       source_name = excluded.source_name,
       retrieved_at = excluded.retrieved_at,
       data_origin = excluded.data_origin`
  );
  for (const item of items) {
    stmt.run(careerId, item.url, item.title, item.sourceName, item.retrievedAt, item.dataOrigin);
  }
}

export function getCachedCareerSources(careerId: string): CachedCitationRow[] {
  const db = getLocalDb();
  const rows = db
    .prepare(
      `SELECT title, url, source_name, retrieved_at, data_origin
       FROM career_sources_cache
       WHERE career_id = ?
       ORDER BY retrieved_at DESC`
    )
    .all(careerId) as Record<string, unknown>[];

  return rows.map((r) => ({
    title: String(r.title),
    url: String(r.url),
    sourceName: String(r.source_name),
    retrievedAt: String(r.retrieved_at),
    dataOrigin: (r.data_origin === 'live' || r.data_origin === 'cached' ? r.data_origin : 'curated') as CachedCitationRow['dataOrigin'],
  }));
}

export function upsertResearchJob(job: PersistedResearchJob): void {
  const db = getLocalDb();
  db.prepare(
    `INSERT INTO research_jobs (id, query, career_id, status, result_summary_json, error_message, created_at, completed_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(id) DO UPDATE SET
       status = excluded.status,
       result_summary_json = excluded.result_summary_json,
       error_message = excluded.error_message,
       completed_at = excluded.completed_at`
  ).run(
    job.id,
    job.query,
    job.careerId,
    job.status,
    JSON.stringify(job.resultSummary ?? {}),
    job.errorMessage,
    job.createdAt,
    job.completedAt
  );
}

export function getResearchJob(id: string): PersistedResearchJob | null {
  const db = getLocalDb();
  const row = db
    .prepare('SELECT * FROM research_jobs WHERE id = ?')
    .get(id) as Record<string, unknown> | undefined;
  if (!row) return null;

  let summary: Record<string, unknown> = {};
  try {
    summary = JSON.parse(String(row.result_summary_json || '{}')) as Record<string, unknown>;
  } catch {
    summary = {};
  }

  return {
    id: String(row.id),
    query: String(row.query),
    careerId: row.career_id ? String(row.career_id) : null,
    status: String(row.status) as PersistedResearchJob['status'],
    resultSummary: summary,
    errorMessage: row.error_message ? String(row.error_message) : null,
    createdAt: String(row.created_at),
    completedAt: row.completed_at ? String(row.completed_at) : null,
  };
}
