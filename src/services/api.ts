import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  type User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError } from './firebase';
import {
  apiRequest,
  backendGenerateRoadmap,
  backendGetDashboard,
  backendGetProfile,
  backendLogin,
  backendLogout,
  backendPatchRoadmapStep,
  backendRegister,
  backendSaveProfileSurvey,
  backendToggleSavedCareer,
  isFastApiSupabaseMode,
  isSafeHttpUrl,
} from './backendApi';
import {
  OperationType,
  type AssistantCitation,
  type CareerSurvey,
  type CustomRoadmapTask,
  type ProfileCustomizationInput,
  type RoadmapRecord,
  type SavedCareerRecord,
  type UserProfile,
} from '../types/gazette';

function sanitizeString(value: string, maxLen: number): string {
  return value.trim().slice(0, maxLen);
}

function sanitizeArray(values: string[], maxItems: number, maxItemLen = 120): string[] {
  return Array.from(new Set(values.map((v) => v.trim().slice(0, maxItemLen)).filter(Boolean))).slice(
    0,
    maxItems
  );
}

function sanitizeCustomTasks(tasks: CustomRoadmapTask[]): CustomRoadmapTask[] {
  const seen = new Set<string>();
  const out: CustomRoadmapTask[] = [];
  for (const t of tasks) {
    const id = sanitizeString(t.id || '', 120);
    if (!id || !/^[a-zA-Z0-9_\-]+$/.test(id) || seen.has(id)) continue;
    const weekNumber = Math.round(Number(t.weekNumber));
    if (weekNumber < 1 || weekNumber > 4) continue;
    const title = sanitizeString(t.title || '', 140);
    if (!title) continue;
    const description = sanitizeString(t.description || '', 320);
    const estimatedMinutes = Math.max(5, Math.min(600, Math.round(Number(t.estimatedMinutes) || 60)));
    seen.add(id);
    out.push({ id, weekNumber, title, description, estimatedMinutes });
    if (out.length >= 40) break;
  }
  return out;
}

export async function signInWithEmail(email: string, password: string): Promise<User> {
  if (isFastApiSupabaseMode()) {
    const session = await backendLogin(email, password);
    return {
      uid: session.user_id,
      email: session.email,
      displayName: session.name,
    } as unknown as User;
  }
  const credential = await signInWithEmailAndPassword(auth, email.trim(), password);
  return credential.user;
}

export async function registerWithEmail(
  name: string,
  email: string,
  password: string
): Promise<User> {
  const cleanName = sanitizeString(name, 120);
  if (isFastApiSupabaseMode()) {
    const session = await backendRegister(cleanName, email, password);
    return {
      uid: session.user_id,
      email: session.email,
      displayName: session.name,
    } as unknown as User;
  }
  const credential = await createUserWithEmailAndPassword(auth, email.trim(), password);
  if (cleanName) {
    await updateProfile(credential.user, { displayName: cleanName });
  }
  try {
    await sendEmailVerification(credential.user);
  } catch {
    // Verification email delivery is non-blocking for onboarding
  }
  await ensureUserProfile(credential.user, cleanName);
  return credential.user;
}

export async function signInWithGoogle(): Promise<User> {
  if (isFastApiSupabaseMode()) {
    throw new Error('Use email and password sign-in when connected to the Supabase/FastAPI backend.');
  }
  const provider = new GoogleAuthProvider();
  const credential = await signInWithPopup(auth, provider);
  await ensureUserProfile(credential.user);
  return credential.user;
}

export async function logoutUser(): Promise<void> {
  if (isFastApiSupabaseMode()) {
    await backendLogout();
    return;
  }
  await signOut(auth);
}

export async function resetPasswordWithEmail(email: string): Promise<void> {
  if (isFastApiSupabaseMode()) {
    throw new Error('Password reset is managed by your Supabase project email settings.');
  }
  await sendPasswordResetEmail(auth, email.trim());
}

const pendingProfileEnsure = new Map<string, Promise<UserProfile>>();

