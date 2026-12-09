import type { AssistantCitation, CareerSourceRecord, ResearchJobStatus } from '../types/gazette';

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, '') || '';
const AUTH_PROVIDER = ((import.meta.env.VITE_AUTH_PROVIDER as string | undefined) || 'firebase').toLowerCase();

export const isFastApiSupabaseMode = (): boolean =>
  AUTH_PROVIDER === 'supabase' || Boolean(API_BASE_URL);

// Hold Bearer JWT in memory (never localStorage/sessionStorage)
let inMemoryAccessToken: string | null = null;
let currentBackendUser: { uid: string; email: string; displayName: string } | null = null;
const authListeners = new Set<(user: { uid: string; email: string; displayName: string } | null) => void>();

export function subscribeBackendAuth(
  cb: (user: { uid: string; email: string; displayName: string } | null) => void
): () => void {
  authListeners.add(cb);
  cb(currentBackendUser);
  return () => {
    authListeners.delete(cb);
  };
}

export function setBackendAccessToken(
  token: string | null,
  user?: { uid: string; email: string; displayName: string } | null
): void {
  inMemoryAccessToken = token;
  if (user !== undefined) {
    currentBackendUser = user;
    authListeners.forEach((cb) => cb(currentBackendUser));
  }
}

export function getBackendAccessToken(): string | null {
  return inMemoryAccessToken;
}

