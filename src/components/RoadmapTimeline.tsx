import { useState, type FormEvent } from 'react';
import { Check, Clock, Pencil, Pin, Plus, Star, Trash2, X } from 'lucide-react';
import { motion } from 'motion/react';
import type { CareerWeekTemplate } from '../types/gazette';

export interface TaskDraftInput {
  title: string;
  description: string;
  estimatedMinutes: number;
}

interface RoadmapTimelineProps {
  weeks: CareerWeekTemplate[];
  completedTaskIds: string[];
  onToggleTask: (taskId: string) => void;
  onAddTask?: (weekNumber: number, draft: TaskDraftInput) => Promise<void> | void;
  onEditTask?: (
    weekNumber: number,
    taskId: string,
    draft: TaskDraftInput
  ) => Promise<void> | void;
  onRemoveTask?: (taskId: string) => Promise<void> | void;
  savingTaskId?: string | null;
  customizingBusy?: boolean;
}

const DEFAULT_STUDY_TIPS: Record<number, string> = {
  1: 'Start small and keep a one-page notebook of unfamiliar terms you encounter—clarity beats speed during week one.',
  2: 'Teach one concept aloud in two plain sentences before moving on; noticing where you pause reveals what to practice next.',
  3: 'Work through a concrete example end-to-end and test one unexpected edge case instead of passively re-reading notes.',
  4: 'Bundle what you built into a clean summary note explaining what worked, what failed first, and your next learning question.',
};

const DURATION_PRESETS = [
  { label: '30m', minutes: 30 },
  { label: '45m', minutes: 45 },
  { label: '1h', minutes: 60 },
  { label: '1.5h', minutes: 90 },
  { label: '2h', minutes: 120 },
  { label: '3h', minutes: 180 },
];

