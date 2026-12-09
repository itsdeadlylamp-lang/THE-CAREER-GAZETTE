import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { auth } from '../services/firebase';
import {
  isFastApiSupabaseMode,
  subscribeBackendAuth,
} from '../services/backendApi';
import {
  ensureUserProfile,
  getCareerSurvey,
  getRoadmaps,
  getSavedCareers,
  logoutUser,
  saveCareerSurvey,
  saveRoadmap,
  toggleSavedCareer,
  updateRoadmapCustomization,
  updateRoadmapTasks,
  updateUserCustomization,
} from '../services/api';
import {
  createLocalReader,
  fetchLocalReaders,
  fetchLocalWorkspace,
  getOrCreateActiveLocalUid,
  patchLocalRoadmapCustomization,
  patchLocalRoadmapTasks,
  postLocalSavedCareer,
  putLocalProfile,
  putLocalRoadmap,
  putLocalSurvey,
  readCachedWorkspace,
  setActiveLocalUid,
  type LocalReaderSummary,
} from '../services/localApi';
import type {
  CareerSurvey,
  CustomRoadmapTask,
  ProfileCustomizationInput,
  RoadmapRecord,
  SavedCareerRecord,
  UserProfile,
} from '../types/gazette';

interface AuthContextValue {
  authReady: boolean;
  user: User | null;
  activeUid: string;
  isLocalAccount: boolean;
  localReaders: LocalReaderSummary[];
  profile: UserProfile | null;
  survey: CareerSurvey | null;
  isGuestSurvey: boolean;
  roadmaps: RoadmapRecord[];
  savedCareers: SavedCareerRecord[];
  dataLoading: boolean;
  dataError: string | null;
  refreshData: () => Promise<void>;
  refreshLocalReaders: () => Promise<void>;
  switchLocalReader: (uid: string) => Promise<void>;
  createNewLocalReader: (displayName: string) => Promise<void>;
  submitSurvey: (
    input: Omit<CareerSurvey, 'userId' | 'createdAt' | 'updatedAt'>
  ) => Promise<{ persistedToDatabase: boolean }>;
  createOrLoadRoadmap: (
    careerId: string,
    careerTitle: string,
    weeklyHours: number
  ) => Promise<RoadmapRecord>;
  toggleRoadmapTask: (careerId: string, taskId: string) => Promise<void>;
  saveRoadmapCustomization: (
    careerId: string,
    careerTitle: string,
    defaultWeeklyHours: number,
    payload: {
      weeklyHours?: number;
      customTasks: CustomRoadmapTask[];
      removedTaskIds: string[];
      completedTaskIds: string[];
    }
  ) => Promise<void>;
  toggleBookmark: (careerId: string) => Promise<void>;
  saveProfileCustomization: (input: ProfileCustomizationInput) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [localUid, setLocalUid] = useState<string>(() => getOrCreateActiveLocalUid());
  const [localReaders, setLocalReaders] = useState<LocalReaderSummary[]>([]);

  const initialUid = localUid;
  const initialCached = readCachedWorkspace(initialUid);

  const [profile, setProfile] = useState<UserProfile | null>(initialCached?.profile ?? null);
  const [survey, setSurvey] = useState<CareerSurvey | null>(initialCached?.survey ?? null);
  const [roadmaps, setRoadmaps] = useState<RoadmapRecord[]>(initialCached?.roadmaps ?? []);
  const [savedCareers, setSavedCareers] = useState<SavedCareerRecord[]>(
    initialCached?.savedCareers ?? []
  );
  const [dataLoading, setDataLoading] = useState(false);
  const [dataError, setDataError] = useState<string | null>(null);

  const refreshLocalReaders = useCallback(async () => {
    try {
      const readers = await fetchLocalReaders();
      setLocalReaders(readers);
    } catch {
      // ignore reader list error when offline
    }
  }, []);

