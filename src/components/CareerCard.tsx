import { ArrowRight, Bookmark, Check, Columns2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CareerArtwork } from './CareerArtwork';
import type { CareerRecommendation } from '../types/gazette';

interface CareerCardProps {
  recommendation: CareerRecommendation;
  isSaved?: boolean;
  isCompared?: boolean;
  onToggleSave?: (careerId: string) => void;
  onToggleCompare?: (careerId: string) => void;
  showCompareToggle?: boolean;
}

export function computeFitPercent(rec: CareerRecommendation): number {
  if (rec.matchScore <= 0) return 0;
  // Normalize weighted survey score into an intuitive 25%–98% range
  return Math.min(98, Math.max(24, Math.round((rec.matchScore / 15) * 100)));
}

function MatchArcGauge({ percent, hasSurvey }: { percent: number; hasSurvey: boolean }) {
  const clamped = Math.max(0, Math.min(100, percent));
  // Semi-circle path length for radius 36 is PI * 36 = 113.1
  const arcLen = 113.1;
  const dashOffset = arcLen - (arcLen * clamped) / 100;

  return (
    <div className="flex flex-col items-center justify-center shrink-0">
      <div className="relative w-24 h-14 flex items-end justify-center">
        <svg viewBox="0 0 96 54" className="w-24 h-14 overflow-visible" aria-hidden="true">
          <path
            d="M 12 48 A 36 36 0 0 1 84 48"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.14"
            strokeWidth="7"
            strokeLinecap="butt"
          />
          {hasSurvey && clamped > 0 && (
            <path
              d="M 12 48 A 36 36 0 0 1 84 48"
              fill="none"
              stroke="#C53A13"
              strokeWidth="7"
              strokeLinecap="butt"
              strokeDasharray={arcLen}
              strokeDashoffset={dashOffset}
            />
          )}
        </svg>
        <span className="absolute bottom-0.5 font-serif text-lg font-extrabold text-[#151412] dark:text-[#F4EFE6] tabular-nums leading-none">
          {hasSurvey ? `${clamped}%` : '—'}
        </span>
      </div>
    </div>
  );
}