export async function ensureUserProfile(
  user: User,
  overrideDisplayName?: string
): Promise<UserProfile> {
  if (isFastApiSupabaseMode()) {
    const prof = await backendGetProfile();
    return {
      uid: prof.user_id,
      displayName: prof.name,
      email: prof.email,
      surveyCompleted: prof.survey_completed,
      headlineTag: prof.headline_tag,
      schoolOrFocus: prof.school_or_focus,
      bio: prof.bio,
      accentColor: prof.accent_color,
      paperTone: prof.paper_tone,
      avatarIcon: prof.avatar_icon ?? 'initials',
      frameStyle: prof.frame_style ?? 'classic',
      backdropStyle: prof.backdrop_style ?? 'airplanes-notes',
      cohortLabel: prof.cohort_label ?? '',
      personalMotto: prof.personal_motto ?? '',
    };
  }

  const existingInFlight = pendingProfileEnsure.get(user.uid);
  if (existingInFlight) {
    return existingInFlight;
  }

  const path = `users/${user.uid}`;
  const task = (async (): Promise<UserProfile> => {
    try {
      const userRef = doc(db, 'users', user.uid);
      const displayName =
        sanitizeString(overrideDisplayName || '', 120) ||
        sanitizeString(user.displayName || '', 120) ||
        sanitizeString(user.email?.split('@')[0] || '', 120) ||
        'Student Reader';
      const emailCandidate = sanitizeString(user.email || '', 200);
      const email = emailCandidate.length >= 3 ? emailCandidate : 'reader@careergazette.edu';

      return await runTransaction(db, async (tx) => {
        const snap = await tx.get(userRef);
        if (snap.exists()) {
          return snap.data() as UserProfile;
        }

        const newProfile: UserProfile = {
          uid: user.uid,
          displayName,
          email,
          surveyCompleted: false,
          headlineTag: 'Curious Explorer',
          schoolOrFocus: '',
          bio: '',
          accentColor: 'vermilion',
          paperTone: 'ivory',
          avatarIcon: 'initials',
          frameStyle: 'classic',
          backdropStyle: 'airplanes-notes',
          cohortLabel: '',
          personalMotto: '',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };

        tx.set(userRef, newProfile);
        return newProfile;
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    } finally {
      pendingProfileEnsure.delete(user.uid);
    }
  })();

  pendingProfileEnsure.set(user.uid, task);
  return task;
}

export async function getUserProfile(uid: string): Promise<UserProfile | null> {
  if (isFastApiSupabaseMode()) {
    const prof = await backendGetProfile();
    return {
      uid: prof.user_id,
      displayName: prof.name,
      email: prof.email,
      surveyCompleted: prof.survey_completed,
      headlineTag: prof.headline_tag,
      schoolOrFocus: prof.school_or_focus,
      bio: prof.bio,
      accentColor: prof.accent_color,
      paperTone: prof.paper_tone,
      avatarIcon: prof.avatar_icon ?? 'initials',
      frameStyle: prof.frame_style ?? 'classic',
      backdropStyle: prof.backdrop_style ?? 'airplanes-notes',
      cohortLabel: prof.cohort_label ?? '',
      personalMotto: prof.personal_motto ?? '',
    };
  }

  const path = `users/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'users', uid));
    return snap.exists() ? (snap.data() as UserProfile) : null;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function updateUserCustomization(
  uid: string,
  input: ProfileCustomizationInput
): Promise<ProfileCustomizationInput> {
  const cleanName = sanitizeString(input.displayName, 120);
  if (!cleanName) {
    throw new Error('Display name cannot be empty.');
  }

  const allowedAccents = ['vermilion', 'charcoal', 'forest', 'cobalt', 'plum', 'ochre'] as const;
  const allowedTones = ['ivory', 'archival', 'sepia', 'sage', 'slate'] as const;
  const allowedEmblems = [
    'initials',
    'compass',
    'quill',
    'code',
    'microscope',
    'palette',
    'rocket',
    'book',
  ] as const;
  const allowedFrames = ['classic', 'stamp', 'archival', 'ribbon'] as const;
  const allowedBackdrops = ['airplanes-notes', 'airplanes-only', 'notes-only', 'minimal'] as const;

  const accentColor = allowedAccents.includes(input.accentColor)
    ? input.accentColor
    : 'vermilion';
  const paperTone = allowedTones.includes(input.paperTone) ? input.paperTone : 'ivory';
  const avatarIcon = allowedEmblems.includes(input.avatarIcon) ? input.avatarIcon : 'initials';
  const frameStyle = allowedFrames.includes(input.frameStyle) ? input.frameStyle : 'classic';
  const backdropStyle = allowedBackdrops.includes(input.backdropStyle)
    ? input.backdropStyle
    : 'airplanes-notes';

  const cleanPayload: ProfileCustomizationInput = {
    displayName: cleanName,
    headlineTag: sanitizeString(input.headlineTag || '', 80),
    schoolOrFocus: sanitizeString(input.schoolOrFocus || '', 100),
    bio: sanitizeString(input.bio || '', 320),
    accentColor,
    paperTone,
    avatarIcon,
    frameStyle,
    backdropStyle,
    cohortLabel: sanitizeString(input.cohortLabel || '', 40),
    personalMotto: sanitizeString(input.personalMotto || '', 140),
  };

  if (isFastApiSupabaseMode()) {
    const existing = await backendGetProfile();
    await apiRequest('/api/profile', {
      method: 'PUT',
      body: JSON.stringify({
        name: cleanPayload.displayName,
        interests: existing.interests,
        hobbies: existing.hobbies,
        dream_job: existing.dream_job,
        favorite_subjects: existing.favorite_subjects,
        work_preferences: existing.work_preferences,
        weekly_hours: existing.weekly_hours,
        learning_style: existing.learning_style,
        experience_level: existing.experience_level,
        skills: existing.skills.map((s) => ({ name: s.name, confidence: s.confidence })),
        survey_completed: existing.survey_completed,
        headline_tag: cleanPayload.headlineTag,
        school_or_focus: cleanPayload.schoolOrFocus,
        bio: cleanPayload.bio,
        accent_color: cleanPayload.accentColor,
        paper_tone: cleanPayload.paperTone,
        avatar_icon: cleanPayload.avatarIcon,
        frame_style: cleanPayload.frameStyle,
        backdrop_style: cleanPayload.backdropStyle,
        cohort_label: cleanPayload.cohortLabel,
        personal_motto: cleanPayload.personalMotto,
      }),
    });
    return cleanPayload;
  }

  const path = `users/${uid}`;
  try {
    await updateDoc(doc(db, 'users', uid), {
      ...cleanPayload,
      updatedAt: serverTimestamp(),
    });
    if (auth.currentUser && auth.currentUser.uid === uid) {
      await updateProfile(auth.currentUser, { displayName: cleanName });
    }
    return cleanPayload;
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function getCareerSurvey(uid: string): Promise<CareerSurvey | null> {
  if (isFastApiSupabaseMode()) {
    const prof = await backendGetProfile();
    if (!prof.survey_completed && prof.interests.length === 0) return null;
    return {
      userId: prof.user_id,
      interests: prof.interests,
      hobbies: prof.hobbies,
      subjects: prof.favorite_subjects,
      skills: prof.skills.map((s) => s.name),
      experienceLevel: prof.experience_level,
      dreamCareer: prof.dream_job,
      workPreferences: prof.work_preferences,
      weeklyHours: prof.weekly_hours,
      learningStyle: prof.learning_style,
    };
  }

  const path = `users/${uid}/survey/profile`;
  try {
    const snap = await getDoc(doc(db, 'users', uid, 'survey', 'profile'));
    return snap.exists() ? (snap.data() as CareerSurvey) : null;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function saveCareerSurvey(
  uid: string,
  input: Omit<CareerSurvey, 'userId' | 'createdAt' | 'updatedAt'>
): Promise<CareerSurvey> {
  if (isFastApiSupabaseMode()) {
    const existing = await backendGetProfile();
    await backendSaveProfileSurvey({
      name: existing.name,
      interests: sanitizeArray(input.interests, 15),
      hobbies: sanitizeArray(input.hobbies, 15),
      dream_job: sanitizeString(input.dreamCareer || '', 120),
      favorite_subjects: sanitizeArray(input.subjects, 15),
      work_preferences: sanitizeArray(input.workPreferences, 10),
      weekly_hours: Math.max(1, Math.min(60, Math.round(Number(input.weeklyHours) || 6))),
      learning_style: sanitizeString(input.learningStyle || 'Hands-on Projects', 80),
      experience_level: sanitizeString(input.experienceLevel || 'Just Starting', 40),
      skills: sanitizeArray(input.skills, 20).map((name) => ({ name, confidence: 3 })),
      survey_completed: true,
      headline_tag: existing.headline_tag,
      school_or_focus: existing.school_or_focus,
      bio: existing.bio,
      accent_color: existing.accent_color,
      paper_tone: existing.paper_tone,
    });
    return {
      userId: uid,
      ...input,
    };
  }

  const surveyPath = `users/${uid}/survey/profile`;
  try {
    if (auth.currentUser) {
      await ensureUserProfile(auth.currentUser);
    }
    const surveyRef = doc(db, 'users', uid, 'survey', 'profile');
    const existingSnap = await getDoc(surveyRef);

    const payload: CareerSurvey = {
      userId: uid,
      interests: sanitizeArray(input.interests, 15),
      hobbies: sanitizeArray(input.hobbies, 15),
      subjects: sanitizeArray(input.subjects, 15),
      skills: sanitizeArray(input.skills, 20),
      experienceLevel: sanitizeString(input.experienceLevel || '', 40) || 'Just Starting',
      dreamCareer: sanitizeString(input.dreamCareer || '', 120),
      workPreferences: sanitizeArray(input.workPreferences, 10),
      weeklyHours: Math.max(1, Math.min(60, Math.round(Number(input.weeklyHours) || 6))),
      learningStyle: sanitizeString(input.learningStyle || '', 80) || 'Hands-on Projects',
      createdAt: existingSnap.exists() ? existingSnap.data().createdAt : serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    await setDoc(surveyRef, payload);

    await updateDoc(doc(db, 'users', uid), {
      surveyCompleted: true,
      updatedAt: serverTimestamp(),
    });

    return payload;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, surveyPath);
  }
}

export async function getRoadmaps(uid: string): Promise<RoadmapRecord[]> {
  if (isFastApiSupabaseMode()) {
    const dash = await backendGetDashboard();
    return dash.roadmaps.map((rm) => ({
      userId: rm.user_id,
      careerId: rm.career_id,
      careerTitle: rm.career_title,
      weeklyHours: rm.weekly_hours,
      completedTaskIds: rm.steps.filter((s) => s.completed).map((s) => s.id),
      backendRoadmapId: rm.id,
    }));
  }

  const path = `users/${uid}/roadmaps`;
  try {
    const q = query(collection(db, 'users', uid, 'roadmaps'), where('userId', '==', uid), limit(20));
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as RoadmapRecord);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveRoadmap(
  uid: string,
  careerId: string,
  careerTitle: string,
  weeklyHours: number,
  completedTaskIds: string[] = []
): Promise<RoadmapRecord> {
  if (isFastApiSupabaseMode()) {
    const rm = await backendGenerateRoadmap(careerId);
    return {
      userId: rm.user_id,
      careerId: rm.career_id,
      careerTitle: rm.career_title,
      weeklyHours: rm.weekly_hours,
      completedTaskIds: rm.steps.filter((s) => s.completed).map((s) => s.id),
      backendRoadmapId: rm.id,
    };
  }

  const path = `users/${uid}/roadmaps/${careerId}`;
  try {
    if (auth.currentUser) {
      await ensureUserProfile(auth.currentUser);
    }
    const roadmapRef = doc(db, 'users', uid, 'roadmaps', careerId);
    const existingSnap = await getDoc(roadmapRef);
    if (existingSnap.exists()) {
      const data = existingSnap.data() as RoadmapRecord;
      return {
        ...data,
        customTasks: data.customTasks ?? [],
        removedTaskIds: data.removedTaskIds ?? [],
      };
    }

    const sanitizedHours = Math.max(1, Math.min(60, Math.round(Number(weeklyHours) || 6)));
    const sanitizedTasks = sanitizeArray(completedTaskIds, 50, 120);

    const record: RoadmapRecord = {
      userId: uid,
      careerId: sanitizeString(careerId, 80),
      careerTitle: sanitizeString(careerTitle, 120),
      weeklyHours: sanitizedHours,
      completedTaskIds: sanitizedTasks,
      customTasks: [],
      removedTaskIds: [],
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    await setDoc(roadmapRef, record);
    return record;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function updateRoadmapTasks(
  uid: string,
  careerId: string,
  completedTaskIds: string[],
  toggledStep?: { stepId: string; completed: boolean }
): Promise<void> {
  if (isFastApiSupabaseMode() && toggledStep) {
    await backendPatchRoadmapStep(toggledStep.stepId, toggledStep.completed);
    return;
  }

  const path = `users/${uid}/roadmaps/${careerId}`;
  try {
    await updateDoc(doc(db, 'users', uid, 'roadmaps', careerId), {
      completedTaskIds: sanitizeArray(completedTaskIds, 50, 120),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function updateRoadmapCustomization(
  uid: string,
  careerId: string,
  payload: {
    weeklyHours?: number;
    customTasks: CustomRoadmapTask[];
    removedTaskIds: string[];
    completedTaskIds: string[];
  }
): Promise<{
  weeklyHours?: number;
  customTasks: CustomRoadmapTask[];
  removedTaskIds: string[];
  completedTaskIds: string[];
}> {
  const cleanCustomTasks = sanitizeCustomTasks(payload.customTasks);
  const cleanRemoved = sanitizeArray(payload.removedTaskIds, 50, 120);
  const cleanCompleted = sanitizeArray(payload.completedTaskIds, 50, 120);
  const cleanHours =
    payload.weeklyHours !== undefined
      ? Math.max(1, Math.min(60, Math.round(Number(payload.weeklyHours) || 6)))
      : undefined;

  if (isFastApiSupabaseMode()) {
    return {
      weeklyHours: cleanHours,
      customTasks: cleanCustomTasks,
      removedTaskIds: cleanRemoved,
      completedTaskIds: cleanCompleted,
    };
  }

  const path = `users/${uid}/roadmaps/${careerId}`;
  try {
    await updateDoc(doc(db, 'users', uid, 'roadmaps', careerId), {
      ...(cleanHours !== undefined ? { weeklyHours: cleanHours } : {}),
      customTasks: cleanCustomTasks,
      removedTaskIds: cleanRemoved,
      completedTaskIds: cleanCompleted,
      updatedAt: serverTimestamp(),
    });
    return {
      weeklyHours: cleanHours,
      customTasks: cleanCustomTasks,
      removedTaskIds: cleanRemoved,
      completedTaskIds: cleanCompleted,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function getSavedCareers(uid: string): Promise<SavedCareerRecord[]> {
  if (isFastApiSupabaseMode()) {
    const dash = await backendGetDashboard();
    return dash.saved_career_ids.map((careerId) => ({
      userId: uid,
      careerId,
      notes: '',
    }));
  }

  const path = `users/${uid}/savedCareers`;
  try {
    const q = query(
      collection(db, 'users', uid, 'savedCareers'),
      where('userId', '==', uid),
      limit(30)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as SavedCareerRecord);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function toggleSavedCareer(
  uid: string,
  careerId: string,
  currentlySaved: boolean,
  notes = ''
): Promise<boolean> {
  if (isFastApiSupabaseMode()) {
    const res = await backendToggleSavedCareer(careerId);
    return res.saved;
  }

  const path = `users/${uid}/savedCareers/${careerId}`;
  try {
    const ref = doc(db, 'users', uid, 'savedCareers', careerId);
    if (currentlySaved) {
      await deleteDoc(ref);
      return false;
    }
    if (auth.currentUser) {
      await ensureUserProfile(auth.currentUser);
    }
    const payload: SavedCareerRecord = {
      userId: uid,
      careerId: sanitizeString(careerId, 80),
      notes: sanitizeString(notes, 500),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    await setDoc(ref, payload);
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export interface AskAssistantResult {
  reply: string;
  citations: AssistantCitation[];
  usedWebSearch: boolean;
  conversationId?: string;
}

export async function askCareerAssistant(params: {
  message: string;
  history: { role: 'user' | 'assistant'; text: string }[];
  useWebSearch?: boolean;
  conversationId?: string;
  studentContext: {
    displayName?: string;
    interests?: string[];
    hobbies?: string[];
    subjects?: string[];
    skills?: string[];
    experienceLevel?: string;
    dreamCareer?: string;
    workPreferences?: string[];
    weeklyHours?: number;
    learningStyle?: string;
    recommendedCareers?: { title: string; reasons: string[] }[];
    activeRoadmap?: { careerTitle: string; completedCount: number; totalTasks: number } | null;
  };
}): Promise<AskAssistantResult> {
  if (isFastApiSupabaseMode()) {
    const res = await apiRequest<{
      conversation_id: string;
      reply: string;
      citations?: AssistantCitation[];
      used_web_search?: boolean;
    }>('/api/ai/chat', {
      method: 'POST',
      body: JSON.stringify({
        message: params.message,
        conversation_id: params.conversationId,
        use_web_search: Boolean(params.useWebSearch),
      }),
    });
    return {
      reply: res.reply,
      citations: (res.citations ?? []).filter((c) => isSafeHttpUrl(c.url)),
      usedWebSearch: Boolean(res.used_web_search),
      conversationId: res.conversation_id,
    };
  }

  const response = await fetch('/api/assistant', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  });

  const isJson = response.headers.get('content-type')?.includes('application/json');
  const data = isJson
    ? ((await response.json()) as {
        reply?: string;
        error?: string;
        detail?: string;
        citations?: AssistantCitation[];
        usedWebSearch?: boolean;
      })
    : null;

  if (!response.ok || !data?.reply) {
    let message =
      data?.error ||
      data?.detail ||
      `Editorial Career Assistant returned status ${response.status}. Please try again.`;
    if (typeof message === 'string' && message.trim().startsWith('{')) {
      try {
        const parsed = JSON.parse(message) as { error?: { message?: string }; message?: string };
        message = parsed.error?.message || parsed.message || message;
      } catch {
        // leave message as-is
      }
    }
    throw new Error(message);
  }
  return {
    reply: data.reply,
    citations: (data.citations ?? []).filter((c) => isSafeHttpUrl(c.url)),
    usedWebSearch: Boolean(data.usedWebSearch),
  };
}
