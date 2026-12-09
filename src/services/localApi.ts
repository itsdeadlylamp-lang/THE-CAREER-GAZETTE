import type {
  CareerSurvey,
  CustomRoadmapTask,
  ProfileAccentColor,
  ProfileCustomizationInput,
  RoadmapRecord,
  SavedCareerRecord,
  UserProfile,
} from '../types/gazette';

const ACTIVE_LOCAL_UID_KEY = 'career_gazette_active_local_uid';
const WORKSPACE_CACHE_PREFIX = 'career_gazette_workspace_';

export interface LocalReaderSummary {
  uid: string;
  displayName: string;
  headlineTag: string;
  accentColor: ProfileAccentColor;
  surveyCompleted: boolean;
  updatedAt: string;
}

export interface LocalWorkspacePayload {
  profile: UserProfile;
  survey: CareerSurvey | null;
  roadmaps: RoadmapRecord[];
  savedCareers: SavedCareerRecord[];
}

function generateLocalReaderId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `local-${crypto.randomUUID().slice(0, 12)}`;
  }
  return `local-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function getOrCreateActiveLocalUid(): string {
  try {
    const existing = localStorage.getItem(ACTIVE_LOCAL_UID_KEY);
    if (existing && /^[a-zA-Z0-9_.\-@]{2,128}$/.test(existing)) {
      return existing;
    }
    const created = generateLocalReaderId();
    localStorage.setItem(ACTIVE_LOCAL_UID_KEY, created);
    return created;
  } catch {
    return 'local-default-reader';
  }
}

export function setActiveLocalUid(uid: string): void {
  try {
    localStorage.setItem(ACTIVE_LOCAL_UID_KEY, uid);
  } catch {
    // ignore storage failure
  }
}

export function readCachedWorkspace(uid: string): LocalWorkspacePayload | null {
  try {
    const raw = localStorage.getItem(`${WORKSPACE_CACHE_PREFIX}${uid}`);
    if (!raw) return null;
    return JSON.parse(raw) as LocalWorkspacePayload;
  } catch {
    return null;
  }
}

export function writeCachedWorkspace(uid: string, workspace: LocalWorkspacePayload): void {
  try {
    localStorage.setItem(`${WORKSPACE_CACHE_PREFIX}${uid}`, JSON.stringify(workspace));
  } catch {
    // ignore quota error
  }
}

export async function fetchLocalReaders(): Promise<LocalReaderSummary[]> {
  const resp = await fetch('/api/local/readers');
  if (!resp.ok) throw new Error('Unable to load local reader profiles.');
  const data = (await resp.json()) as { readers?: LocalReaderSummary[] };
  return data.readers ?? [];
}

export async function createLocalReader(displayName: string): Promise<UserProfile> {
  const resp = await fetch('/api/local/readers', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ displayName }),
  });
  const data = (await resp.json()) as { profile?: UserProfile; detail?: string };
  if (!resp.ok || !data.profile) {
    throw new Error(data.detail || 'Unable to create reader profile.');
  }
  setActiveLocalUid(data.profile.uid);
  return data.profile;
}

export async function fetchLocalWorkspace(params: {
  uid: string;
  displayName?: string;
  email?: string;
  authProvider?: 'local' | 'google';
}): Promise<LocalWorkspacePayload> {
  const qs = new URLSearchParams();
  if (params.displayName) qs.set('displayName', params.displayName);
  if (params.email) qs.set('email', params.email);
  if (params.authProvider) qs.set('authProvider', params.authProvider);

  const resp = await fetch(`/api/local/workspace/${encodeURIComponent(params.uid)}?${qs.toString()}`);
  if (!resp.ok) {
    const cached = readCachedWorkspace(params.uid);
    if (cached) return cached;
    throw new Error('Unable to load local workspace.');
  }
  const workspace = (await resp.json()) as LocalWorkspacePayload;
  writeCachedWorkspace(params.uid, workspace);
  return workspace;
}

export async function putLocalProfile(
  uid: string,
  input: ProfileCustomizationInput,
  authProvider: 'local' | 'google' = 'local',
  email = ''
): Promise<UserProfile> {
  const resp = await fetch('/api/local/profile', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      uid,
      authProvider,
      email,
      ...input,
    }),
  });
  const data = (await resp.json()) as { profile?: UserProfile; detail?: string };
  if (!resp.ok || !data.profile) {
    throw new Error(data.detail || 'Unable to save local profile customization.');
  }
  const cached = readCachedWorkspace(uid);
  if (cached) {
    writeCachedWorkspace(uid, { ...cached, profile: data.profile });
  }
  return data.profile;
}

export async function putLocalSurvey(
  uid: string,
  input: Omit<CareerSurvey, 'userId' | 'createdAt' | 'updatedAt'>,
  authProvider: 'local' | 'google' = 'local'
): Promise<CareerSurvey> {
  const resp = await fetch('/api/local/survey', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      uid,
      authProvider,
      ...input,
    }),
  });
  const data = (await resp.json()) as { survey?: CareerSurvey; detail?: string };
  if (!resp.ok || !data.survey) {
    throw new Error(data.detail || 'Unable to save survey to local database.');
  }
  const cached = readCachedWorkspace(uid);
  if (cached) {
    writeCachedWorkspace(uid, {
      ...cached,
      profile: { ...cached.profile, surveyCompleted: true },
      survey: data.survey,
    });
  }
  return data.survey;
}

export async function putLocalRoadmap(params: {
  uid: string;
  careerId: string;
  careerTitle: string;
  weeklyHours: number;
  completedTaskIds?: string[];
  customTasks?: CustomRoadmapTask[];
  removedTaskIds?: string[];
  authProvider?: 'local' | 'google';
}): Promise<RoadmapRecord> {
  const resp = await fetch('/api/local/roadmaps', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  });
  const data = (await resp.json()) as { roadmap?: RoadmapRecord; detail?: string };
  if (!resp.ok || !data.roadmap) {
    throw new Error(data.detail || 'Unable to save roadmap to local database.');
  }
  const cached = readCachedWorkspace(params.uid);
  if (cached) {
    const exists = cached.roadmaps.some((r) => r.careerId === params.careerId);
    const roadmaps = exists
      ? cached.roadmaps.map((r) => (r.careerId === params.careerId ? data.roadmap! : r))
      : [data.roadmap, ...cached.roadmaps];
    writeCachedWorkspace(params.uid, { ...cached, roadmaps });
  }
  return data.roadmap;
}

export async function patchLocalRoadmapTasks(
  uid: string,
  careerId: string,
  completedTaskIds: string[]
): Promise<RoadmapRecord> {
  const resp = await fetch(`/api/local/roadmaps/${encodeURIComponent(careerId)}/tasks`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ uid, completedTaskIds }),
  });
  const data = (await resp.json()) as { roadmap?: RoadmapRecord; detail?: string };
  if (!resp.ok || !data.roadmap) {
    throw new Error(data.detail || 'Unable to save roadmap tasks to local database.');
  }
  const cached = readCachedWorkspace(uid);
  if (cached) {
    const roadmaps = cached.roadmaps.map((r) => (r.careerId === careerId ? data.roadmap! : r));
    writeCachedWorkspace(uid, { ...cached, roadmaps });
  }
  return data.roadmap;
}

export async function patchLocalRoadmapCustomization(params: {
  uid: string;
  careerId: string;
  weeklyHours?: number;
  customTasks: CustomRoadmapTask[];
  removedTaskIds: string[];
  completedTaskIds: string[];
}): Promise<RoadmapRecord> {
  const resp = await fetch(`/api/local/roadmaps/${encodeURIComponent(params.careerId)}/customize`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      uid: params.uid,
      weeklyHours: params.weeklyHours,
      customTasks: params.customTasks,
      removedTaskIds: params.removedTaskIds,
      completedTaskIds: params.completedTaskIds,
    }),
  });
  const data = (await resp.json()) as { roadmap?: RoadmapRecord; detail?: string };
  if (!resp.ok || !data.roadmap) {
    throw new Error(data.detail || 'Unable to save roadmap customization to local database.');
  }
  const cached = readCachedWorkspace(params.uid);
  if (cached) {
    const exists = cached.roadmaps.some((r) => r.careerId === params.careerId);
    const roadmaps = exists
      ? cached.roadmaps.map((r) => (r.careerId === params.careerId ? data.roadmap! : r))
      : [data.roadmap, ...cached.roadmaps];
    writeCachedWorkspace(params.uid, { ...cached, roadmaps });
  }
  return data.roadmap;
}

export async function postLocalSavedCareer(
  uid: string,
  careerId: string,
  notes = ''
): Promise<boolean> {
  const resp = await fetch(`/api/local/saved-careers/${encodeURIComponent(careerId)}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ uid, notes }),
  });
  const data = (await resp.json()) as { saved?: boolean; detail?: string };
  if (!resp.ok || typeof data.saved !== 'boolean') {
    throw new Error(data.detail || 'Unable to update saved career in local database.');
  }
  const cached = readCachedWorkspace(uid);
  if (cached) {
    const savedCareers = data.saved
      ? [...cached.savedCareers.filter((s) => s.careerId !== careerId), { userId: uid, careerId, notes }]
      : cached.savedCareers.filter((s) => s.careerId !== careerId);
    writeCachedWorkspace(uid, { ...cached, savedCareers });
  }
  return data.saved;
}
