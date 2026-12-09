import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Circle, Compass, Flag } from 'lucide-react';
import { motion } from 'motion/react';
import type { CareerPath, CareerWeekTemplate, RoadmapRecord } from '../types/gazette';

interface CareerMapProgressProps {
  hasSurvey: boolean;
  topCareer: CareerPath;
  savedCount: number;
  activeRoadmap: RoadmapRecord | null;
  activeRoadmapCareer: CareerPath;
  scaledWeeks: CareerWeekTemplate[];
  weeklyHours: number;
}

interface JourneyStage {
  step: string;
  label: string;
  detail: string;
  to: string;
  status: 'done' | 'active' | 'upcoming';
}

export function CareerMapProgress({
  hasSurvey,
  topCareer,
  savedCount,
  activeRoadmap,
  activeRoadmapCareer,
  scaledWeeks,
  weeklyHours,
}: CareerMapProgressProps) {
  const completedIds = activeRoadmap?.completedTaskIds ?? [];
  const activeTaskIds = new Set(scaledWeeks.flatMap((w) => w.tasks.map((t) => t.id)));
  const totalTasks = scaledWeeks.reduce((sum, w) => sum + w.tasks.length, 0);
  const completedCount = completedIds.filter((id) => activeTaskIds.has(id)).length;
  const progressRatio = totalTasks > 0 ? completedCount / totalTasks : 0;
  const progressPct = Math.round(progressRatio * 100);

  const roadmapUrl = `/roadmap?career=${activeRoadmap?.careerId ?? topCareer.id}`;

  const stages: JourneyStage[] = [
    {
      step: '01',
      label: 'Discovery Survey',
      detail: hasSurvey ? 'Profile responses saved' : 'Complete 7 quick questions',
      to: '/survey',
      status: hasSurvey ? 'done' : 'active',
    },
    {
      step: '02',
      label: 'Top Career Match',
      detail: hasSurvey ? topCareer.title : 'Unlock tailored matches',
      to: `/careers/${topCareer.id}`,
      status: hasSurvey ? 'done' : 'upcoming',
    },
    {
      step: '03',
      label: 'Shortlisted Paths',
      detail: savedCount > 0 ? `${savedCount} dossier${savedCount === 1 ? '' : 's'} saved` : 'Bookmark paths to compare',
      to: '/careers',
      status: savedCount > 0 ? 'done' : hasSurvey ? 'active' : 'upcoming',
    },
    {
      step: '04',
      label: '4-Week Study Plan',
      detail: activeRoadmap ? activeRoadmapCareer.title : `Start ${topCareer.title}`,
      to: roadmapUrl,
      status: activeRoadmap ? 'done' : hasSurvey ? 'active' : 'upcoming',
    },
    {
      step: '05',
      label: 'Weekly Milestones',
      detail:
        activeRoadmap && totalTasks > 0
          ? `${completedCount}/${totalTasks} tasks checked`
          : 'Check off Week 1 tasks',
      to: roadmapUrl,
      status:
        activeRoadmap && totalTasks > 0 && completedCount === totalTasks
          ? 'done'
          : activeRoadmap
            ? 'active'
            : 'upcoming',
    },
  ];

  return (
    <section
      aria-labelledby="career-map-heading"
      className="broadsheet-card p-4 sm:p-6 lg:p-7 space-y-5"
    >
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#D6CFC1] dark:border-[#38322B] pb-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C53A13] dark:text-[#EB6842] mb-1 inline-flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5" />
            <span>Career Map &amp; Study Progress</span>
          </p>
          <h2
            id="career-map-heading"
            className="font-serif text-xl sm:text-2xl font-bold text-[#151412] dark:text-[#F4EFE6]"
          >
            Where You Are in Your Exploration
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="text-right">
            <p className="text-[11px] uppercase tracking-[0.12em] text-[#5C574E] dark:text-[#A89F91]">
              {activeRoadmap ? activeRoadmap.careerTitle : `Preview: ${topCareer.title}`}
            </p>
            <p className="font-mono text-sm font-bold text-[#151412] dark:text-[#F4EFE6] tabular-nums">
              {progressPct}% complete · {completedCount}/{totalTasks} tasks · {weeklyHours}h/wk
            </p>
          </div>
          <Link
            to={roadmapUrl}
            className="min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 bg-[#151412] dark:bg-[#F4EFE6] text-white dark:text-[#151412] text-xs font-bold uppercase tracking-[0.12em] hover:bg-[#C53A13] dark:hover:bg-[#E0532B] dark:hover:text-white transition-colors whitespace-nowrap"
          >
            <span>{activeRoadmap ? 'Open Study Plan' : 'Start 4-Week Plan'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* 5-Stage Career Map */}
      <ol className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-3">
        {stages.map((stage) => {
          const isDone = stage.status === 'done';
          const isActive = stage.status === 'active';

          return (
            <li key={stage.step}>
              <Link
                to={stage.to}
                className={`h-full flex flex-col justify-between p-3 border transition-colors ${
                  isActive
                    ? 'border-[#C53A13] dark:border-[#EB6842] bg-[#FFF8F5] dark:bg-[#271C17]'
                    : isDone
                      ? 'border-[#151412] dark:border-[#DED6C8] bg-[#FBF8F1] dark:bg-[#1E1B17] hover:border-[#C53A13] dark:hover:border-[#EB6842]'
                      : 'border-dashed border-[#CFC7B7] dark:border-[#3D372F] bg-[#F7F2E7]/60 dark:bg-[#161411] hover:border-[#151412] dark:hover:border-[#DED6C8]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="font-mono text-[11px] font-bold tracking-[0.12em] text-[#5C574E] dark:text-[#A89F91]">
                    STEP {stage.step}
                  </span>
                  {isDone ? (
                    <CheckCircle2 className="w-4 h-4 text-[#C53A13] dark:text-[#EB6842] shrink-0" aria-label="Completed" />
                  ) : isActive ? (
                    <Flag className="w-3.5 h-3.5 text-[#C53A13] dark:text-[#EB6842] shrink-0" aria-label="Next step" />
                  ) : (
                    <Circle className="w-3.5 h-3.5 text-[#9C9486] dark:text-[#696258] shrink-0" aria-label="Upcoming" />
                  )}
                </div>
                <div>
                  <p className="font-serif text-sm font-bold text-[#151412] dark:text-[#F4EFE6] leading-snug">
                    {stage.label}
                  </p>
                  <p className="mt-1 text-xs text-[#5C574E] dark:text-[#A89F91] line-clamp-2">
                    {stage.detail}
                  </p>
                </div>
              </Link>
            </li>
          );
        })}
      </ol>

      {/* 4-Week Milestone Progress Strip */}
      <div className="pt-1 space-y-2.5">
        <div className="h-2 bg-[#EAE2D2] dark:bg-[#2E2924] overflow-hidden">
          <motion.div
            className="h-full bg-[#C53A13] origin-left"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: progressRatio }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
          {scaledWeeks.map((week) => {
            const weekDone = week.tasks.filter((t) => completedIds.includes(t.id)).length;
            const weekTotal = week.tasks.length;
            const weekPct = weekTotal > 0 ? Math.round((weekDone / weekTotal) * 100) : 0;

            return (
              <Link
                key={week.weekNumber}
                to={roadmapUrl}
                className="border border-[#EAE2D2] dark:border-[#2E2924] bg-[#FBF8F1] dark:bg-[#191613] px-3 py-2.5 hover:border-[#C53A13] dark:hover:border-[#EB6842] transition-colors"
              >
                <div className="flex items-center justify-between gap-2 text-[11px] font-mono tabular-nums mb-1">
                  <span className="font-bold text-[#C53A13] dark:text-[#EB6842]">
                    WEEK {String(week.weekNumber).padStart(2, '0')}
                  </span>
                  <span className="text-[#5C574E] dark:text-[#A89F91]">
                    {weekDone}/{weekTotal} ({weekPct}%)
                  </span>
                </div>
                <p className="text-xs font-semibold text-[#151412] dark:text-[#F4EFE6] truncate">
                  {week.headline}
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