  const loadUserWorkspace = useCallback(
    async (currentUser: User | null, targetLocalUid: string) => {
      setDataLoading(true);
      setDataError(null);

      // Local-first SQLite + localStorage workspace when not signed into Google/Supabase
      if (!currentUser) {
        try {
          const workspace = await fetchLocalWorkspace({
            uid: targetLocalUid,
            displayName: 'Student Reader',
            authProvider: 'local',
          });
          setProfile(workspace.profile);
          setSurvey(workspace.survey);
          setRoadmaps(workspace.roadmaps);
          setSavedCareers(workspace.savedCareers);
          void refreshLocalReaders();
        } catch (err) {
          const fallback = readCachedWorkspace(targetLocalUid);
          if (fallback) {
            setProfile(fallback.profile);
            setSurvey(fallback.survey);
            setRoadmaps(fallback.roadmaps);
            setSavedCareers(fallback.savedCareers);
          } else {
            setDataError(
              err instanceof Error ? err.message : 'Unable to load local Career Gazette database.'
            );
          }
        } finally {
          setDataLoading(false);
        }
        return;
      }

      // Signed-in Google / Supabase mode: sync cloud + local SQLite mirror
      try {
        let userProf = await ensureUserProfile(currentUser);
        let userSurvey = await getCareerSurvey(currentUser.uid);

        // Check if active local reader had completed progress before signing in
        let localSnapshot: Awaited<ReturnType<typeof fetchLocalWorkspace>> | null = null;
        try {
          localSnapshot = await fetchLocalWorkspace({
            uid: targetLocalUid,
            authProvider: 'local',
          });
        } catch {
          localSnapshot = readCachedWorkspace(targetLocalUid);
        }

        if (!userSurvey && localSnapshot?.survey) {
          userSurvey = await saveCareerSurvey(currentUser.uid, {
            interests: localSnapshot.survey.interests,
            hobbies: localSnapshot.survey.hobbies,
            subjects: localSnapshot.survey.subjects,
            skills: localSnapshot.survey.skills,
            experienceLevel: localSnapshot.survey.experienceLevel,
            dreamCareer: localSnapshot.survey.dreamCareer,
            workPreferences: localSnapshot.survey.workPreferences,
            weeklyHours: localSnapshot.survey.weeklyHours,
            learningStyle: localSnapshot.survey.learningStyle,
          });
          userProf = { ...userProf, surveyCompleted: true };
        }

        const [userRoadmaps, userSaved] = await Promise.all([
          getRoadmaps(currentUser.uid),
          getSavedCareers(currentUser.uid),
        ]);

        // Mirror signed-in Google user workspace to local SQLite DB as well
        try {
          await putLocalProfile(
            currentUser.uid,
            {
              displayName: userProf.displayName,
              headlineTag: userProf.headlineTag || 'Curious Explorer',
              schoolOrFocus: userProf.schoolOrFocus || '',
              bio: userProf.bio || '',
              accentColor: userProf.accentColor || 'vermilion',
              paperTone: userProf.paperTone || 'ivory',
              avatarIcon: userProf.avatarIcon || 'initials',
              frameStyle: userProf.frameStyle || 'classic',
              backdropStyle: userProf.backdropStyle || 'airplanes-notes',
              cohortLabel: userProf.cohortLabel || '',
              personalMotto: userProf.personalMotto || '',
            },
            'google',
            userProf.email
          );
          if (userSurvey) {
            await putLocalSurvey(
              currentUser.uid,
              {
                interests: userSurvey.interests,
                hobbies: userSurvey.hobbies,
                subjects: userSurvey.subjects,
                skills: userSurvey.skills,
                experienceLevel: userSurvey.experienceLevel,
                dreamCareer: userSurvey.dreamCareer,
                workPreferences: userSurvey.workPreferences,
                weeklyHours: userSurvey.weeklyHours,
                learningStyle: userSurvey.learningStyle,
              },
              'google'
            );
          }
          for (const rm of userRoadmaps) {
            await putLocalRoadmap({
              uid: currentUser.uid,
              careerId: rm.careerId,
              careerTitle: rm.careerTitle,
              weeklyHours: rm.weeklyHours,
              completedTaskIds: rm.completedTaskIds,
              customTasks: rm.customTasks ?? [],
              removedTaskIds: rm.removedTaskIds ?? [],
              authProvider: 'google',
            });
          }
        } catch {
          // Non-blocking SQLite mirror
        }

        setProfile(userProf);
        setSurvey(userSurvey);
        setRoadmaps(userRoadmaps);
        setSavedCareers(userSaved);
      } catch (error) {
        // Fallback cleanly to SQLite mirror for this Google UID if offline
        try {
          const localMirror = await fetchLocalWorkspace({
            uid: currentUser.uid,
            displayName: currentUser.displayName || 'Reader',
            email: currentUser.email || '',
            authProvider: 'google',
          });
          setProfile(localMirror.profile);
          setSurvey(localMirror.survey);
          setRoadmaps(localMirror.roadmaps);
          setSavedCareers(localMirror.savedCareers);
        } catch {
          setDataError(
            error instanceof Error
              ? error.message
              : 'Unable to load your saved Career Gazette records.'
          );
        }
      } finally {
        setDataLoading(false);
      }
    },
    [refreshLocalReaders]
  );