export function isSafeHttpUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export async function apiRequest<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_BASE_URL}${path}`;
  const headers = new Headers(options.headers);
  if (!headers.has('Content-Type') && options.body) {
    headers.set('Content-Type', 'application/json');
  }
  if (inMemoryAccessToken && !headers.has('Authorization')) {
    headers.set('Authorization', `Bearer ${inMemoryAccessToken}`);
  }

  const response = await fetch(url, {
    ...options,
    headers,
  });

  const isJson = response.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await response.json() : null;

  if (!response.ok) {
    const detail =
      (data && typeof data === 'object' && ('detail' in data ? data.detail : data.error)) ||
      `Request failed (${response.status})`;
    throw new Error(String(detail));
  }

  return data as T;
}

export interface BackendAuthSession {
  user_id: string;
  email: string;
  name: string;
  access_token?: string | null;
  refresh_token?: string | null;
  email_confirmation_required?: boolean;
  survey_completed?: boolean;
}

export async function backendRegister(name: string, email: string, password: string): Promise<BackendAuthSession> {
  const res = await apiRequest<BackendAuthSession>('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify({ name, email, password }),
  });
  if (res.access_token) {
    setBackendAccessToken(res.access_token, {
      uid: res.user_id,
      email: res.email,
      displayName: res.name,
    });
  }
  return res;
}

export async function backendLogin(email: string, password: string): Promise<BackendAuthSession> {
  const res = await apiRequest<BackendAuthSession>('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
  if (res.access_token) {
    setBackendAccessToken(res.access_token, {
      uid: res.user_id,
      email: res.email,
      displayName: res.name,
    });
  }
  return res;
}

export async function backendLogout(): Promise<void> {
  try {
    if (inMemoryAccessToken) {
      await apiRequest('/api/auth/logout', { method: 'POST' });
    }
  } finally {
    setBackendAccessToken(null, null);
  }
}

export async function backendGetProfile() {
  return apiRequest<{
    user_id: string;
    email: string;
    name: string;
    interests: string[];
    hobbies: string[];
    dream_job: string;
    favorite_subjects: string[];
    work_preferences: string[];
    weekly_hours: number;
    learning_style: string;
    experience_level: string;
    survey_completed: boolean;
    headline_tag: string;
    school_or_focus: string;
    bio: string;
    accent_color: 'vermilion' | 'charcoal' | 'forest' | 'cobalt' | 'plum' | 'ochre';
    paper_tone: 'ivory' | 'archival' | 'sepia' | 'sage' | 'slate';
    avatar_icon?: 'initials' | 'compass' | 'quill' | 'code' | 'microscope' | 'palette' | 'rocket' | 'book';
    frame_style?: 'classic' | 'stamp' | 'archival' | 'ribbon';
    backdrop_style?: 'airplanes-notes' | 'airplanes-only' | 'notes-only' | 'minimal';
    cohort_label?: string;
    personal_motto?: string;
    skills: { id: string; name: string; confidence: number }[];
  }>('/api/profile');
}

export async function backendSaveProfileSurvey(payload: {
  name: string;
  interests: string[];
  hobbies: string[];
  dream_job: string;
  favorite_subjects: string[];
  work_preferences: string[];
  weekly_hours: number;
  learning_style: string;
  experience_level: string;
  skills: { name: string; confidence: number }[];
  survey_completed?: boolean;
  headline_tag?: string;
  school_or_focus?: string;
  bio?: string;
  accent_color?: 'vermilion' | 'charcoal' | 'forest' | 'cobalt' | 'plum' | 'ochre';
  paper_tone?: 'ivory' | 'archival' | 'sepia' | 'sage' | 'slate';
  avatar_icon?: 'initials' | 'compass' | 'quill' | 'code' | 'microscope' | 'palette' | 'rocket' | 'book';
  frame_style?: 'classic' | 'stamp' | 'archival' | 'ribbon';
  backdrop_style?: 'airplanes-notes' | 'airplanes-only' | 'notes-only' | 'minimal';
  cohort_label?: string;
  personal_motto?: string;
}) {
  return apiRequest('/api/profile', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function fetchCareerSources(careerId: string): Promise<CareerSourceRecord[]> {
  const raw = await apiRequest<
    {
      id?: string;
      career_id?: string;
      careerId?: string;
      source_name?: string;
      sourceName?: string;
      source_url?: string;
      sourceUrl?: string;
      retrieved_at?: string;
      retrievedAt?: string;
      publication_date?: string | null;
      publicationDate?: string | null;
      verified_status?: string;
      verifiedStatus?: string;
      data_origin?: 'live' | 'cached' | 'curated';
      dataOrigin?: 'live' | 'cached' | 'curated';
      notes?: string;
    }[]
  >(`/api/careers/${encodeURIComponent(careerId)}/sources`);

  return raw
    .map((item) => ({
      id: item.id,
      careerId: item.careerId || item.career_id,
      sourceName: item.sourceName || item.source_name || 'Verified Source',
      sourceUrl: item.sourceUrl || item.source_url || '',
      retrievedAt: item.retrievedAt || item.retrieved_at || new Date().toISOString(),
      publicationDate: item.publicationDate ?? item.publication_date ?? null,
      verifiedStatus: item.verifiedStatus || item.verified_status || 'verified',
      dataOrigin: item.dataOrigin || item.data_origin || 'curated',
      notes: item.notes,
    }))
    .filter((s) => isSafeHttpUrl(s.sourceUrl));
}

export async function triggerCareerResearch(params: {
  query: string;
  careerId?: string;
  includeWebSearch?: boolean;
}): Promise<ResearchJobStatus> {
  const raw = await apiRequest<{
    id: string;
    query: string;
    career_id?: string | null;
    careerId?: string | null;
    status: 'queued' | 'running' | 'completed' | 'failed';
    result_summary?: ResearchJobStatus['resultSummary'];
    resultSummary?: ResearchJobStatus['resultSummary'];
    error_message?: string | null;
    errorMessage?: string | null;
    created_at?: string;
    createdAt?: string;
    completed_at?: string | null;
    completedAt?: string | null;
  }>('/api/research/career', {
    method: 'POST',
    body: JSON.stringify({
      query: params.query,
      career_id: params.careerId,
      include_web_search: Boolean(params.includeWebSearch),
    }),
  });

  return {
    id: raw.id,
    query: raw.query,
    careerId: raw.careerId ?? raw.career_id ?? null,
    status: raw.status,
    resultSummary: raw.resultSummary || raw.result_summary || {},
    errorMessage: raw.errorMessage ?? raw.error_message ?? null,
    createdAt: raw.createdAt || raw.created_at || new Date().toISOString(),
    completedAt: raw.completedAt ?? raw.completed_at ?? null,
  };
}

export async function fetchResearchJobStatus(jobId: string): Promise<ResearchJobStatus> {
  const raw = await apiRequest<{
    id: string;
    query: string;
    career_id?: string | null;
    careerId?: string | null;
    status: 'queued' | 'running' | 'completed' | 'failed';
    result_summary?: ResearchJobStatus['resultSummary'];
    resultSummary?: ResearchJobStatus['resultSummary'];
    error_message?: string | null;
    errorMessage?: string | null;
    created_at?: string;
    createdAt?: string;
    completed_at?: string | null;
    completedAt?: string | null;
  }>(`/api/research/status/${encodeURIComponent(jobId)}`);

  return {
    id: raw.id,
    query: raw.query,
    careerId: raw.careerId ?? raw.career_id ?? null,
    status: raw.status,
    resultSummary: raw.resultSummary || raw.result_summary || {},
    errorMessage: raw.errorMessage ?? raw.error_message ?? null,
    createdAt: raw.createdAt || raw.created_at || new Date().toISOString(),
    completedAt: raw.completedAt ?? raw.completed_at ?? null,
  };
}

export async function requestAICareerComparison(params: {
  careerIds: string[];
  studentContext?: Record<string, unknown>;
}): Promise<{
  comparisonNotes: string;
  sharedSkills: string[];
  citations: AssistantCitation[];
  aiUsed: boolean;
}> {
  const raw = await apiRequest<{
    comparison_notes?: string;
    comparisonNotes?: string;
    shared_skills?: string[];
    sharedSkills?: string[];
    citations?: AssistantCitation[];
    ai_used?: boolean;
    aiUsed?: boolean;
  }>('/api/ai/compare-careers', {
    method: 'POST',
    body: JSON.stringify({
      career_ids: params.careerIds,
      studentContext: params.studentContext,
    }),
  });

  return {
    comparisonNotes: raw.comparisonNotes || raw.comparison_notes || '',
    sharedSkills: raw.sharedSkills || raw.shared_skills || [],
    citations: (raw.citations || []).filter((c) => isSafeHttpUrl(c.url)),
    aiUsed: Boolean(raw.aiUsed ?? raw.ai_used),
  };
}

export interface BackendRoadmapStep {
  id: string;
  roadmap_id: string;
  week: number;
  step_order: number;
  week_objective: string;
  task: string;
  description: string;
  estimated_hours: number;
  completed: boolean;
}

export interface BackendRoadmap {
  id: string;
  user_id: string;
  career_id: string;
  career_title: string;
  duration_weeks: number;
  weekly_hours: number;
  learning_style: string;
  ai_generated: boolean;
  steps: BackendRoadmapStep[];
}

export async function backendGetDashboard() {
  return apiRequest<{
    profile: Awaited<ReturnType<typeof backendGetProfile>>;
    roadmaps: BackendRoadmap[];
    saved_career_ids: string[];
  }>('/api/dashboard');
}

export async function backendGenerateRoadmap(careerId: string): Promise<BackendRoadmap> {
  return apiRequest<BackendRoadmap>('/api/roadmaps/generate', {
    method: 'POST',
    body: JSON.stringify({ career_id: careerId, preserve_completed: true }),
  });
}

export async function backendPatchRoadmapStep(stepId: string, completed: boolean) {
  return apiRequest<BackendRoadmapStep>(`/api/roadmaps/steps/${encodeURIComponent(stepId)}`, {
    method: 'PATCH',
    body: JSON.stringify({ completed }),
  });
}

export async function backendToggleSavedCareer(careerId: string): Promise<{ career_id: string; saved: boolean }> {
  return apiRequest<{ career_id: string; saved: boolean }>(
    `/api/profile/saved-careers/${encodeURIComponent(careerId)}`,
    { method: 'POST' }
  );
}

