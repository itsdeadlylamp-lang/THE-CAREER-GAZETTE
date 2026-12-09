import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, BookOpen, Calendar, CheckSquare, Compass, ExternalLink, Layers, Sparkles, Square } from 'lucide-react';
import { GazetteLayout } from '../layouts/GazetteLayout';
import { PageTransition } from '../components/PageTransition';
import { PageFlipBlock } from '../components/PageFlipBlock';
import { CareerCard } from '../components/CareerCard';
import { CareerMapProgress } from '../components/CareerMapProgress';
import { CareerTicker } from '../components/CareerTicker';
import { CareerAssistantPanel } from '../components/CareerAssistantPanel';
import { FieldPioneersSection } from '../components/FieldPioneersSection';
import { ProfileSealBadge } from '../components/ProfileSealBadge';
import {
  buildPersonalizedEditorialHeadline,
  buildPersonalizedRoadmapWeeks,
  CAREER_PATHS,
  computeRecommendations,
  computeSkillGap,
  countCompletedRoadmapTasks,
} from '../data/careers';
import { useAuth } from '../hooks/useAuth';
import { requestAICareerComparison } from '../services/backendApi';
import type { AssistantCitation } from '../types/gazette';

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

export function DashboardPage() {
  const navigate = useNavigate();
  const {
    authReady,
    user,
    profile,
    survey,
    roadmaps,
    savedCareers,
    dataLoading,
    dataError,
    createOrLoadRoadmap,
    toggleRoadmapTask,
    toggleBookmark,
  } = useAuth();

  const recommendations = useMemo(() => computeRecommendations(survey), [survey]);
  const topCareer = recommendations[0]?.career ?? CAREER_PATHS[0];

  const [showAllCareers, setShowAllCareers] = useState(false);
  const [compareIds, setCompareIds] = useState<string[]>(() => [
    CAREER_PATHS[0].id,
    CAREER_PATHS[1].id,
  ]);
  const [skillFocusId, setSkillFocusId] = useState<string>(topCareer.id);
  const [creatingRoadmap, setCreatingRoadmap] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const [compareAILoading, setCompareAILoading] = useState(false);
  const [compareAINotes, setCompareAINotes] = useState<string | null>(null);
  const [compareAICitations, setCompareAICitations] = useState<AssistantCitation[]>([]);
  const [compareAIError, setCompareAIError] = useState<string | null>(null);

  useEffect(() => {
    setSkillFocusId(topCareer.id);
    if (recommendations.length >= 2) {
      setCompareIds([recommendations[0].career.id, recommendations[1].career.id]);
    }
  }, [topCareer.id, recommendations]);

  const savedSet = useMemo(() => new Set(savedCareers.map((s) => s.careerId)), [savedCareers]);

  const displayedRecommendations = showAllCareers
    ? recommendations
    : recommendations.slice(0, 6);

  const comparedCareers = useMemo(
    () => CAREER_PATHS.filter((c) => compareIds.includes(c.id)),
    [compareIds]
  );

  const skillFocusCareer = useMemo(
    () => CAREER_PATHS.find((c) => c.id === skillFocusId) ?? topCareer,
    [skillFocusId, topCareer]
  );

  const skillGap = useMemo(
    () => computeSkillGap(survey, skillFocusCareer),
    [survey, skillFocusCareer]
  );

  const activeRoadmap = roadmaps[0] ?? null;
  const activeRoadmapCareer = activeRoadmap
    ? CAREER_PATHS.find((c) => c.id === activeRoadmap.careerId) ?? topCareer
    : topCareer;

  const scaledWeeks = useMemo(
    () =>
      buildPersonalizedRoadmapWeeks(
        activeRoadmapCareer,
        activeRoadmap?.weeklyHours ?? survey?.weeklyHours ?? 6,
        activeRoadmap
      ),
    [activeRoadmapCareer, activeRoadmap, survey?.weeklyHours]
  );

  const { completedCount: activeCompletedCount, totalTasks: totalRoadmapTasks } = useMemo(
    () => countCompletedRoadmapTasks(scaledWeeks, activeRoadmap?.completedTaskIds ?? []),
    [scaledWeeks, activeRoadmap?.completedTaskIds]
  );

  function handleToggleCompare(careerId: string) {
    setCompareIds((prev) => {
      if (prev.includes(careerId)) {
        return prev.length > 1 ? prev.filter((id) => id !== careerId) : prev;
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), careerId];
      }
      return [...prev, careerId];
    });
  }

  async function handleToggleSave(careerId: string) {
    setActionError(null);
    try {
      await toggleBookmark(careerId);
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Unable to save bookmark.');
    }
  }

  async function handleStartTopRoadmap() {
    setCreatingRoadmap(true);
    setActionError(null);
    try {
      await createOrLoadRoadmap(topCareer.id, topCareer.title, survey?.weeklyHours ?? 6);
      navigate(`/roadmap?career=${topCareer.id}`);
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Unable to start roadmap.');
    } finally {
      setCreatingRoadmap(false);
    }
  }

  async function handleDashboardTaskToggle(taskId: string) {
    if (!activeRoadmap) return;
    setActionError(null);
    try {
      await toggleRoadmapTask(activeRoadmap.careerId, taskId);
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Unable to save task progress.');
    }
  }

  async function handleAICompare() {
    if (comparedCareers.length < 2 || compareAILoading) return;
    setCompareAILoading(true);
    setCompareAIError(null);
    try {
      const res = await requestAICareerComparison({
        careerIds: comparedCareers.map((c) => c.id),
        studentContext: {
          displayName,
          interests: survey?.interests ?? [],
          hobbies: survey?.hobbies ?? [],
          subjects: survey?.subjects ?? [],
          skills: survey?.skills ?? [],
          weeklyHours: survey?.weeklyHours ?? 6,
          learningStyle: survey?.learningStyle ?? 'Hands-on Projects',
        },
      });
      setCompareAINotes(res.comparisonNotes);
      setCompareAICitations(res.citations);
    } catch (err) {
      setCompareAIError(err instanceof Error ? err.message : 'Unable to run AI career comparison.');
    } finally {
      setCompareAILoading(false);
    }
  }

  const displayName = profile?.displayName || user?.displayName || 'Reader';
  const headline = buildPersonalizedEditorialHeadline(survey);

  // Only show sign-in gate if neither signed in NOR guest survey completed
  if (authReady && !user && !survey) {
    return (
      <GazetteLayout editionSection="Personal Edition">
        <PageTransition>
          <div className="broadsheet-sheet p-8 sm:p-12 text-center max-w-2xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C53A13] dark:text-[#EB6842] mb-3">
              Personal Edition
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#151412] dark:text-[#F4EFE6] mb-4">
              Start Your Discovery Survey or Sign In
            </h1>
            <p className="text-sm sm:text-base text-[#3F3D39] dark:text-[#D5CEC2] leading-relaxed mb-6">
              Complete the seven-step discovery survey to personalize your newspaper dashboard, or sign in to restore a previously saved edition.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/survey"
                className="min-h-[44px] inline-flex items-center px-6 py-3 bg-[#C53A13] text-white text-sm font-bold hover:bg-[#A9300E] transition-colors"
              >
                Start 7-Step Survey
              </Link>
              <Link
                to="/login?next=/dashboard"
                className="min-h-[44px] inline-flex items-center px-6 py-3 border border-[#151412] dark:border-[#DED6C8] bg-[#FFFDF8] dark:bg-[#181512] text-[#151412] dark:text-[#F4EFE6] text-sm font-bold hover:bg-[#151412] hover:text-white dark:hover:bg-[#F4EFE6] dark:hover:text-[#151412] transition-colors"
              >
                Sign In to Saved Account
              </Link>
            </div>
          </div>
        </PageTransition>
      </GazetteLayout>
    );
  }

  return (
    <GazetteLayout editionSection="Your Personal Edition">
      <PageTransition>
        <div className="space-y-8 sm:space-y-12">

          {/* A + B: Personalized Broadsheet Lead Editorial */}
          <section className="broadsheet-sheet p-4 sm:p-8 lg:p-10">
            <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3 border-b border-[#D6CFC1] dark:border-[#38322B] pb-3.5 sm:pb-4 mb-5 sm:mb-6 text-xs text-[#5C574E] dark:text-[#A89F91]">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-bold uppercase tracking-[0.14em] text-[#C53A13] dark:text-[#EB6842]">
                  Front Page Editorial
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  {getGreeting()}, <strong className="text-[#151412] dark:text-[#F4EFE6]">{displayName}</strong>
                </span>
              </div>
              <Link
                to="/survey"
                className="font-semibold text-[#151412] dark:text-[#F4EFE6] hover:text-[#C53A13] dark:hover:text-[#EB6842] underline underline-offset-4 py-1"
              >
                {survey ? 'Refine Survey Answers' : 'Complete 7-Step Survey'}
              </Link>
            </div>

            {dataError && (
              <div
                role="alert"
                className="mb-5 border border-[#C53A13] dark:border-[#E0532B] bg-[#FFF5F2] dark:bg-[#2E1813] px-4 py-3 text-xs text-[#8E2508] dark:text-[#FCA58B]"
              >
                {dataError}
              </div>
            )}

            {actionError && (
              <div
                role="alert"
                className="mb-5 border border-[#C53A13] dark:border-[#E0532B] bg-[#FFF5F2] dark:bg-[#2E1813] px-4 py-3 text-xs text-[#8E2508] dark:text-[#FCA58B]"
              >
                {actionError}
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
              <div className="lg:col-span-8">
                <h1 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-bold text-[#151412] dark:text-[#F4EFE6] leading-[1.08] text-balance mb-3 sm:mb-4">
                  {headline}
                </h1>
                {dataLoading ? (
                  <p className="text-sm text-[#5C574E] dark:text-[#A89F91]">Loading your edition details...</p>
                ) : survey ? (
                  <p className="editorial-dropcap text-base text-[#3F3D39] dark:text-[#D5CEC2] leading-relaxed max-w-2xl">
                    Based on your survey responses—combining interests in{' '}
                    <strong className="text-[#151412] dark:text-[#F4EFE6]">
                      {survey.interests.join(', ') || 'technology & creativity'}
                    </strong>
                    , favourite subjects like{' '}
                    <strong className="text-[#151412] dark:text-[#F4EFE6]">
                      {survey.subjects.join(', ') || 'applied problem-solving'}
                    </strong>
                    , and{' '}
                    <strong className="text-[#151412] dark:text-[#F4EFE6] tabular-nums">
                      {survey.weeklyHours} hrs/week
                    </strong>{' '}
                    for {survey.learningStyle.toLowerCase()}—today’s issue highlights fields where you can start experimenting right away.
                  </p>
                ) : (
                  <div className="space-y-4">
                    <p className="text-base text-[#3F3D39] dark:text-[#D5CEC2] leading-relaxed max-w-2xl">
                      You have not completed your 7-step discovery survey yet. Take the survey now to personalize every career dossier and roadmap.
                    </p>
                    <Link
                      to="/survey"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#C53A13] text-white text-xs font-bold uppercase tracking-[0.12em] hover:bg-[#A9300E] transition-colors"
                    >
                      Take 7-Step Discovery Survey
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                )}
              </div>

              <aside className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-[#D6CFC1] dark:border-[#38322B] pt-5 lg:pt-0 lg:pl-6 space-y-3 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <ProfileSealBadge
                      displayName={displayName}
                      avatarIcon={profile?.avatarIcon}
                      frameStyle={profile?.frameStyle}
                      accentColor={profile?.accentColor}
                      size="sm"
                    />
                    <div className="min-w-0">
                      <p className="font-bold uppercase tracking-[0.14em] text-[#5C574E] dark:text-[#A89F91]">
                        Reader Snapshot
                      </p>
                      {profile?.cohortLabel && (
                        <p className="text-[11px] font-mono text-[#151412] dark:text-[#F4EFE6]">
                          {profile.cohortLabel}
                        </p>
                      )}
                    </div>
                  </div>
                  <Link to="/profile" className="text-[#C53A13] dark:text-[#EB6842] font-semibold hover:underline shrink-0">
                    Customize
                  </Link>
                </div>
                {profile?.personalMotto && (
                  <p className="font-serif italic text-xs text-[#3F3D39] dark:text-[#D5CEC2] border-y border-[#EAE2D2] dark:border-[#2E2924] py-2">
                    “{profile.personalMotto}”
                  </p>
                )}
                <dl className="space-y-2.5">
                  <div>
                    <dt className="text-[#5C574E] dark:text-[#A89F91]">Dream Direction</dt>
                    <dd className="font-semibold text-[#151412] dark:text-[#F4EFE6] mt-0.5">
                      {survey?.dreamCareer || 'Open to Exploration'}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#5C574E] dark:text-[#A89F91]">Work Preferences</dt>
                    <dd className="font-semibold text-[#151412] dark:text-[#F4EFE6] mt-0.5">
                      {survey?.workPreferences?.join(' · ') || 'Not set yet'}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#5C574E] dark:text-[#A89F91]">Weekly Availability</dt>
                    <dd className="font-mono font-semibold text-[#151412] dark:text-[#F4EFE6] mt-0.5 tabular-nums">
                      {survey
                        ? `${survey.weeklyHours} hrs / week · ${survey.learningStyle}`
                        : 'Default 6 hrs / week'}
                    </dd>
                  </div>
                </dl>
              </aside>
            </div>

            {/* Multi-Column "MY INTERESTS" Broadsheet Strip (reference-inspired vertical newspaper columns) */}
            <div className="mt-7 pt-6 border-t-2 border-[#151412] dark:border-[#DED6C8]">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                <div>
                  <h2 className="font-serif text-lg sm:text-xl font-extrabold uppercase tracking-tight text-[#151412] dark:text-[#F4EFE6]">
                    My Interests &amp; Fit Tracks
                  </h2>
                  <p className="text-xs text-[#5C574E] dark:text-[#A89F91]">
                    Jump directly from your curiosity pillars to matching career dossiers.
                  </p>
                </div>
                <Link
                  to="/interests"
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#C53A13] dark:text-[#EB6842] hover:underline whitespace-nowrap"
                >
                  Open Interest Atlas
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {[
                  {
                    pillar: survey?.interests[0] || 'Coding & Design',
                    activeHighlight: true,
                    tracks: recommendations.slice(0, 3).map((r) => ({ id: r.career.id, title: r.career.title })),
                  },
                  {
                    pillar: survey?.interests[1] || 'AI & Data Science',
                    activeHighlight: true,
                    tracks: [
                      { id: 'ai-machine-learning', title: 'AI / Machine Learning' },
                      { id: 'data-science', title: 'Data Science' },
                      { id: 'cybersecurity', title: 'Cybersecurity' },
                    ],
                  },
                  {
                    pillar: survey?.interests[2] || 'Science & Biohealth',
                    activeHighlight: false,
                    tracks: [
                      { id: 'biomedical-engineering', title: 'Biomedical Engineering' },
                      { id: 'environmental-climate-science', title: 'Climate Science' },
                      { id: 'aerospace-mechanical', title: 'Aerospace & Mech' },
                    ],
                  },
                  {
                    pillar: survey?.interests[3] || 'Civic, Media & Strategy',
                    activeHighlight: false,
                    tracks: [
                      { id: 'investigative-journalism', title: 'Journalism & Media' },
                      { id: 'law-public-policy', title: 'Law & Public Policy' },
                      { id: 'financial-analysis', title: 'Financial Analysis' },
                    ],
                  },
                ].map((col, colIdx) => (
                  <div key={`${col.pillar}-${colIdx}`} className="space-y-2">
                    <div
                      className={`px-3 py-2 border-[1.5px] font-serif text-sm font-bold truncate ${
                        col.activeHighlight
                          ? 'border-[#C53A13] bg-[#FFFDF8] dark:bg-[#221E1A] text-[#151412] dark:text-[#F4EFE6]'
                          : 'border-[#151412] dark:border-[#DED6C8] bg-[#FFFDF8] dark:bg-[#221E1A] text-[#151412] dark:text-[#F4EFE6]'
                      }`}
                    >
                      {col.pillar}
                    </div>
                    <ul className="space-y-1.5">
                      {col.tracks.map((track) => (
                        <li key={track.id}>
                          <Link
                            to={`/careers/${track.id}`}
                            className="block px-3 py-1.5 border border-[#D6CFC1] dark:border-[#38322B] bg-[#FFFDF8] dark:bg-[#1A1714] text-xs font-medium text-[#3F3D39] dark:text-[#D5CEC2] hover:border-[#C53A13] hover:text-[#C53A13] dark:hover:border-[#EB6842] dark:hover:text-[#EB6842] transition-colors truncate"
                          >
                            {track.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* G: Career Discovery News Ticker */}
          <CareerTicker />

          {/* Career Map & Study Progress */}
          <CareerMapProgress
            hasSurvey={Boolean(survey)}
            topCareer={topCareer}
            savedCount={savedCareers.length}
            activeRoadmap={activeRoadmap}
            activeRoadmapCareer={activeRoadmapCareer}
            scaledWeeks={scaledWeeks}
            weeklyHours={activeRoadmap?.weeklyHours ?? survey?.weeklyHours ?? 6}
          />

          {/* Sketched Field Pioneers & Inspiring Roles */}
          <FieldPioneersSection recommendations={recommendations} />

          {/* C: Recommended Career Paths (with 3D page-flip expansion across all careers) */}
          <section aria-labelledby="recommended-careers-heading">
            <div className="flex flex-wrap items-center justify-between gap-4 border border-[#D6CFC1] dark:border-[#38322B] border-b-2 border-b-[#151412] dark:border-b-[#DED6C8] bg-[#FBF8F1]/95 dark:bg-[#1C1916]/95 px-4 sm:px-6 py-4 mb-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C53A13] dark:text-[#EB6842] mb-1">
                  Curated Sample Career Dossiers ({CAREER_PATHS.length} Available)
                </p>
                <h2
                  id="recommended-careers-heading"
                  className="font-serif text-2xl sm:text-3xl font-bold text-[#151412] dark:text-[#F4EFE6]"
                >
                  {showAllCareers ? `All ${CAREER_PATHS.length} Career Paths` : 'Top Recommended Career Paths'}
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                <button
                  type="button"
                  onClick={() => setShowAllCareers((prev) => !prev)}
                  className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 border border-[#151412] dark:border-[#DED6C8] bg-[#FFFDF8] dark:bg-[#221E1A] text-xs font-bold uppercase tracking-[0.12em] text-[#151412] dark:text-[#F4EFE6] hover:bg-[#151412] hover:text-white dark:hover:bg-[#F4EFE6] dark:hover:text-[#151412] transition-colors"
                >
                  <Layers className="w-3.5 h-3.5" />
                  {showAllCareers ? 'Show Top 6 Matches' : `View All ${CAREER_PATHS.length} Paths`}
                </button>
                <Link
                  to="/careers"
                  className="min-h-[42px] inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#151412] dark:text-[#F4EFE6] hover:text-[#C53A13] dark:hover:text-[#EB6842] transition-colors"
                >
                  Career Directory
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <PageFlipBlock flipKey={showAllCareers ? 'all-12' : 'top-6'}>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                {displayedRecommendations.map((rec) => (
                  <CareerCard
                    key={rec.career.id}
                    recommendation={rec}
                    isSaved={savedSet.has(rec.career.id)}
                    isCompared={compareIds.includes(rec.career.id)}
                    onToggleSave={handleToggleSave}
                    onToggleCompare={handleToggleCompare}
                  />
                ))}
              </div>
            </PageFlipBlock>
          </section>

          {/* D: Side-by-Side Career Comparison */}
          <section aria-labelledby="comparison-heading" className="broadsheet-card p-4 sm:p-6 lg:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4 border-b border-[#D6CFC1] dark:border-[#38322B] pb-4 mb-5 sm:mb-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C53A13] dark:text-[#EB6842] mb-1">
                  Comparative Ledger
                </p>
                <h2 id="comparison-heading" className="font-serif text-2xl sm:text-3xl font-bold text-[#151412] dark:text-[#F4EFE6]">
                  Compare Career Paths
                </h2>
              </div>
              <p className="text-xs text-[#5C574E] dark:text-[#A89F91]">
                Toggle “Compare” on up to 3 cards above ({comparedCareers.length} selected)
              </p>
            </div>

            <PageFlipBlock flipKey={compareIds.join('-')} axis="vertical">
              {/* Mobile stacked comparison cards */}
              <div className="md:hidden space-y-4">
                {comparedCareers.map((c) => (
                  <article key={c.id} className="border border-[#D6CFC1] dark:border-[#38322B] bg-[#FBF8F1] dark:bg-[#1C1916] p-4 space-y-3">
                    <h3 className="font-serif text-xl font-bold text-[#151412] dark:text-[#F4EFE6] border-b border-[#D6CFC1] dark:border-[#38322B] pb-2">
                      <Link to={`/careers/${c.id}`} className="hover:text-[#C53A13] dark:hover:text-[#EB6842]">
                        {c.title}
                      </Link>
                    </h3>
                    <dl className="space-y-2.5 text-sm">
                      <div>
                        <dt className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#5C574E] dark:text-[#A89F91]">
                          Relevant Interests
                        </dt>
                        <dd className="text-[#151412] dark:text-[#F4EFE6] mt-0.5">{c.relevantInterests.join(' · ')}</dd>
                      </div>
                      <div>
                        <dt className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#5C574E] dark:text-[#A89F91]">
                          Starter Skills
                        </dt>
                        <dd className="text-[#3F3D39] dark:text-[#D5CEC2] mt-0.5">{c.starterSkills.join(', ')}</dd>
                      </div>
                      <div>
                        <dt className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#5C574E] dark:text-[#A89F91]">
                          Learning Approach
                        </dt>
                        <dd className="text-[#3F3D39] dark:text-[#D5CEC2] mt-0.5 leading-relaxed">
                          {c.learningRequirements}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#5C574E] dark:text-[#A89F91]">
                          Beginner Projects
                        </dt>
                        <dd className="text-[#3F3D39] dark:text-[#D5CEC2] mt-0.5">
                          <ul className="space-y-1 list-disc list-inside">
                            {c.beginnerProjects.slice(0, 2).map((p) => (
                              <li key={p.title}>{p.title}</li>
                            ))}
                          </ul>
                        </dd>
                      </div>
                    </dl>
                  </article>
                ))}
              </div>

              {/* Tablet & Desktop comparative table */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b-2 border-[#151412] dark:border-[#DED6C8]">
                      <th className="py-3 pr-4 text-xs font-bold uppercase tracking-[0.12em] text-[#5C574E] dark:text-[#A89F91] w-36 lg:w-44">
                        Dimension
                      </th>
                      {comparedCareers.map((c) => (
                        <th key={c.id} className="py-3 px-3 lg:px-4 font-serif text-base lg:text-lg font-bold text-[#151412] dark:text-[#F4EFE6]">
                          <Link to={`/careers/${c.id}`} className="hover:text-[#C53A13] dark:hover:text-[#EB6842] transition-colors">
                            {c.title}
                          </Link>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EAE2D2] dark:divide-[#2E2924] text-sm">
                    <tr>
                      <th className="py-4 pr-4 font-semibold text-xs uppercase tracking-[0.1em] text-[#5C574E] dark:text-[#A89F91] align-top">
                        Relevant Interests
                      </th>
                      {comparedCareers.map((c) => (
                        <td key={c.id} className="py-4 px-3 lg:px-4 text-[#151412] dark:text-[#F4EFE6] align-top">
                          {c.relevantInterests.join(' · ')}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <th className="py-4 pr-4 font-semibold text-xs uppercase tracking-[0.1em] text-[#5C574E] dark:text-[#A89F91] align-top">
                        Starter Skills
                      </th>
                      {comparedCareers.map((c) => (
                        <td key={c.id} className="py-4 px-3 lg:px-4 text-[#3F3D39] dark:text-[#D5CEC2] align-top">
                          {c.starterSkills.join(', ')}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <th className="py-4 pr-4 font-semibold text-xs uppercase tracking-[0.1em] text-[#5C574E] dark:text-[#A89F91] align-top">
                        Learning Approach
                      </th>
                      {comparedCareers.map((c) => (
                        <td key={c.id} className="py-4 px-3 lg:px-4 text-[#3F3D39] dark:text-[#D5CEC2] align-top leading-relaxed">
                          {c.learningRequirements}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <th className="py-4 pr-4 font-semibold text-xs uppercase tracking-[0.1em] text-[#5C574E] dark:text-[#A89F91] align-top">
                        Beginner Projects
                      </th>
                      {comparedCareers.map((c) => (
                        <td key={c.id} className="py-4 px-3 lg:px-4 text-[#3F3D39] dark:text-[#D5CEC2] align-top">
                          <ul className="space-y-1.5 list-disc list-inside">
                            {c.beginnerProjects.slice(0, 2).map((p) => (
                              <li key={p.title}>{p.title}</li>
                            ))}
                          </ul>
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </PageFlipBlock>

            <div className="mt-5 pt-5 border-t border-[#D6CFC1] dark:border-[#38322B] space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-[#5C574E] dark:text-[#A89F91]">
                  Want tailored trade-offs across these {comparedCareers.length} selected paths?
                </p>
                <button
                  type="button"
                  onClick={() => void handleAICompare()}
                  disabled={comparedCareers.length < 2 || compareAILoading}
                  className="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 bg-[#151412] dark:bg-[#F4EFE6] text-white dark:text-[#151412] text-xs font-bold uppercase tracking-[0.12em] hover:bg-[#C53A13] dark:hover:bg-[#E0532B] dark:hover:text-white disabled:opacity-50 transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  {compareAILoading ? 'Comparing Paths...' : 'Compare with AI Desk'}
                </button>
              </div>

              {compareAIError && (
                <p
                  role="alert"
                  className="border border-[#C53A13] dark:border-[#E0532B] bg-[#FFF5F2] dark:bg-[#2E1813] p-3 text-xs text-[#8E2508] dark:text-[#FCA58B]"
                >
                  {compareAIError}
                </p>
              )}

              {compareAINotes && (
                <div className="border border-[#D6CFC1] dark:border-[#38322B] bg-[#FBF8F1] dark:bg-[#181512] p-4 space-y-2.5">
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#C53A13] dark:text-[#EB6842]">
                    AI Comparative Notes
                  </p>
                  <p className="text-sm text-[#151412] dark:text-[#F4EFE6] leading-relaxed whitespace-pre-line">
                    {compareAINotes}
                  </p>
                  {compareAICitations.length > 0 && (
                    <div className="pt-2 border-t border-[#EAE2D2] dark:border-[#2E2924] flex flex-wrap gap-3">
                      {compareAICitations.slice(0, 4).map((c) => (
                        <a
                          key={c.url}
                          href={c.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#C53A13] dark:text-[#EB6842] hover:underline"
                        >
                          {c.title}
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </section>

          {/* E + F: Four-Week Roadmap Snapshot & Skill Gap Section */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
            <section
              aria-labelledby="roadmap-snapshot-heading"
              className="lg:col-span-7 broadsheet-card p-4 sm:p-6 lg:p-8 flex flex-col justify-between gap-6"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D6CFC1] dark:border-[#38322B] pb-4 mb-5">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C53A13] dark:text-[#EB6842] mb-1">
                      Four-Week Exploration Edition
                    </p>
                    <h2
                      id="roadmap-snapshot-heading"
                      className="font-serif text-2xl sm:text-3xl font-bold text-[#151412] dark:text-[#F4EFE6]"
                    >
                      {activeRoadmap
                        ? `${activeRoadmap.careerTitle} Plan`
                        : `Preview: ${topCareer.title} Plan`}
                    </h2>
                  </div>
                  <Link
                    to="/roadmap"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#151412] dark:text-[#F4EFE6] hover:text-[#C53A13] dark:hover:text-[#EB6842]"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    Full 4-Week Edition
                  </Link>
                </div>

                {activeRoadmap ? (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs text-[#5C574E] dark:text-[#A89F91]">
                      <span>
                        Week 1 Focus: <strong className="text-[#151412] dark:text-[#F4EFE6]">{scaledWeeks[0]?.headline}</strong>
                      </span>
                      <span className="font-mono font-semibold text-[#151412] dark:text-[#F4EFE6] tabular-nums">
                        {activeCompletedCount}/{totalRoadmapTasks} completed
                      </span>
                    </div>

                    {scaledWeeks[0]?.tasks.length ? (
                      <ul className="divide-y divide-[#EAE2D2] dark:divide-[#2E2924] border-y border-[#EAE2D2] dark:border-[#2E2924]">
                        {scaledWeeks[0].tasks.map((task) => {
                          const done = activeRoadmap.completedTaskIds.includes(task.id);
                          return (
                            <li key={task.id} className="py-3">
                              <button
                                type="button"
                                onClick={() => void handleDashboardTaskToggle(task.id)}
                                className="w-full text-left flex items-start gap-3 group"
                              >
                                <span className="mt-0.5 text-[#C53A13] dark:text-[#EB6842]">
                                  {done ? (
                                    <CheckSquare className="w-4 h-4" />
                                  ) : (
                                    <Square className="w-4 h-4 text-[#5C574E] dark:text-[#A89F91] group-hover:text-[#C53A13] dark:group-hover:text-[#EB6842]" />
                                  )}
                                </span>
                                <span
                                  className={`text-sm font-medium ${
                                    done
                                      ? 'line-through text-[#5C574E] dark:text-[#8E8577]'
                                      : 'text-[#151412] dark:text-[#F4EFE6]'
                                  }`}
                                >
                                  {task.title}
                                </span>
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    ) : (
                      <p className="border-y border-[#EAE2D2] dark:border-[#2E2924] py-4 text-xs text-[#5C574E] dark:text-[#A89F91]">
                        No Week 1 tasks scheduled yet. Open your{' '}
                        <Link
                          to={`/roadmap?career=${activeRoadmap.careerId}`}
                          className="font-semibold text-[#C53A13] dark:text-[#EB6842] underline"
                        >
                          Full 4-Week Edition
                        </Link>{' '}
                        to add custom tasks.
                      </p>
                    )}
                  </div>
                ) : (
                  <div className="space-y-4">
                    <p className="text-sm text-[#3F3D39] dark:text-[#D5CEC2] leading-relaxed">
                      Turn your top recommendation into a structured four-week study plan paced at{' '}
                      <strong className="font-mono tabular-nums text-[#151412] dark:text-[#F4EFE6]">
                        {survey?.weeklyHours ?? 6} hrs/week
                      </strong>
                      .
                    </p>
                    <button
                      type="button"
                      onClick={handleStartTopRoadmap}
                      disabled={creatingRoadmap}
                      className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 bg-[#C53A13] text-white text-xs font-bold uppercase tracking-[0.12em] hover:bg-[#A9300E] disabled:opacity-60 transition-colors"
                    >
                      <BookOpen className="w-4 h-4" />
                      {creatingRoadmap
                        ? 'Generating Plan...'
                        : `Start ${topCareer.title} 4-Week Plan`}
                    </button>
                  </div>
                )}
              </div>

              <p className="text-xs font-medium text-[#5C574E] dark:text-[#A89F91] border-t border-[#EAE2D2] dark:border-[#2E2924] pt-3">
                YOUR EDUCATIONAL EXPLORATION, NOT A JOB PROMISE.
              </p>
            </section>

            {/* F: Skill Gap Section (flips in 3D when changing Focus Path) */}
            <section
              aria-labelledby="skill-gap-heading"
              className="lg:col-span-5 broadsheet-card p-4 sm:p-6 lg:p-8 flex flex-col justify-between gap-5"
            >
              <div>
                <div className="border-b border-[#D6CFC1] dark:border-[#38322B] pb-4 mb-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C53A13] dark:text-[#EB6842] mb-1">
                    Skill Ledger
                  </p>
                  <h2 id="skill-gap-heading" className="font-serif text-2xl font-bold text-[#151412] dark:text-[#F4EFE6] mb-3">
                    Skills You Have vs. Next to Explore
                  </h2>
                  <label htmlFor="skill-gap-select" className="sr-only">
                    Select career path for skill gap comparison
                  </label>
                  <select
                    id="skill-gap-select"
                    value={skillFocusCareer.id}
                    onChange={(e) => setSkillFocusId(e.target.value)}
                    className="w-full min-h-[44px] px-3 py-2 border border-[#151412] dark:border-[#DED6C8] bg-[#FFFDF8] dark:bg-[#181512] text-base sm:text-xs font-semibold text-[#151412] dark:text-[#F4EFE6]"
                  >
                    {CAREER_PATHS.map((c) => (
                      <option key={c.id} value={c.id}>
                        Focus Path: {c.title}
                      </option>
                    ))}
                  </select>
                </div>

                <PageFlipBlock flipKey={skillFocusCareer.id}>
                  <div className="space-y-5">
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#151412] dark:text-[#F4EFE6] mb-2">
                        Skills You Already Checked
                      </h3>
                      {skillGap.existing.length > 0 ? (
                        <ul className="space-y-1.5 text-sm text-[#3F3D39] dark:text-[#D5CEC2]">
                          {skillGap.existing.map((s) => (
                            <li key={s} className="flex items-center gap-2">
                              <span aria-hidden="true" className="text-[#C53A13] dark:text-[#EB6842] font-bold">
                                ✓
                              </span>
                              <span>{s}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-xs text-[#5C574E] dark:text-[#A89F91] italic">
                          No prior skills checked yet—every beginner starts from curiosity.
                        </p>
                      )}
                    </div>

                    <div className="border-t border-[#EAE2D2] dark:border-[#2E2924] pt-4">
                      <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#C53A13] dark:text-[#EB6842] mb-2">
                        Skills to Explore Next
                      </h3>
                      <ul className="space-y-1.5 text-sm text-[#151412] dark:text-[#F4EFE6]">
                        {skillGap.exploreNext.slice(0, 5).map((s) => (
                          <li key={s} className="flex items-start gap-2">
                            <Compass className="w-3.5 h-3.5 text-[#5C574E] dark:text-[#A89F91] shrink-0 mt-1" />
                            <span>{s}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </PageFlipBlock>
              </div>
            </section>
          </div>

          {/* H: AI Career Assistant */}
          <CareerAssistantPanel
            displayName={displayName}
            survey={survey}
            recommendations={recommendations}
            activeRoadmap={activeRoadmap}
            totalRoadmapTasks={totalRoadmapTasks}
          />
        </div>
      </PageTransition>
    </GazetteLayout>
  );
}