  useEffect(() => {
    if (isFastApiSupabaseMode()) {
      const unsubscribe = subscribeBackendAuth((backendUser) => {
        const mapped = backendUser ? (backendUser as unknown as User) : null;
        setUser(mapped);
        setAuthReady(true);
        void loadUserWorkspace(mapped, localUid);
      });
      return unsubscribe;
    }

    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setAuthReady(true);
      void loadUserWorkspace(firebaseUser, localUid);
    });
    return unsubscribe;
  }, [loadUserWorkspace, localUid]);

  const activeUser = isFastApiSupabaseMode() ? user : auth.currentUser;
  const activeUid = activeUser ? activeUser.uid : localUid;
  const isLocalAccount = !activeUser;
  // Every local account now persists to the local SQLite database
  const isGuestSurvey = false;

  const refreshData = useCallback(async () => {
    await loadUserWorkspace(activeUser, localUid);
  }, [loadUserWorkspace, activeUser, localUid]);

  const switchLocalReader = useCallback(
    async (targetUid: string) => {
      if (activeUser) {
        await logoutUser();
      }
      setActiveLocalUid(targetUid);
      setLocalUid(targetUid);
      await loadUserWorkspace(null, targetUid);
    },
    [activeUser, loadUserWorkspace]
  );

  const createNewLocalReader = useCallback(
    async (displayName: string) => {
      if (activeUser) {
        await logoutUser();
      }
      const created = await createLocalReader(displayName);
      setLocalUid(created.uid);
      await loadUserWorkspace(null, created.uid);
      await refreshLocalReaders();
    },
    [activeUser, loadUserWorkspace, refreshLocalReaders]
  );

  const submitSurvey = useCallback(
    async (input: Omit<CareerSurvey, 'userId' | 'createdAt' | 'updatedAt'>) => {
      const currentUser = activeUser;
      if (!currentUser) {
        const savedLocal = await putLocalSurvey(localUid, input, 'local');
        setSurvey(savedLocal);
        setProfile((prev) =>
          prev ? { ...prev, surveyCompleted: true } : prev
        );
        void refreshLocalReaders();
        return { persistedToDatabase: true };
      }

      const saved = await saveCareerSurvey(currentUser.uid, input);
      try {
        await putLocalSurvey(currentUser.uid, input, 'google');
      } catch {
        // non-blocking local mirror
      }
      setSurvey(saved);
      setProfile((prev) => (prev ? { ...prev, surveyCompleted: true } : prev));
      return { persistedToDatabase: true };
    },
    [activeUser, localUid, refreshLocalReaders]
  );

  const createOrLoadRoadmap = useCallback(
    async (careerId: string, careerTitle: string, weeklyHours: number) => {
      const currentUser = activeUser;
      const record = currentUser
        ? await saveRoadmap(currentUser.uid, careerId, careerTitle, weeklyHours)
        : await putLocalRoadmap({
            uid: localUid,
            careerId,
            careerTitle,
            weeklyHours,
            authProvider: 'local',
          });

      if (currentUser) {
        try {
          await putLocalRoadmap({
            uid: currentUser.uid,
            careerId,
            careerTitle,
            weeklyHours: record.weeklyHours,
            completedTaskIds: record.completedTaskIds,
            customTasks: record.customTasks ?? [],
            removedTaskIds: record.removedTaskIds ?? [],
            authProvider: 'google',
          });
        } catch {
          // non-blocking local mirror
        }
      }

      setRoadmaps((prev) => {
        const exists = prev.some((r) => r.careerId === careerId);
        return exists
          ? prev.map((r) => (r.careerId === careerId ? record : r))
          : [record, ...prev];
      });
      return record;
    },
    [activeUser, localUid]
  );

  const toggleRoadmapTask = useCallback(
    async (careerId: string, taskId: string) => {
      const currentUser = activeUser;
      const target = roadmaps.find((r) => r.careerId === careerId);
      if (!target) return;

      const isDone = target.completedTaskIds.includes(taskId);
      const nextTasks = isDone
        ? target.completedTaskIds.filter((id) => id !== taskId)
        : [...target.completedTaskIds, taskId];

      setRoadmaps((prev) =>
        prev.map((r) => (r.careerId === careerId ? { ...r, completedTaskIds: nextTasks } : r))
      );

      try {
        if (!currentUser) {
          await patchLocalRoadmapTasks(localUid, careerId, nextTasks);
          return;
        }
        await updateRoadmapTasks(currentUser.uid, careerId, nextTasks, {
          stepId: taskId,
          completed: !isDone,
        });
        try {
          await patchLocalRoadmapTasks(currentUser.uid, careerId, nextTasks);
        } catch {
          // non-blocking local mirror
        }
      } catch (err) {
        setRoadmaps((prev) => prev.map((r) => (r.careerId === careerId ? target : r)));
        throw err;
      }
    },
    [roadmaps, activeUser, localUid]
  );

  const saveRoadmapCustomization = useCallback(
    async (
      careerId: string,
      careerTitle: string,
      defaultWeeklyHours: number,
      payload: {
        weeklyHours?: number;
        customTasks: CustomRoadmapTask[];
        removedTaskIds: string[];
        completedTaskIds: string[];
      }
    ) => {
      const currentUser = activeUser;
      let existing = roadmaps.find((r) => r.careerId === careerId);
      if (!existing) {
        existing = await createOrLoadRoadmap(careerId, careerTitle, defaultWeeklyHours);
      }

      const previousSnapshot = existing;
      const optimisticRecord: RoadmapRecord = {
        ...existing,
        weeklyHours: payload.weeklyHours ?? existing.weeklyHours,
        customTasks: payload.customTasks,
        removedTaskIds: payload.removedTaskIds,
        completedTaskIds: payload.completedTaskIds,
      };

      setRoadmaps((prev) => {
        const exists = prev.some((r) => r.careerId === careerId);
        return exists
          ? prev.map((r) => (r.careerId === careerId ? optimisticRecord : r))
          : [optimisticRecord, ...prev];
      });

      try {
        if (!currentUser) {
          const savedLocal = await patchLocalRoadmapCustomization({
            uid: localUid,
            careerId,
            ...payload,
          });
          setRoadmaps((prev) => prev.map((r) => (r.careerId === careerId ? savedLocal : r)));
          return;
        }

        const clean = await updateRoadmapCustomization(currentUser.uid, careerId, payload);
        setRoadmaps((prev) =>
          prev.map((r) =>
            r.careerId === careerId
              ? {
                  ...r,
                  weeklyHours: clean.weeklyHours ?? r.weeklyHours,
                  customTasks: clean.customTasks,
                  removedTaskIds: clean.removedTaskIds,
                  completedTaskIds: clean.completedTaskIds,
                }
              : r
          )
        );
        try {
          await patchLocalRoadmapCustomization({
            uid: currentUser.uid,
            careerId,
            ...clean,
          });
        } catch {
          // non-blocking local mirror
        }
      } catch (err) {
        setRoadmaps((prev) => prev.map((r) => (r.careerId === careerId ? previousSnapshot : r)));
        throw err;
      }
    },
    [roadmaps, activeUser, localUid, createOrLoadRoadmap]
  );

  const toggleBookmark = useCallback(
    async (careerId: string) => {
      const currentUser = activeUser;
      if (!currentUser) {
        const nowSaved = await postLocalSavedCareer(localUid, careerId);
        if (nowSaved) {
          setSavedCareers((prev) => [...prev, { userId: localUid, careerId, notes: '' }]);
        } else {
          setSavedCareers((prev) => prev.filter((s) => s.careerId !== careerId));
        }
        return;
      }

      const currentlySaved = savedCareers.some((s) => s.careerId === careerId);
      const nowSaved = await toggleSavedCareer(currentUser.uid, careerId, currentlySaved);
      try {
        await postLocalSavedCareer(currentUser.uid, careerId);
      } catch {
        // non-blocking local mirror
      }
      if (nowSaved) {
        setSavedCareers((prev) => [...prev, { userId: currentUser.uid, careerId, notes: '' }]);
      } else {
        setSavedCareers((prev) => prev.filter((s) => s.careerId !== careerId));
      }
    },
    [savedCareers, activeUser, localUid]
  );

  const saveProfileCustomization = useCallback(
    async (input: ProfileCustomizationInput) => {
      const currentUser = activeUser;
      if (!currentUser) {
        const updated = await putLocalProfile(localUid, input, 'local');
        setProfile(updated);
        void refreshLocalReaders();
        return;
      }

      const clean = await updateUserCustomization(currentUser.uid, input);
      try {
        await putLocalProfile(currentUser.uid, clean, 'google', currentUser.email || '');
      } catch {
        // non-blocking local mirror
      }
      setProfile((prev) => (prev ? { ...prev, ...clean } : prev));
    },
    [activeUser, localUid, refreshLocalReaders]
  );

  const signOut = useCallback(async () => {
    await logoutUser();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        authReady,
        user,
        activeUid,
        isLocalAccount,
        localReaders,
        profile,
        survey,
        isGuestSurvey,
        roadmaps,
        savedCareers,
        dataLoading,
        dataError,
        refreshData,
        refreshLocalReaders,
        switchLocalReader,
        createNewLocalReader,
        submitSurvey,
        createOrLoadRoadmap,
        toggleRoadmapTask,
        saveRoadmapCustomization,
        toggleBookmark,
        saveProfileCustomization,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
