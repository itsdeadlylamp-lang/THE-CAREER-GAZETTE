import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Compass, Layers, RotateCcw, SlidersHorizontal, Sparkles } from 'lucide-react';
import { GazetteLayout } from '../layouts/GazetteLayout';
import { PageTransition } from '../components/PageTransition';
import { PageFlipBlock } from '../components/PageFlipBlock';
import { computeFitPercent } from '../components/CareerCard';
import { CAREER_PATHS, INTEREST_OPTIONS, computeRecommendations } from '../data/careers';
import { useAuth } from '../hooks/useAuth';
import type { CareerSurvey } from '../types/gazette';

interface InterdisciplinaryCluster {
  id: string;
  title: string;
  formula: string;
  interestIds: string[];
  areas: string[];
  careerIds: string[];
}

const INTERDISCIPLINARY_CLUSTERS: InterdisciplinaryCluster[] = [
  {
    id: 'code-visual',
    title: 'Visual Craft + Engineering',
    formula: 'Design + Coding + Gaming',
    interestIds: ['Design', 'Coding', 'Gaming'],
    areas: [
      'Interactive web interfaces & editorial tools',
      'Design systems & accessible component libraries',
      'Game mechanics, shaders, and playful simulations',
    ],
    careerIds: ['frontend-development', 'ui-ux-design', 'game-design'],
  },
  {
    id: 'bio-hardware',
    title: 'Health + Applied Engineering',
    formula: 'Medicine + Engineering + Hardware',
    interestIds: ['Medicine', 'Engineering', 'Hardware'],
    areas: [
      'Wearable health sensors & diagnostic instruments',
      'Prosthetics, rehabilitation robotics, and assistive devices',
      'Medical signal analysis & imaging pipelines',
    ],
    careerIds: ['biomedical-engineering', 'robotics-embedded'],
  },
  {
    id: 'space-climate',
    title: 'Built Environment + Earth Systems',
    formula: 'Architecture + Climate + Engineering',
    interestIds: ['Architecture', 'Climate', 'Engineering'],
    areas: [
      'Net-zero civic buildings & passive solar design',
      'Urban heat-island & watershed resilience mapping',
      'Transit-oriented neighborhood planning & GIS',
    ],
    careerIds: ['architecture-urban-design', 'environmental-climate-science', 'aerospace-mechanical'],
  },
  {
    id: 'civic-story',
    title: 'Civic Inquiry + Evidence',
    formula: 'Law + Media + Research',
    interestIds: ['Law', 'Media', 'Research'],
    areas: [
      'Investigative data journalism & accountability reporting',
      'Constitutional, technology, and AI governance policy',
      'Public-interest briefs and legislative research',
    ],
    careerIds: ['investigative-journalism', 'law-public-policy'],
  },
  {
    id: 'ai-markets',
    title: 'Intelligence + Quantitative Strategy',
    formula: 'AI + Data + Finance + Business',
    interestIds: ['AI', 'Data', 'Finance', 'Business'],
    areas: [
      'Forecasting, economic modeling, and valuation research',
      'Applied machine learning evaluation & product strategy',
      'Decision analytics & cloud-scale data pipelines',
    ],
    careerIds: ['ai-machine-learning', 'data-science', 'financial-analysis', 'product-management'],
  },
  {
    id: 'mind-learning',
    title: 'Human Behavior + Learning Craft',
    formula: 'Psychology + Education + Research',
    interestIds: ['Psychology', 'Education', 'Research'],
    areas: [
      'Cognitive & behavioral experiment design',
      'Curriculum engineering & interactive study guides',
      'User research and human-factors usability testing',
    ],
    careerIds: ['psychology-behavioral', 'education-learning-design', 'ui-ux-design'],
  },
];

