import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { Calendar, CheckCircle2, Minus, Plus, RotateCcw } from 'lucide-react';
import { GazetteLayout } from '../layouts/GazetteLayout';
import { PageTransition } from '../components/PageTransition';
import { PageFlipBlock } from '../components/PageFlipBlock';
import { RoadmapTimeline, type TaskDraftInput } from '../components/RoadmapTimeline';
import {
  buildPersonalizedRoadmapWeeks,
  CAREER_PATHS,
  computeRecommendations,
  countCompletedRoadmapTasks,
} from '../data/careers';
import { useAuth } from '../hooks/useAuth';
import type { CustomRoadmapTask } from '../types/gazette';

function createCustomTaskId(weekNumber: number): string {
  const rand = Math.random().toString(36).slice(2, 6);
  return `custom-w${weekNumber}-${Date.now()}-${rand}`;
}

export function RoadmapPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedCareerId = searchParams.get('career');

  const {
    survey,
    roadmaps,
    createOrLoadRoadmap,
    toggleRoadmapTask,
    saveRoadmapCustomization,
  } = useAuth();

  const recommendations = useMemo(() => computeRecommendations(survey), [survey]);
  const defaultCareerId =
    requestedCareerId || roadmaps[0]?.careerId || recommendations[0]?.career.id || CAREER_PATHS[0].id;

  const [selectedCareerId, setSelectedCareerId] = useState(defaultCareerId);
  const [savingTaskId, setSavingTaskId] = useState<string | null>(null);
  const [customizingBusy, setCustomizingBusy] = useState(false);
  const [creating, setCreating] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (requestedCareerId && CAREER_PATHS.some((c) => c.id === requestedCareerId)) {
      setSelectedCareerId(requestedCareerId);
    } else if (roadmaps.length > 0 && !requestedCareerId) {
      setSelectedCareerId(roadmaps[0].careerId);
    }
  }, [requestedCareerId, roadmaps]);

  const career = useMemo(
    () => CAREER_PATHS.find((c) => c.id === selectedCareerId) ?? CAREER_PATHS[0],
    [selectedCareerId]
  );

  const savedRoadmap = useMemo(
    () => roadmaps.find((r) => r.careerId === career.id) ?? null,
    [roadmaps, career.id]
  );

  const weeklyHours = savedRoadmap?.weeklyHours ?? survey?.weeklyHours ?? 6;
  const personalizedWeeks = useMemo(
    () => buildPersonalizedRoadmapWeeks(career, weeklyHours, savedRoadmap),
    [career, weeklyHours, savedRoadmap]
  );

  const templateTaskIds = useMemo(
    () => new Set(career.weeklyBlueprint.flatMap((w) => w.tasks.map((t) => t.id))),
    [career]
  );

  const completedTaskIds = savedRoadmap?.completedTaskIds ?? [];
  const customTasks = savedRoadmap?.customTasks ?? [];
  const removedTaskIds = savedRoadmap?.removedTaskIds ?? [];
  const hasCustomizations = customTasks.length > 0 || removedTaskIds.length > 0;

  const { completedCount, totalTasks } = useMemo(
    () => countCompletedRoadmapTasks(personalizedWeeks, completedTaskIds),
    [personalizedWeeks, completedTaskIds]
  );
  const progressRatio = totalTasks > 0 ? completedCount / totalTasks : 0;

  async function handleStartOrSaveRoadmap() {
    setCreating(true);
    setErrorMsg(null);
    setStatusMessage(null);
    try {
      await createOrLoadRoadmap(career.id, career.title, weeklyHours);
      setStatusMessage(`Saved your four-week ${career.title} exploration plan.`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to save roadmap.');
    } finally {
      setCreating(false);
    }
  }

  async function handleToggleTask(taskId: string) {
    setSavingTaskId(taskId);
    setErrorMsg(null);
    setStatusMessage(null);
    try {
      if (!savedRoadmap) {
        await createOrLoadRoadmap(career.id, career.title, weeklyHours);
      }
      await toggleRoadmapTask(career.id, taskId);
      setStatusMessage('Task progress saved.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to save task progress.');
    } finally {
      setSavingTaskId(null);
    }
  }

  async function handleChangeWeeklyHours(delta: number) {
    const nextHours = Math.max(2, Math.min(25, weeklyHours + delta));
    if (nextHours === weeklyHours) return;
    setCustomizingBusy(true);
    setErrorMsg(null);
    setStatusMessage(null);
    try {
      await saveRoadmapCustomization(career.id, career.title, weeklyHours, {
        weeklyHours: nextHours,
        customTasks,
        removedTaskIds,
        completedTaskIds,
      });
      setStatusMessage(`Weekly study pace updated to ${nextHours} hrs/week.`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to update weekly pace.');
    } finally {
      setCustomizingBusy(false);
    }
  }

  async function handleAddTask(weekNumber: number, draft: TaskDraftInput) {
    if (customTasks.length >= 40) {
      setErrorMsg('You can store up to 40 customized tasks per roadmap.');
      return;
    }
    setCustomizingBusy(true);
    setErrorMsg(null);
    setStatusMessage(null);
    try {
      const nextTask: CustomRoadmapTask = {
        id: createCustomTaskId(weekNumber),
        weekNumber,
        title: draft.title,
        description: draft.description,
        estimatedMinutes: draft.estimatedMinutes,
      };
      await saveRoadmapCustomization(career.id, career.title, weeklyHours, {
        customTasks: [...customTasks, nextTask],
        removedTaskIds,
        completedTaskIds,
      });
      setStatusMessage(`Added custom task to Week ${weekNumber}.`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to add task.');
    } finally {
      setCustomizingBusy(false);
    }
  }

  async function handleEditTask(weekNumber: number, taskId: string, draft: TaskDraftInput) {
    setCustomizingBusy(true);
    setErrorMsg(null);
    setStatusMessage(null);
    try {
      const existsInCustom = customTasks.some((t) => t.id === taskId);
      const nextCustomTasks: CustomRoadmapTask[] = existsInCustom
        ? customTasks.map((t) =>
            t.id === taskId
              ? {
                  ...t,
                  weekNumber,
                  title: draft.title,
                  description: draft.description,
                  estimatedMinutes: draft.estimatedMinutes,
                }
              : t
          )
        : [
            ...customTasks,
            {
              id: taskId,
              weekNumber,
              title: draft.title,
              description: draft.description,
              estimatedMinutes: draft.estimatedMinutes,
            },
          ];

      await saveRoadmapCustomization(career.id, career.title, weeklyHours, {
        customTasks: nextCustomTasks,
        removedTaskIds,
        completedTaskIds,
      });
      setStatusMessage(`Updated Week ${weekNumber} task.`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to update task.');
    } finally {
      setCustomizingBusy(false);
    }
  }

  async function handleRemoveTask(taskId: string) {
    setCustomizingBusy(true);
    setErrorMsg(null);
    setStatusMessage(null);
    try {
      const isTemplate = templateTaskIds.has(taskId);
      const nextCustomTasks = customTasks.filter((t) => t.id !== taskId);
      const nextRemoved = isTemplate
        ? Array.from(new Set([...removedTaskIds, taskId]))
        : removedTaskIds;
      const nextCompleted = completedTaskIds.filter((id) => id !== taskId);

      await saveRoadmapCustomization(career.id, career.title, weeklyHours, {
        customTasks: nextCustomTasks,
        removedTaskIds: nextRemoved,
        completedTaskIds: nextCompleted,
      });
      setStatusMessage('Task removed from your plan.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to remove task.');
    } finally {
      setCustomizingBusy(false);
    }
  }

  async function handleResetCustomizations() {
    setCustomizingBusy(true);
    setErrorMsg(null);
    setStatusMessage(null);
    try {
      const validCompleted = completedTaskIds.filter((id) => templateTaskIds.has(id));
      await saveRoadmapCustomization(career.id, career.title, weeklyHours, {
        customTasks: [],
        removedTaskIds: [],
        completedTaskIds: validCompleted,
      });
      setConfirmReset(false);
      setStatusMessage('Restored default weekly tasks for this career plan.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to restore default tasks.');
    } finally {
      setCustomizingBusy(false);
    }
  }

  function handleSelectCareer(nextId: string) {
    setSelectedCareerId(nextId);
    setSearchParams({ career: nextId });
    setConfirmReset(false);
    setStatusMessage(null);
    setErrorMsg(null);
  }

  return (
    <GazetteLayout editionSection="Four-Week Exploration Edition">
      <PageTransition>
        <div className="space-y-6 sm:space-y-8">
          <div className="border-y-2 border-[#151412] dark:border-[#DED6C8] bg-[#FFFDF8] dark:bg-[#221E1A] px-4 sm:px-5 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-2">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.12em] sm:tracking-[0.14em] text-[#C53A13] dark:text-[#EB6842]">
              YOUR EDUCATIONAL EXPLORATION, NOT A JOB PROMISE.
            </p>
            <span className="text-xs text-[#5C574E] dark:text-[#A89F91]">
              Self-paced weekly learning guide · {weeklyHours} hrs/week target
            </span>
          </div>

          <section className="broadsheet-sheet p-4 sm:p-6 lg:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-end">
              <div className="lg:col-span-8">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5C574E] dark:text-[#A89F91] mb-2">
                  Four-Week Study Plan
                </p>
                <h1 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-bold text-[#151412] dark:text-[#F4EFE6] leading-tight text-balance mb-3">
                  {career.title} Exploration
                </h1>
                <p className="text-sm sm:text-base text-[#3F3D39] dark:text-[#D5CEC2] leading-relaxed max-w-2xl">
                  Four structured weekly dispatches paced around your availability ({weeklyHours} hours per week
                  {survey?.learningStyle ? ` · ${survey.learningStyle}` : ''}). Check off tasks as you go, or edit, add, and remove tasks to match your own schedule.
                </p>
              </div>

              <div className="lg:col-span-4 space-y-3">
                <div>
                  <label
                    htmlFor="roadmap-career-select"
                    className="block text-xs font-bold uppercase tracking-[0.12em] text-[#5C574E] dark:text-[#A89F91] mb-1.5"
                  >
                    Switch Career Edition
                  </label>
                  <select
                    id="roadmap-career-select"
                    value={career.id}
                    onChange={(e) => handleSelectCareer(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2.5 border border-[#151412] dark:border-[#DED6C8] bg-[#FFFDF8] dark:bg-[#181512] text-base sm:text-sm font-semibold text-[#151412] dark:text-[#F4EFE6]"
                  >
                    {CAREER_PATHS.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.title}
                        {roadmaps.some((r) => r.careerId === c.id) ? ' (Saved)' : ''}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center justify-between gap-2 border border-[#D6CFC1] dark:border-[#38322B] bg-[#FFFDF8] dark:bg-[#181512] px-3 py-2">
                  <span className="text-xs font-semibold text-[#5C574E] dark:text-[#A89F91]">
                    Weekly Pace
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => void handleChangeWeeklyHours(-1)}
                      disabled={customizingBusy || weeklyHours <= 2}
                      aria-label="Decrease weekly study hours"
                      className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center border border-[#D6CFC1] dark:border-[#38322B] text-[#151412] dark:text-[#F4EFE6] hover:border-[#151412] dark:hover:border-[#DED6C8] disabled:opacity-40 transition-colors"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-mono text-xs font-bold text-[#151412] dark:text-[#F4EFE6] tabular-nums min-w-[4.5rem] text-center">
                      {weeklyHours} hrs/wk
                    </span>
                    <button
                      type="button"
                      onClick={() => void handleChangeWeeklyHours(1)}
                      disabled={customizingBusy || weeklyHours >= 25}
                      aria-label="Increase weekly study hours"
                      className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center border border-[#D6CFC1] dark:border-[#38322B] text-[#151412] dark:text-[#F4EFE6] hover:border-[#151412] dark:hover:border-[#DED6C8] disabled:opacity-40 transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {!savedRoadmap && (
                  <button
                    type="button"
                    onClick={handleStartOrSaveRoadmap}
                    disabled={creating}
                    className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#C53A13] text-white text-xs font-bold uppercase tracking-[0.12em] hover:bg-[#A9300E] disabled:opacity-60 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    {creating ? 'Saving Plan...' : 'Save This 4-Week Roadmap'}
                  </button>
                )}
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-[#D6CFC1] dark:border-[#38322B] space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-semibold uppercase tracking-[0.12em] text-[#5C574E] dark:text-[#A89F91] inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#C53A13] dark:text-[#EB6842]" />
                  Overall Four-Week Completion
                </span>
                <div className="flex flex-wrap items-center gap-3">
                  {hasCustomizations && (
                    confirmReset ? (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => void handleResetCustomizations()}
                          disabled={customizingBusy}
                          className="min-h-[36px] px-3 py-1 bg-[#C53A13] text-white text-xs font-bold uppercase tracking-[0.1em] hover:bg-[#A9300E] disabled:opacity-50"
                        >
                          Confirm Reset
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmReset(false)}
                          className="min-h-[36px] px-3 py-1 border border-[#D6CFC1] dark:border-[#38322B] text-xs font-semibold text-[#5C574E] dark:text-[#A89F91]"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmReset(true)}
                        className="min-h-[36px] inline-flex items-center gap-1 text-xs font-semibold text-[#C53A13] dark:text-[#EB6842] hover:underline"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Reset to Default Tasks</span>
                      </button>
                    )
                  )}
                  <span className="font-mono font-semibold text-[#151412] dark:text-[#F4EFE6] tabular-nums">
                    {completedCount} of {totalTasks} tasks completed
                  </span>
                </div>
              </div>
              <div className="h-2 bg-[#EAE2D2] dark:bg-[#2E2924] overflow-hidden">
                <motion.div
                  className="h-full bg-[#C53A13] origin-left"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: progressRatio }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>
            </div>
          </section>

          {statusMessage && (
            <div
              role="status"
              className="border border-[#151412] dark:border-[#DED6C8] bg-[#FFFDF8] dark:bg-[#221E1A] px-4 py-3 flex items-center gap-2 text-xs font-medium text-[#151412] dark:text-[#F4EFE6]"
            >
              <CheckCircle2 className="w-4 h-4 text-[#C53A13] dark:text-[#EB6842] shrink-0" />
              <span>{statusMessage}</span>
            </div>
          )}

          {errorMsg && (
            <div
              role="alert"
              className="border border-[#C53A13] dark:border-[#E0532B] bg-[#FFF5F2] dark:bg-[#2E1813] px-4 py-3 text-xs text-[#8E2508] dark:text-[#FCA58B]"
            >
              {errorMsg}
            </div>
          )}

          <PageFlipBlock flipKey={career.id}>
            <RoadmapTimeline
              weeks={personalizedWeeks}
              completedTaskIds={completedTaskIds}
              onToggleTask={handleToggleTask}
              onAddTask={handleAddTask}
              onEditTask={handleEditTask}
              onRemoveTask={handleRemoveTask}
              savingTaskId={savingTaskId}
              customizingBusy={customizingBusy}
            />
          </PageFlipBlock>

          <div className="flex flex-wrap items-center justify-between gap-4 border border-[#D6CFC1] dark:border-[#38322B] bg-[#FBF8F1]/95 dark:bg-[#1C1916]/95 px-4 sm:px-5 py-3">
            <Link
              to={`/careers/${career.id}`}
              className="text-xs font-bold uppercase tracking-[0.12em] text-[#151412] dark:text-[#F4EFE6] hover:text-[#C53A13] dark:hover:text-[#EB6842] underline underline-offset-4"
            >
              Read Full {career.title} Dossier
            </Link>
            <Link
              to="/dashboard"
              className="text-xs font-bold uppercase tracking-[0.12em] text-[#C53A13] dark:text-[#EB6842] hover:text-[#151412] dark:hover:text-[#F4EFE6]"
            >
              Return to Personal Edition
            </Link>
          </div>
        </div>
      </PageTransition>
    </GazetteLayout>
  );
}