export function RoadmapTimeline({
  weeks,
  completedTaskIds,
  onToggleTask,
  onAddTask,
  onEditTask,
  onRemoveTask,
  savingTaskId,
  customizingBusy = false,
}: RoadmapTimelineProps) {
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editMinutes, setEditMinutes] = useState(60);

  const [addingWeek, setAddingWeek] = useState<number | null>(null);
  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [newMinutes, setNewMinutes] = useState(60);

  const canCustomize = Boolean(onAddTask && onEditTask && onRemoveTask);

  function startEditing(task: CareerWeekTemplate['tasks'][number]) {
    setAddingWeek(null);
    setEditingTaskId(task.id);
    setEditTitle(task.title);
    setEditDescription(task.description);
    setEditMinutes(task.estimatedMinutes);
  }

  function cancelEditing() {
    setEditingTaskId(null);
    setEditTitle('');
    setEditDescription('');
    setEditMinutes(60);
  }

  async function submitEdit(e: FormEvent, weekNumber: number, taskId: string) {
    e.preventDefault();
    if (!onEditTask) return;
    const cleanTitle = editTitle.trim();
    if (!cleanTitle) return;
    await onEditTask(weekNumber, taskId, {
      title: cleanTitle.slice(0, 140),
      description: editDescription.trim().slice(0, 320),
      estimatedMinutes: Math.max(5, Math.min(600, Math.round(editMinutes) || 60)),
    });
    cancelEditing();
  }

  function startAdding(weekNumber: number) {
    cancelEditing();
    setAddingWeek(weekNumber);
    setNewTitle('');
    setNewDescription('');
    setNewMinutes(60);
  }

  function cancelAdding() {
    setAddingWeek(null);
    setNewTitle('');
    setNewDescription('');
    setNewMinutes(60);
  }

  async function submitAdd(e: FormEvent, weekNumber: number) {
    e.preventDefault();
    if (!onAddTask) return;
    const cleanTitle = newTitle.trim();
    if (!cleanTitle) return;
    await onAddTask(weekNumber, {
      title: cleanTitle.slice(0, 140),
      description: newDescription.trim().slice(0, 320),
      estimatedMinutes: Math.max(5, Math.min(600, Math.round(newMinutes) || 60)),
    });
    cancelAdding();
  }

  return (
    <div className="space-y-6 sm:space-y-8">
      {weeks.map((week) => {
        const weekTaskIds = week.tasks.map((t) => t.id);
        const doneCount = weekTaskIds.filter((id) => completedTaskIds.includes(id)).length;
        const totalMinutes = week.tasks.reduce((sum, t) => sum + t.estimatedMinutes, 0);
        const estimatedHours = Math.round((totalMinutes / 60) * 10) / 10;
        const weekRatio = week.tasks.length > 0 ? doneCount / week.tasks.length : 0;
        const weekComplete = week.tasks.length > 0 && doneCount === week.tasks.length;
        const tipText =
          week.studyTip?.trim() ||
          DEFAULT_STUDY_TIPS[week.weekNumber] ||
          DEFAULT_STUDY_TIPS[1];
        const tiltClass = week.weekNumber % 2 === 0 ? 'lg:rotate-[1deg]' : 'lg:-rotate-[1deg]';
        const firstIncompleteIdx = week.tasks.findIndex((t) => !completedTaskIds.includes(t.id));

        return (
          <section
            key={week.weekNumber}
            aria-labelledby={`week-${week.weekNumber}-heading`}
            className="border-[1.5px] border-[#151412] dark:border-[#DED6C8] bg-[#FFFDF8] dark:bg-[#221E1A] shadow-[3px_3px_0px_#EAE2D2] dark:shadow-[3px_3px_0px_#0B0A09] p-4 sm:p-6 lg:p-8"
          >
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-4 sm:pb-5 border-b border-[#151412]/25 dark:border-[#DED6C8]/25">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C574E] dark:text-[#A89F91] mb-1.5">
                  <span className="font-mono font-bold text-[#C53A13] dark:text-[#EB6842] uppercase tracking-[0.14em]">
                    Week {String(week.weekNumber).padStart(2, '0')}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                    <Clock className="w-3.5 h-3.5" />
                    Est. {estimatedHours} hrs
                  </span>
                </div>
                <h3
                  id={`week-${week.weekNumber}-heading`}
                  className="font-serif text-xl sm:text-3xl font-bold text-[#151412] dark:text-[#F4EFE6] leading-tight text-balance"
                >
                  {week.headline}
                </h3>
                <p className="mt-2 text-sm text-[#3F3D39] dark:text-[#D5CEC2] max-w-2xl leading-relaxed">
                  <strong className="font-semibold text-[#151412] dark:text-[#F4EFE6]">
                    Learning objective:
                  </strong>{' '}
                  {week.objective}
                </p>
              </div>

              <div className="md:w-48 shrink-0">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-[#5C574E] dark:text-[#A89F91] font-medium">
                    Weekly Progress
                  </span>
                  <span className="font-mono font-semibold text-[#151412] dark:text-[#F4EFE6] tabular-nums">
                    {doneCount}/{week.tasks.length} tasks
                  </span>
                </div>
                <div className="h-2 bg-[#EAE2D2] dark:bg-[#2E2924] overflow-hidden">
                  <motion.div
                    className="h-full bg-[#C53A13] origin-left"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: weekRatio }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start mt-5">
              {/* Node-connected vertical study milestone rail */}
              <div className="lg:col-span-8 relative space-y-4">
                {week.tasks.length === 0 ? (
                  <div className="border border-dashed border-[#C7BFA9] dark:border-[#4B4339] bg-[#FBF8F1] dark:bg-[#191613] p-5 text-sm text-[#5C574E] dark:text-[#A89F91]">
                    No tasks scheduled for Week {week.weekNumber} right now. Add a custom task below or reset your roadmap to restore default suggestions.
                  </div>
                ) : (
                  <ul className="space-y-4">
                    {week.tasks.map((task, idx) => {
                      const isDone = completedTaskIds.includes(task.id);
                      const isCurrentNext = !isDone && idx === firstIncompleteIdx;
                      const isSaving = savingTaskId === task.id;
                      const isEditing = editingTaskId === task.id;
                      const hasConnector = idx < week.tasks.length - 1;
                      const hoursLabel =
                        task.estimatedMinutes >= 60
                          ? `${Math.round((task.estimatedMinutes / 60) * 10) / 10} hr`
                          : `${task.estimatedMinutes} min`;

                      return (
                        <li key={task.id} className="relative flex items-stretch gap-3.5 sm:gap-4">
                          {/* Vertical connecting rail + circular milestone node */}
                          <div className="relative flex flex-col items-center shrink-0 pt-2">
                            <button
                              type="button"
                              onClick={() => onToggleTask(task.id)}
                              disabled={isSaving || customizingBusy}
                              aria-label={
                                isDone
                                  ? `Mark "${task.title}" as not completed`
                                  : `Check off "${task.title}"`
                              }
                              className={`relative z-10 w-7 h-7 rounded-full border-[1.5px] flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C53A13] ${
                                isDone
                                  ? 'border-[#151412] bg-[#151412] text-white dark:border-[#F4EFE6] dark:bg-[#F4EFE6] dark:text-[#151412]'
                                  : isCurrentNext
                                    ? 'border-[#C53A13] bg-[#C53A13] text-white'
                                    : 'border-[#151412] dark:border-[#DED6C8] bg-[#FFFDF8] dark:bg-[#181512] text-[#151412] dark:text-[#F4EFE6] hover:border-[#C53A13]'
                              }`}
                            >
                              {isDone ? (
                                <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                              ) : isCurrentNext ? (
                                <Star className="w-3.5 h-3.5 fill-current" />
                              ) : (
                                <span className="font-mono text-[10px] font-bold tabular-nums">
                                  {idx + 1}
                                </span>
                              )}
                            </button>
                            {hasConnector && (
                              <span
                                aria-hidden="true"
                                className={`w-[1.5px] flex-1 my-1 ${
                                  isDone
                                    ? 'bg-[#151412] dark:bg-[#DED6C8]'
                                    : 'bg-[#D6CFC1] dark:bg-[#38322B]'
                                }`}
                              />
                            )}
                          </div>

                          {/* Task card or inline editor */}
                          {isEditing ? (
                            <form
                              onSubmit={(e) => void submitEdit(e, week.weekNumber, task.id)}
                              className="flex-1 border-[1.5px] border-[#C53A13] dark:border-[#EB6842] bg-[#FFFDF8] dark:bg-[#1A1714] p-4 space-y-3"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#C53A13] dark:text-[#EB6842]">
                                  Edit Week {week.weekNumber} Task
                                </p>
                                <button
                                  type="button"
                                  onClick={cancelEditing}
                                  aria-label="Cancel editing task"
                                  className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center text-[#5C574E] dark:text-[#A89F91] hover:text-[#151412] dark:hover:text-[#F4EFE6]"
                                >
                                  <X className="w-4 h-4" />
                                </button>
                              </div>

                              <div>
                                <label
                                  htmlFor={`edit-title-${task.id}`}
                                  className="block text-xs font-semibold text-[#151412] dark:text-[#F4EFE6] mb-1"
                                >
                                  Task Title
                                </label>
                                <input
                                  id={`edit-title-${task.id}`}
                                  type="text"
                                  required
                                  maxLength={140}
                                  value={editTitle}
                                  onChange={(e) => setEditTitle(e.target.value)}
                                  className="w-full min-h-[42px] px-3 py-2 border border-[#151412] dark:border-[#DED6C8] bg-[#FFFDF8] dark:bg-[#141210] text-sm text-[#151412] dark:text-[#F4EFE6]"
                                />
                              </div>

                              <div>
                                <label
                                  htmlFor={`edit-desc-${task.id}`}
                                  className="block text-xs font-semibold text-[#151412] dark:text-[#F4EFE6] mb-1"
                                >
                                  Study Notes / Details
                                </label>
                                <textarea
                                  id={`edit-desc-${task.id}`}
                                  rows={2}
                                  maxLength={320}
                                  value={editDescription}
                                  onChange={(e) => setEditDescription(e.target.value)}
                                  placeholder="Optional steps, resource link notes, or focus reminder..."
                                  className="w-full px-3 py-2 border border-[#D6CFC1] dark:border-[#38322B] bg-[#FFFDF8] dark:bg-[#141210] text-sm text-[#151412] dark:text-[#F4EFE6]"
                                />
                              </div>

                              <div className="space-y-1.5">
                                <span className="block text-xs font-semibold text-[#151412] dark:text-[#F4EFE6]">
                                  Estimated Duration
                                </span>
                                <div className="flex flex-wrap items-center gap-1.5">
                                  {DURATION_PRESETS.map((preset) => (
                                    <button
                                      key={preset.minutes}
                                      type="button"
                                      onClick={() => setEditMinutes(preset.minutes)}
                                      className={`min-h-[36px] px-2.5 py-1 text-xs font-mono border transition-colors ${
                                        editMinutes === preset.minutes
                                          ? 'border-[#151412] bg-[#151412] text-white dark:border-[#F4EFE6] dark:bg-[#F4EFE6] dark:text-[#151412]'
                                          : 'border-[#D6CFC1] dark:border-[#38322B] text-[#3F3D39] dark:text-[#D5CEC2] hover:border-[#151412]'
                                      }`}
                                    >
                                      {preset.label}
                                    </button>
                                  ))}
                                  <label className="inline-flex items-center gap-1 text-xs text-[#5C574E] dark:text-[#A89F91] ml-1">
                                    <input
                                      type="number"
                                      min={5}
                                      max={600}
                                      step={5}
                                      value={editMinutes}
                                      onChange={(e) =>
                                        setEditMinutes(Math.max(5, Math.min(600, Number(e.target.value) || 30)))
                                      }
                                      aria-label="Custom minutes"
                                      className="w-16 min-h-[36px] px-2 py-1 border border-[#D6CFC1] dark:border-[#38322B] bg-[#FFFDF8] dark:bg-[#141210] font-mono text-xs text-[#151412] dark:text-[#F4EFE6] tabular-nums"
                                    />
                                    <span>min</span>
                                  </label>
                                </div>
                              </div>

                              <div className="flex flex-wrap items-center gap-2 pt-1">
                                <button
                                  type="submit"
                                  disabled={customizingBusy || !editTitle.trim()}
                                  className="min-h-[40px] px-4 py-2 bg-[#C53A13] text-white text-xs font-bold uppercase tracking-[0.12em] hover:bg-[#A9300E] disabled:opacity-50 transition-colors"
                                >
                                  Save Task
                                </button>
                                <button
                                  type="button"
                                  onClick={cancelEditing}
                                  className="min-h-[40px] px-4 py-2 border border-[#D6CFC1] dark:border-[#38322B] text-xs font-semibold text-[#3F3D39] dark:text-[#D5CEC2] hover:border-[#151412] dark:hover:border-[#DED6C8] transition-colors"
                                >
                                  Cancel
                                </button>
                              </div>
                            </form>
                          ) : (
                            <div
                              className={`flex-1 border transition-colors ${
                                isDone
                                  ? 'border-[#D6CFC1] dark:border-[#38322B] bg-[#FBF8F1]/75 dark:bg-[#1A1714]'
                                  : isCurrentNext
                                    ? 'border-[#C53A13] dark:border-[#EB6842] bg-[#FFFDF8] dark:bg-[#241D18] shadow-[2px_2px_0px_#C53A13]'
                                    : 'border-[#151412]/75 dark:border-[#DED6C8]/60 bg-[#FFFDF8] dark:bg-[#1E1A16]'
                              }`}
                            >
                              <button
                                type="button"
                                onClick={() => onToggleTask(task.id)}
                                disabled={isSaving || customizingBusy}
                                aria-pressed={isDone}
                                className="w-full min-h-[44px] p-3.5 sm:p-4 text-left group focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#C53A13]"
                              >
                                <div className="flex flex-wrap items-baseline justify-between gap-2">
                                  <span
                                    className={`text-sm sm:text-base font-semibold transition-colors ${
                                      isDone
                                        ? 'line-through text-[#5C574E] dark:text-[#8E8577]'
                                        : 'text-[#151412] dark:text-[#F4EFE6] group-hover:text-[#C53A13] dark:group-hover:text-[#EB6842]'
                                    }`}
                                  >
                                    {task.title}
                                  </span>
                                  <span className="font-mono text-xs text-[#5C574E] dark:text-[#A89F91] tabular-nums shrink-0 inline-flex items-center gap-1.5">
                                    {(task.isCustom || task.isEdited) && (
                                      <>
                                        <span className="font-semibold uppercase tracking-[0.08em] text-[#C53A13] dark:text-[#EB6842]">
                                          {task.isCustom ? 'Custom' : 'Edited'}
                                        </span>
                                        <span aria-hidden="true">·</span>
                                      </>
                                    )}
                                    <span>{isSaving ? 'Saving...' : hoursLabel}</span>
                                  </span>
                                </div>
                                {task.description && (
                                  <p className="mt-1 text-xs sm:text-sm text-[#3F3D39] dark:text-[#D5CEC2] leading-relaxed">
                                    {task.description}
                                  </p>
                                )}
                              </button>

                              {canCustomize && (
                                <div className="px-3.5 sm:px-4 pb-2.5 pt-1 border-t border-[#EAE2D2]/80 dark:border-[#2E2924] flex flex-wrap items-center justify-between gap-2 text-xs">
                                  <span className="text-[11px] font-mono text-[#5C574E] dark:text-[#A89F91]">
                                    {isDone ? 'Completed' : 'Tap task above to check off'}
                                  </span>
                                  <div className="flex items-center gap-1.5">
                                    <button
                                      type="button"
                                      disabled={customizingBusy}
                                      onClick={() => startEditing(task)}
                                      className="min-h-[36px] inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-[#3F3D39] dark:text-[#D5CEC2] hover:text-[#C53A13] dark:hover:text-[#EB6842] disabled:opacity-50 transition-colors"
                                    >
                                      <Pencil className="w-3.5 h-3.5" />
                                      <span>Edit</span>
                                    </button>
                                    <button
                                      type="button"
                                      disabled={customizingBusy}
                                      onClick={() => void onRemoveTask?.(task.id)}
                                      className="min-h-[36px] inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-[#5C574E] dark:text-[#A89F91] hover:text-[#C53A13] dark:hover:text-[#EB6842] disabled:opacity-50 transition-colors"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                      <span>Remove</span>
                                    </button>
                                  </div>
                                </div>
                              )}
                            </div>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                )}

                {canCustomize && (
                  <div className="pt-1">
                    {addingWeek === week.weekNumber ? (
                      <form
                        onSubmit={(e) => void submitAdd(e, week.weekNumber)}
                        className="border-[1.5px] border-[#151412] dark:border-[#DED6C8] bg-[#FBF8F1] dark:bg-[#191613] p-4 space-y-3"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#C53A13] dark:text-[#EB6842]">
                            Add Task to Week {String(week.weekNumber).padStart(2, '0')}
                          </p>
                          <button
                            type="button"
                            onClick={cancelAdding}
                            aria-label="Close add task form"
                            className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center text-[#5C574E] dark:text-[#A89F91] hover:text-[#151412] dark:hover:text-[#F4EFE6]"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>

                        <div>
                          <label
                            htmlFor={`new-title-w${week.weekNumber}`}
                            className="block text-xs font-semibold text-[#151412] dark:text-[#F4EFE6] mb-1"
                          >
                            Task Title
                          </label>
                          <input
                            id={`new-title-w${week.weekNumber}`}
                            type="text"
                            required
                            maxLength={140}
                            value={newTitle}
                            onChange={(e) => setNewTitle(e.target.value)}
                            placeholder="e.g., Build a 1-page practice project or read chapter 2..."
                            className="w-full min-h-[42px] px-3 py-2 border border-[#151412] dark:border-[#DED6C8] bg-[#FFFDF8] dark:bg-[#141210] text-sm text-[#151412] dark:text-[#F4EFE6]"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor={`new-desc-w${week.weekNumber}`}
                            className="block text-xs font-semibold text-[#151412] dark:text-[#F4EFE6] mb-1"
                          >
                            Study Notes / Details (Optional)
                          </label>
                          <textarea
                            id={`new-desc-w${week.weekNumber}`}
                            rows={2}
                            maxLength={320}
                            value={newDescription}
                            onChange={(e) => setNewDescription(e.target.value)}
                            placeholder="What resource, exercise, or deliverable will help you complete this?"
                            className="w-full px-3 py-2 border border-[#D6CFC1] dark:border-[#38322B] bg-[#FFFDF8] dark:bg-[#141210] text-sm text-[#151412] dark:text-[#F4EFE6]"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <span className="block text-xs font-semibold text-[#151412] dark:text-[#F4EFE6]">
                            Estimated Duration
                          </span>
                          <div className="flex flex-wrap items-center gap-1.5">
                            {DURATION_PRESETS.map((preset) => (
                              <button
                                key={preset.minutes}
                                type="button"
                                onClick={() => setNewMinutes(preset.minutes)}
                                className={`min-h-[36px] px-2.5 py-1 text-xs font-mono border transition-colors ${
                                  newMinutes === preset.minutes
                                    ? 'border-[#151412] bg-[#151412] text-white dark:border-[#F4EFE6] dark:bg-[#F4EFE6] dark:text-[#151412]'
                                    : 'border-[#D6CFC1] dark:border-[#38322B] text-[#3F3D39] dark:text-[#D5CEC2] hover:border-[#151412]'
                                }`}
                              >
                                {preset.label}
                              </button>
                            ))}
                            <label className="inline-flex items-center gap-1 text-xs text-[#5C574E] dark:text-[#A89F91] ml-1">
                              <input
                                type="number"
                                min={5}
                                max={600}
                                step={5}
                                value={newMinutes}
                                onChange={(e) =>
                                  setNewMinutes(Math.max(5, Math.min(600, Number(e.target.value) || 30)))
                                }
                                aria-label="Custom duration minutes"
                                className="w-16 min-h-[36px] px-2 py-1 border border-[#D6CFC1] dark:border-[#38322B] bg-[#FFFDF8] dark:bg-[#141210] font-mono text-xs text-[#151412] dark:text-[#F4EFE6] tabular-nums"
                              />
                              <span>min</span>
                            </label>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          <button
                            type="submit"
                            disabled={customizingBusy || !newTitle.trim()}
                            className="min-h-[40px] px-4 py-2 bg-[#151412] dark:bg-[#F4EFE6] text-white dark:text-[#151412] text-xs font-bold uppercase tracking-[0.12em] hover:bg-[#C53A13] dark:hover:bg-[#E0532B] dark:hover:text-white disabled:opacity-50 transition-colors"
                          >
                            Add to Week {week.weekNumber}
                          </button>
                          <button
                            type="button"
                            onClick={cancelAdding}
                            className="min-h-[40px] px-4 py-2 border border-[#D6CFC1] dark:border-[#38322B] text-xs font-semibold text-[#3F3D39] dark:text-[#D5CEC2] hover:border-[#151412] dark:hover:border-[#DED6C8] transition-colors"
                          >
                            Cancel
                          </button>
                        </div>
                      </form>
                    ) : (
                      <button
                        type="button"
                        disabled={customizingBusy}
                        onClick={() => startAdding(week.weekNumber)}
                        className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 border border-dashed border-[#151412]/70 dark:border-[#DED6C8]/60 bg-[#FBF8F1]/60 dark:bg-[#191613] text-xs font-bold uppercase tracking-[0.12em] text-[#151412] dark:text-[#F4EFE6] hover:border-[#C53A13] hover:text-[#C53A13] dark:hover:border-[#EB6842] dark:hover:text-[#EB6842] disabled:opacity-50 transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add Week {week.weekNumber} Task</span>
                      </button>
                    )}
                  </div>
                )}
              </div>

              {/* Sticky-Note Study Tip pinned to each week */}
              <aside
                aria-label={`Study tip for Week ${week.weekNumber}`}
                className={`lg:col-span-4 relative mt-2 lg:mt-1 bg-[#FEF3C7] dark:bg-[#2B2312] border border-[#D8B659] dark:border-[#6B5623] p-4 sm:p-5 shadow-[3px_4px_0px_rgba(21,20,18,0.14)] dark:shadow-[3px_4px_0px_rgba(0,0,0,0.45)] ${tiltClass} hover:rotate-0 transition-transform duration-200`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 w-16 h-3.5 bg-[#E6D4A3]/85 dark:bg-[#4A3C1E]/90 border border-[#C6B178]/70 dark:border-[#705B2B]/80"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 right-0 w-4 h-4 bg-[#F2DF98] dark:bg-[#3A2F17] border-t border-l border-[#D8B659] dark:border-[#6B5623]"
                />

                <div className="flex items-center justify-between gap-2 pb-2 mb-2.5 border-b border-[#E5C97A] dark:border-[#4F3F1B]">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.13em] text-[#8C3311] dark:text-[#F6AD7B]">
                    <Pin className="w-3.5 h-3.5 shrink-0" />
                    <span>{week.tipLabel || 'Study Desk Note'}</span>
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-[#6F5415] dark:text-[#DEC98E] tabular-nums">
                    WK {String(week.weekNumber).padStart(2, '0')}
                  </span>
                </div>

                <p className="text-sm text-[#2A220D] dark:text-[#F9EBC3] leading-relaxed font-medium">
                  {tipText}
                </p>

                <div className="mt-3 pt-2 border-t border-[#E5C97A]/80 dark:border-[#4F3F1B] flex items-center justify-between text-[11px] text-[#6F5415] dark:text-[#D5BE84] font-mono tabular-nums">
                  <span>{weekComplete ? 'Week Complete' : `Pace: ~${estimatedHours} hrs`}</span>
                  <span>
                    {doneCount}/{week.tasks.length} checked
                  </span>
                </div>
              </aside>
            </div>
          </section>
        );
      })}
    </div>
  );
}