export function InterestsPage() {
  const { survey } = useAuth();
  const savedInterests = useMemo(() => survey?.interests ?? [], [survey?.interests]);

  const [selectedInterests, setSelectedInterests] = useState<string[]>(() =>
    savedInterests.length > 0 ? savedInterests : ['Coding', 'Design', 'AI']
  );
  const [hasEditedLocally, setHasEditedLocally] = useState(false);

  useEffect(() => {
    if (!hasEditedLocally && savedInterests.length > 0) {
      setSelectedInterests(savedInterests);
    }
  }, [savedInterests, hasEditedLocally]);

  function toggleInterest(id: string) {
    setHasEditedLocally(true);
    setSelectedInterests((prev) => {
      if (prev.includes(id)) {
        return prev.length > 1 ? prev.filter((item) => item !== id) : prev;
      }
      if (prev.length >= 6) {
        return [...prev.slice(1), id];
      }
      return [...prev, id];
    });
  }

  function resetToSaved() {
    setHasEditedLocally(false);
    setSelectedInterests(savedInterests.length > 0 ? savedInterests : ['Coding', 'Design', 'AI']);
  }

  const exploratorySurvey: CareerSurvey = useMemo(
    () => ({
      userId: survey?.userId || 'explorer',
      interests: selectedInterests,
      hobbies: survey?.hobbies ?? [],
      subjects: survey?.subjects ?? [],
      skills: survey?.skills ?? [],
      experienceLevel: survey?.experienceLevel || 'Just Starting',
      dreamCareer: survey?.dreamCareer || '',
      workPreferences: survey?.workPreferences ?? [],
      weeklyHours: survey?.weeklyHours ?? 6,
      learningStyle: survey?.learningStyle ?? 'Hands-on Projects',
    }),
    [selectedInterests, survey]
  );

  const fitRecommendations = useMemo(() => {
    const recs = computeRecommendations(exploratorySurvey);
    // Prioritize paths that explicitly overlap the selected interests
    const selectedSet = new Set(selectedInterests);
    return [...recs]
      .sort((a, b) => {
        const aDirect = a.career.relevantInterests.filter((i) => selectedSet.has(i)).length;
        const bDirect = b.career.relevantInterests.filter((i) => selectedSet.has(i)).length;
        if (bDirect !== aDirect) return bDirect - aDirect;
        return b.matchScore - a.matchScore;
      })
      .slice(0, 6);
  }, [exploratorySurvey, selectedInterests]);

  const rankedClusters = useMemo(() => {
    const selectedSet = new Set(selectedInterests);
    return [...INTERDISCIPLINARY_CLUSTERS].sort((a, b) => {
      const aOverlap = a.interestIds.filter((id) => selectedSet.has(id)).length;
      const bOverlap = b.interestIds.filter((id) => selectedSet.has(id)).length;
      return bOverlap - aOverlap;
    });
  }, [selectedInterests]);

  const fitSignature = selectedInterests.slice().sort().join('-');

  return (
    <GazetteLayout editionSection="Curiosity & Field Mapping Desk">
      <PageTransition>
        <div className="space-y-8 sm:space-y-10">
          {/* Masthead Header */}
          <section className="broadsheet-sheet p-5 sm:p-8 lg:p-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 border-b border-[#D6CFC1] dark:border-[#38322B] pb-6 mb-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#C53A13] dark:text-[#EB6842] mb-2">
                  Interest-to-Field Atlas
                </p>
                <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#151412] dark:text-[#F4EFE6] leading-[1.08] text-balance">
                  AREAS &amp; CAREERS YOU COULD FIT FOR
                </h1>
                <p className="mt-3 text-sm sm:text-base text-[#3F3D39] dark:text-[#D5CEC2] leading-relaxed max-w-2xl">
                  Toggle any curiosity areas below to preview which specific career fields, sub-disciplines, and interdisciplinary roles fit that combination—without overwriting your saved survey.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                {hasEditedLocally && savedInterests.length > 0 && (
                  <button
                    type="button"
                    onClick={resetToSaved}
                    className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 border border-[#151412] dark:border-[#DED6C8] bg-[#FFFDF8] dark:bg-[#181512] text-xs font-bold uppercase tracking-[0.12em] text-[#151412] dark:text-[#F4EFE6] hover:bg-[#151412] hover:text-white dark:hover:bg-[#F4EFE6] dark:hover:text-[#151412] transition-colors whitespace-nowrap"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset to Saved
                  </button>
                )}
                <Link
                  to="/survey"
                  className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 bg-[#151412] dark:bg-[#F4EFE6] text-white dark:text-[#151412] text-xs font-bold uppercase tracking-[0.12em] hover:bg-[#C53A13] dark:hover:bg-[#E0532B] dark:hover:text-white transition-colors whitespace-nowrap"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  {survey ? 'Update Full 7-Step Survey' : 'Take 7-Step Survey'}
                </Link>
              </div>
            </div>

            {/* Interactive Interest Matrix */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#5C574E] dark:text-[#A89F91]">
                  Select Up to 6 Interests ({selectedInterests.length}/6 active)
                  {survey && !hasEditedLocally ? ' · Loaded from your saved profile' : ''}
                </p>
                {survey && (survey.hobbies.length > 0 || survey.subjects.length > 0) && (
                  <p className="text-xs text-[#5C574E] dark:text-[#A89F91]">
                    Also factoring saved hobbies &amp; subjects
                    {survey.subjects.length > 0 ? `: ${survey.subjects.slice(0, 3).join(' · ')}` : ''}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
                {INTEREST_OPTIONS.map((opt) => {
                  const active = selectedInterests.includes(opt.id);
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => toggleInterest(opt.id)}
                      aria-pressed={active}
                      className={`p-3 border text-left transition-colors flex flex-col justify-between min-h-[78px] ${
                        active
                          ? 'border-[#C53A13] dark:border-[#EB6842] bg-[#FFF5F2] dark:bg-[#2E1813] shadow-[2px_2px_0px_#C53A13]'
                          : 'border-[#D6CFC1] dark:border-[#38322B] bg-[#FFFDF8] dark:bg-[#221E1A] hover:border-[#151412] dark:hover:border-[#DED6C8]'
                      }`}
                    >
                      <span className="font-serif text-sm font-bold text-[#151412] dark:text-[#F4EFE6] leading-snug">
                        {opt.id}
                      </span>
                      <span className="text-[11px] text-[#5C574E] dark:text-[#A89F91] mt-1 line-clamp-2 leading-tight">
                        {opt.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Potential Fit Areas & Matched Careers */}
          <section aria-labelledby="fit-areas-heading">
            <div className="flex flex-wrap items-center justify-between gap-3 border border-[#D6CFC1] dark:border-[#38322B] border-b-2 border-b-[#151412] dark:border-b-[#DED6C8] bg-[#FBF8F1]/95 dark:bg-[#1C1916]/95 px-4 sm:px-6 py-4 mb-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C53A13] dark:text-[#EB6842] mb-1">
                  Mapped From: {selectedInterests.join(' · ')}
                </p>
                <h2
                  id="fit-areas-heading"
                  className="font-serif text-2xl sm:text-3xl font-bold text-[#151412] dark:text-[#F4EFE6]"
                >
                  Career Fields &amp; Specializations You Fit
                </h2>
              </div>
              <Link
                to="/careers"
                className="text-xs font-bold uppercase tracking-[0.12em] text-[#151412] dark:text-[#F4EFE6] hover:text-[#C53A13] dark:hover:text-[#EB6842] inline-flex items-center gap-1.5 whitespace-nowrap"
              >
                Browse All {CAREER_PATHS.length} Dossiers
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <PageFlipBlock flipKey={fitSignature}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                {fitRecommendations.map((rec, idx) => (
                  <article
                    key={rec.career.id}
                    className="broadsheet-card p-5 sm:p-6 flex flex-col justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3 border-b border-[#EAE2D2] dark:border-[#2E2924] pb-3 mb-3">
                        <div>
                          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#C53A13] dark:text-[#EB6842]">
                            Fit #{idx + 1} · {rec.career.sectionLabel}
                          </p>
                          <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#151412] dark:text-[#F4EFE6] mt-0.5">
                            <Link
                              to={`/careers/${rec.career.id}`}
                              className="hover:text-[#C53A13] dark:hover:text-[#EB6842] transition-colors"
                            >
                              {rec.career.title}
                            </Link>
                          </h3>
                        </div>
                        <span className="font-mono text-sm font-bold text-[#C53A13] dark:text-[#EB6842] tabular-nums shrink-0">
                          {computeFitPercent(rec)}% fit
                        </span>
                      </div>

                      <p className="text-sm text-[#3F3D39] dark:text-[#D5CEC2] leading-relaxed mb-4">
                        {rec.career.summary}
                      </p>

                      <div className="mb-4">
                        <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#5C574E] dark:text-[#A89F91] mb-2">
                          Specific Areas &amp; Roles in This Field
                        </p>
                        <ul className="space-y-1.5 text-xs sm:text-sm text-[#151412] dark:text-[#F4EFE6]">
                          {rec.career.typicalAreas.map((area) => (
                            <li key={area} className="flex items-start gap-2">
                              <Compass className="w-3.5 h-3.5 text-[#C53A13] dark:text-[#EB6842] shrink-0 mt-1" />
                              <span>{area}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <p className="text-xs text-[#5C574E] dark:text-[#A89F91]">
                        Matched signals: <strong className="text-[#151412] dark:text-[#F4EFE6]">{rec.matchedInterests.join(' · ') || rec.career.relevantInterests.join(' · ')}</strong>
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#EAE2D2] dark:border-[#2E2924] flex flex-wrap items-center justify-between gap-3">
                      <Link
                        to={`/careers/${rec.career.id}`}
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#151412] dark:text-[#F4EFE6] hover:text-[#C53A13] dark:hover:text-[#EB6842]"
                      >
                        Read Career Dossier
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <Link
                        to={`/roadmap?career=${rec.career.id}`}
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#C53A13] dark:text-[#EB6842] hover:underline"
                      >
                        <Calendar className="w-3.5 h-3.5" />
                        4-Week Plan
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </PageFlipBlock>
          </section>

          {/* Interdisciplinary Combinations */}
          <section aria-labelledby="clusters-heading" className="broadsheet-sheet p-5 sm:p-8">
            <div className="border-b border-[#D6CFC1] dark:border-[#38322B] pb-4 mb-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#C53A13] dark:text-[#EB6842] mb-1 inline-flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5" />
                  Cross-Field Combinations
                </p>
                <h2 id="clusters-heading" className="font-serif text-2xl sm:text-3xl font-bold text-[#151412] dark:text-[#F4EFE6]">
                  How Multiple Interests Combine Into Niche Fields
                </h2>
              </div>
              <span className="text-xs text-[#5C574E] dark:text-[#A89F91]">
                Ordered by overlap with your active curiosity mix
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {rankedClusters.map((cluster) => {
                const overlap = cluster.interestIds.filter((id) =>
                  selectedInterests.includes(id)
                );
                const linkedCareers = CAREER_PATHS.filter((c) =>
                  cluster.careerIds.includes(c.id)
                );
                return (
                  <article
                    key={cluster.id}
                    className={`border p-4 sm:p-5 flex flex-col justify-between gap-4 ${
                      overlap.length > 0
                        ? 'border-[#C53A13] dark:border-[#EB6842] bg-[#FFFDF8] dark:bg-[#221E1A]'
                        : 'border-[#D6CFC1] dark:border-[#38322B] bg-[#FBF8F1] dark:bg-[#1C1916]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#C53A13] dark:text-[#EB6842]">
                          {cluster.formula}
                        </span>
                        {overlap.length > 0 && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#151412] dark:text-[#F4EFE6]">
                            <Sparkles className="w-3 h-3 text-[#C53A13] dark:text-[#EB6842]" />
                            {overlap.length} match
                          </span>
                        )}
                      </div>
                      <h3 className="font-serif text-lg font-bold text-[#151412] dark:text-[#F4EFE6] mb-2.5">
                        {cluster.title}
                      </h3>
                      <ul className="space-y-1.5 text-xs text-[#3F3D39] dark:text-[#D5CEC2] list-disc list-inside">
                        {cluster.areas.map((area) => (
                          <li key={area}>{area}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-3 border-t border-[#EAE2D2] dark:border-[#2E2924] flex flex-wrap gap-x-3 gap-y-1.5">
                      {linkedCareers.map((c) => (
                        <Link
                          key={c.id}
                          to={`/careers/${c.id}`}
                          className="text-xs font-semibold text-[#151412] dark:text-[#F4EFE6] underline underline-offset-4 hover:text-[#C53A13] dark:hover:text-[#EB6842]"
                        >
                          {c.title}
                        </Link>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        </div>
      </PageTransition>
    </GazetteLayout>
  );
}