export function CareerCard({
  recommendation,
  isSaved = false,
  isCompared = false,
  onToggleSave,
  onToggleCompare,
  showCompareToggle = true,
}: CareerCardProps) {
  const {
    career,
    matchScore,
    matchedInterests,
    matchedHobbies,
    matchedSubjects,
    matchedSkills,
    matchedWorkPreferences,
    reasons,
  } = recommendation;

  const hasSurvey = matchScore > 0 || matchedInterests.length > 0 || matchedSubjects.length > 0;
  const fitPercent = computeFitPercent(recommendation);

  const interestPct =
    career.relevantInterests.length > 0
      ? Math.round((matchedInterests.length / career.relevantInterests.length) * 100)
      : 0;
  const subjectPct =
    career.relevantSubjects.length > 0
      ? Math.round((matchedSubjects.length / career.relevantSubjects.length) * 100)
      : 0;
  const workPct =
    career.relevantWorkPreferences.length > 0
      ? Math.round((matchedWorkPreferences.length / career.relevantWorkPreferences.length) * 100)
      : 0;
  const hobbySkillPct =
    career.relevantHobbies.length + career.starterSkills.length > 0
      ? Math.round(
          ((matchedHobbies.length + matchedSkills.length) /
            Math.max(1, career.relevantHobbies.length + career.starterSkills.length)) *
            100
        )
      : 0;

  return (
    <article className="border-[1.5px] border-[#151412] dark:border-[#DED6C8] bg-[#FFFDF8] dark:bg-[#221E1A] shadow-[3px_3px_0px_#EAE2D2] dark:shadow-[3px_3px_0px_#0B0A09] flex flex-col justify-between overflow-hidden transition-transform duration-200 hover:-translate-y-0.5">
      <div>
        <div className="aspect-[16/10] w-full overflow-hidden border-b-[1.5px] border-[#151412] dark:border-[#DED6C8] bg-[#EFE9DC] dark:bg-[#1A1714]">
          <CareerArtwork career={career} />
        </div>

        <div className="p-4 sm:p-5 space-y-4">
          {/* Header Utility & Kicker */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-[11px] uppercase tracking-[0.12em] font-semibold text-[#5C574E] dark:text-[#A89F91] truncate">
                {career.sectionLabel}
              </span>
              <div className="flex items-center gap-1.5 shrink-0">
                {showCompareToggle && onToggleCompare && (
                  <button
                    type="button"
                    onClick={() => onToggleCompare(career.id)}
                    aria-pressed={isCompared}
                    className={`min-h-[34px] inline-flex items-center gap-1 px-2.5 py-1 border text-[11px] font-bold uppercase tracking-[0.08em] transition-colors whitespace-nowrap ${
                      isCompared
                        ? 'border-[#151412] bg-[#151412] text-white dark:border-[#F4EFE6] dark:bg-[#F4EFE6] dark:text-[#151412]'
                        : 'border-[#D6CFC1] dark:border-[#38322B] bg-[#FBF8F1] dark:bg-[#181512] text-[#151412] dark:text-[#F4EFE6] hover:border-[#151412] dark:hover:border-[#DED6C8]'
                    }`}
                  >
                    {isCompared ? <Check className="w-3 h-3" /> : <Columns2 className="w-3 h-3" />}
                    {isCompared ? 'Comparing' : 'Compare'}
                  </button>
                )}
                {onToggleSave && (
                  <button
                    type="button"
                    onClick={() => onToggleSave(career.id)}
                    aria-label={isSaved ? `Remove ${career.title} from saved paths` : `Save ${career.title}`}
                    aria-pressed={isSaved}
                    className={`min-w-[34px] min-h-[34px] flex items-center justify-center border transition-colors shrink-0 ${
                      isSaved
                        ? 'border-[#C53A13] bg-[#C53A13] text-white'
                        : 'border-[#D6CFC1] dark:border-[#38322B] bg-[#FBF8F1] dark:bg-[#181512] text-[#151412] dark:text-[#F4EFE6] hover:border-[#151412] dark:hover:border-[#DED6C8]'
                    }`}
                  >
                    <Bookmark className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            <h3 className="font-serif text-xl sm:text-2xl font-extrabold uppercase tracking-tight text-[#151412] dark:text-[#F4EFE6] leading-[1.08] text-balance">
              {career.title}
            </h3>
            <p className="mt-1.5 text-xs sm:text-sm text-[#3F3D39] dark:text-[#D5CEC2] leading-relaxed line-clamp-2">
              {career.summary}
            </p>
          </div>

          {/* STARTER SKILLS micro-bar ledger */}
          <div className="border-t border-[#D6CFC1] dark:border-[#38322B] pt-3">
            <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.12em] text-[#151412] dark:text-[#F4EFE6] mb-2">
              <span>Starter Skills</span>
              <span className="font-mono text-[#5C574E] dark:text-[#A89F91]">Readiness</span>
            </div>
            <ul className="space-y-2 text-xs">
              {career.starterSkills.slice(0, 4).map((skill) => {
                const isChecked = matchedSkills.includes(skill);
                const barWidth = isChecked ? 100 : 32;
                return (
                  <li key={skill} className="grid grid-cols-12 items-center gap-2">
                    <span className="col-span-5 truncate text-[#151412] dark:text-[#F4EFE6] font-medium">
                      {skill}
                    </span>
                    <div className="col-span-4 h-1.5 bg-[#EAE2D2] dark:bg-[#38322B] overflow-hidden">
                      <div
                        className={`h-full ${
                          isChecked ? 'bg-[#C53A13]' : 'bg-[#151412]/70 dark:bg-[#DED6C8]/70'
                        }`}
                        style={{ width: `${barWidth}%` }}
                      />
                    </div>
                    <span className="col-span-3 text-right font-mono text-[11px] text-[#5C574E] dark:text-[#A89F91] tabular-nums whitespace-nowrap">
                      {isChecked ? 'Ready' : 'Learn'}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* MATCH % split ledger + SVG semi-circular arc gauge */}
          <div className="border-t border-[#D6CFC1] dark:border-[#38322B] pt-3">
            <div className="flex items-center justify-between gap-3">
              <div className="flex-1 min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#151412] dark:text-[#F4EFE6] mb-1.5">
                  Match Breakdown
                </p>
                {hasSurvey ? (
                  <dl className="space-y-1 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-[#5C574E] dark:text-[#A89F91]">Interests</dt>
                      <dd className="font-mono font-semibold text-[#151412] dark:text-[#F4EFE6] tabular-nums">
                        {interestPct}%
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-[#5C574E] dark:text-[#A89F91]">Subjects</dt>
                      <dd className="font-mono font-semibold text-[#151412] dark:text-[#F4EFE6] tabular-nums">
                        {subjectPct}%
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-[#5C574E] dark:text-[#A89F91]">Work Style</dt>
                      <dd className="font-mono font-semibold text-[#151412] dark:text-[#F4EFE6] tabular-nums">
                        {workPct}%
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-[#5C574E] dark:text-[#A89F91]">Hobbies &amp; Skills</dt>
                      <dd className="font-mono font-semibold text-[#151412] dark:text-[#F4EFE6] tabular-nums">
                        {hobbySkillPct}%
                      </dd>
                    </div>
                  </dl>
                ) : (
                  <p className="text-xs text-[#5C574E] dark:text-[#A89F91] leading-relaxed">
                    {reasons[0]}
                  </p>
                )}
              </div>

              <MatchArcGauge percent={fitPercent} hasSurvey={hasSurvey} />
            </div>

            {hasSurvey && (
              <p className="mt-2.5 text-xs text-[#3F3D39] dark:text-[#D5CEC2] leading-relaxed line-clamp-2">
                {reasons[0]}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Bold Full-Width Burnt Vermilion Editorial CTA */}
      <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-1">
        <Link
          to={`/careers/${career.id}`}
          className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#C53A13] hover:bg-[#A9300E] text-white text-xs font-bold uppercase tracking-[0.14em] transition-colors whitespace-nowrap"
        >
          <span>View Detailed Path</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </article>
  );
}
