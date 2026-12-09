import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Bookmark, Calendar, ExternalLink, MessageSquare, RefreshCw, Send } from 'lucide-react';
import { GazetteLayout } from '../layouts/GazetteLayout';
import { PageTransition } from '../components/PageTransition';
import { PageFlipBlock } from '../components/PageFlipBlock';
import { CareerArtwork } from '../components/CareerArtwork';
import { CAREER_PATHS, computeRecommendations } from '../data/careers';
import { askCareerAssistant } from '../services/api';
import {
  fetchCareerSources,
  fetchResearchJobStatus,
  triggerCareerResearch,
} from '../services/backendApi';
import { useAuth } from '../hooks/useAuth';
import type { AssistantCitation, CareerSourceRecord, ResearchJobStatus } from '../types/gazette';

export function CareerDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user, profile, survey, savedCareers, createOrLoadRoadmap, toggleBookmark } = useAuth();

  const [generating, setGenerating] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [aiOpen, setAiOpen] = useState(false);
  const [aiQuestion, setAiQuestion] = useState('');
  const [aiAnswer, setAiAnswer] = useState<string | null>(null);
  const [aiCitations, setAiCitations] = useState<AssistantCitation[]>([]);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [lastAiQuestion, setLastAiQuestion] = useState<string | null>(null);
  const [sources, setSources] = useState<CareerSourceRecord[]>([]);
  const [syncingSources, setSyncingSources] = useState(false);
  const [researchReport, setResearchReport] = useState<ResearchJobStatus | null>(null);

  const recommendations = useMemo(() => computeRecommendations(survey), [survey]);
  const rec = recommendations.find((r) => r.career.id === id);
  const career = rec?.career ?? CAREER_PATHS.find((c) => c.id === id);

  const isSaved = career ? savedCareers.some((s) => s.careerId === career.id) : false;

  if (!career) {
    return (
      <GazetteLayout editionSection="Archive">
        <PageTransition>
          <div className="broadsheet-sheet p-10 text-center max-w-xl mx-auto">
            <h1 className="font-serif text-3xl font-bold text-[#151412] dark:text-[#F4EFE6] mb-3">
              Article Not Found
            </h1>
            <p className="text-sm text-[#5C574E] dark:text-[#A89F91] mb-6">
              The requested career dossier could not be located in this edition.
            </p>
            <Link
              to="/careers"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#C53A13] text-white text-xs font-bold uppercase tracking-[0.12em] hover:bg-[#A9300E] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Career Paths
            </Link>
          </div>
        </PageTransition>
      </GazetteLayout>
    );
  }

  async function handleGenerateRoadmap() {
    if (!career) return;
    setGenerating(true);
    setErrorMsg(null);
    try {
      await createOrLoadRoadmap(career.id, career.title, survey?.weeklyHours ?? 6);
      navigate(`/roadmap?career=${career.id}`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to generate roadmap.');
    } finally {
      setGenerating(false);
    }
  }

  async function handleToggleSave() {
    if (!career) return;
    setErrorMsg(null);
    try {
      await toggleBookmark(career.id);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to save bookmark.');
    }
  }

  useEffect(() => {
    if (!career?.id) return;
    let active = true;
    fetchCareerSources(career.id)
      .then((list) => {
        if (active) setSources(list);
      })
      .catch(() => {
        if (active) setSources([]);
      });
    return () => {
      active = false;
    };
  }, [career?.id]);

  async function handleSyncSources() {
    if (!career || syncingSources) return;
    setSyncingSources(true);
    try {
      const started = await triggerCareerResearch({
        query: career.title,
        careerId: career.id,
      });
      setResearchReport(started);
      await new Promise((r) => setTimeout(r, 900));
      const polled = await fetchResearchJobStatus(started.id);
      setResearchReport(polled);
      const refreshed = await fetchCareerSources(career.id);
      setSources(refreshed);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to sync external career sources right now.');
    } finally {
      setSyncingSources(false);
    }
  }

  async function handleAskAboutCareer(questionText: string) {
    if (!career) return;
    const clean = questionText.trim();
    if (!clean || aiLoading) return;
    setAiLoading(true);
    setAiError(null);
    setLastAiQuestion(clean);
    try {
      const result = await askCareerAssistant({
        message: `Regarding ${career.title}: ${clean}`,
        history: [],
        useWebSearch: true,
        studentContext: {
          displayName: profile?.displayName || user?.displayName || undefined,
          interests: survey?.interests ?? [],
          hobbies: survey?.hobbies ?? [],
          subjects: survey?.subjects ?? [],
          skills: survey?.skills ?? [],
          experienceLevel: survey?.experienceLevel,
          dreamCareer: survey?.dreamCareer,
          workPreferences: survey?.workPreferences ?? [],
          weeklyHours: survey?.weeklyHours,
          learningStyle: survey?.learningStyle,
          recommendedCareers: [{ title: career.title, reasons: rec?.reasons ?? [] }],
        },
      });
      setAiAnswer(result.reply);
      setAiCitations(result.citations);
    } catch (err) {
      setAiError(err instanceof Error ? err.message : 'Unable to contact AI Career Desk.');
    } finally {
      setAiLoading(false);
    }
  }

  return (
    <GazetteLayout editionSection={career.sectionLabel}>
      <PageTransition>
        <div className="space-y-6 sm:space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4 border border-[#D6CFC1] dark:border-[#38322B] bg-[#FBF8F1]/95 dark:bg-[#1C1916]/95 px-4 py-3">
            <Link
              to="/careers"
              className="min-h-[40px] inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#151412] dark:text-[#F4EFE6] hover:text-[#C53A13] dark:hover:text-[#EB6842] transition-colors self-start md:self-auto"
            >
              <ArrowLeft className="w-4 h-4" />
              All Career Articles
            </Link>

            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3 w-full md:w-auto">
              <button
                type="button"
                onClick={() => setAiOpen((o) => !o)}
                aria-expanded={aiOpen}
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-3 sm:px-4 py-2 border border-[#151412] dark:border-[#DED6C8] bg-[#FFFDF8] dark:bg-[#221E1A] text-xs font-bold uppercase tracking-[0.1em] sm:tracking-[0.12em] text-[#151412] dark:text-[#F4EFE6] hover:bg-[#151412] hover:text-white dark:hover:bg-[#F4EFE6] dark:hover:text-[#151412] transition-colors whitespace-nowrap"
              >
                <MessageSquare className="w-3.5 h-3.5 shrink-0" />
                {aiOpen ? 'Close AI Desk' : 'Ask AI Advisor'}
              </button>

              <button
                type="button"
                onClick={handleToggleSave}
                aria-pressed={isSaved}
                className={`min-h-[44px] inline-flex items-center justify-center gap-2 px-3 sm:px-4 py-2 border text-xs font-bold uppercase tracking-[0.1em] sm:tracking-[0.12em] transition-colors whitespace-nowrap ${
                  isSaved
                    ? 'border-[#C53A13] bg-[#C53A13] text-white'
                    : 'border-[#151412] dark:border-[#DED6C8] bg-[#FFFDF8] dark:bg-[#221E1A] text-[#151412] dark:text-[#F4EFE6] hover:bg-[#151412] hover:text-white dark:hover:bg-[#F4EFE6] dark:hover:text-[#151412]'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5 shrink-0" />
                {isSaved ? 'Saved' : 'Save Article'}
              </button>

              <button
                type="button"
                onClick={handleGenerateRoadmap}
                disabled={generating}
                className="col-span-2 sm:col-span-1 min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#C53A13] text-white text-xs font-bold uppercase tracking-[0.12em] hover:bg-[#A9300E] disabled:opacity-60 transition-colors whitespace-nowrap"
              >
                <Calendar className="w-4 h-4 shrink-0" />
                {generating ? 'Building Roadmap...' : 'Generate 4-Week Roadmap'}
              </button>
            </div>
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="border border-[#C53A13] dark:border-[#E0532B] bg-[#FFF5F2] dark:bg-[#2E1813] px-4 py-3 text-xs text-[#8E2508] dark:text-[#FCA58B]"
            >
              {errorMsg}
            </div>
          )}

          {/* 3D Page-Flip Expandable AI Career Block */}
          <PageFlipBlock flipKey={aiOpen ? 'open' : 'closed'} axis="vertical">
            {aiOpen && (
              <section className="broadsheet-card p-4 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D6CFC1] dark:border-[#38322B] pb-3">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#C53A13] dark:text-[#EB6842]">
                      Editorial Inquiry · {career.title}
                    </p>
                    <h2 className="font-serif text-xl font-bold text-[#151412] dark:text-[#F4EFE6]">
                      Ask the AI Career Desk About This Path
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      void handleAskAboutCareer(
                        'How should a beginner start this week given my interests and skills?'
                      )
                    }
                    disabled={aiLoading}
                    className="min-h-[40px] px-3 py-1.5 border border-[#D6CFC1] dark:border-[#38322B] bg-[#FBF8F1] dark:bg-[#1C1916] text-xs font-semibold text-[#151412] dark:text-[#F4EFE6] hover:border-[#C53A13] dark:hover:border-[#EB6842]"
                  >
                    Suggest my first step
                  </button>
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    void handleAskAboutCareer(aiQuestion);
                  }}
                  className="flex flex-col sm:flex-row gap-2.5 sm:gap-3"
                >
                  <input
                    type="text"
                    value={aiQuestion}
                    onChange={(e) => setAiQuestion(e.target.value)}
                    placeholder={`Ask a specific question about ${career.title}...`}
                    className="flex-1 min-h-[44px] px-4 py-2.5 border border-[#151412] dark:border-[#DED6C8] bg-[#FFFDF8] dark:bg-[#181512] text-base sm:text-sm text-[#151412] dark:text-[#F4EFE6] placeholder:text-[#8B8376] dark:placeholder:text-[#787064]"
                  />
                  <button
                    type="submit"
                    disabled={aiLoading || !aiQuestion.trim()}
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#C53A13] text-white text-xs font-bold uppercase tracking-[0.12em] hover:bg-[#A9300E] disabled:opacity-50"
                  >
                    <Send className="w-3.5 h-3.5" />
                    {aiLoading ? 'Asking...' : 'Ask Desk'}
                  </button>
                </form>

                {aiError && (
                  <div
                    role="alert"
                    className="text-xs text-[#8E2508] dark:text-[#FCA58B] border border-[#C53A13] dark:border-[#E0532B] bg-[#FFF5F2] dark:bg-[#2E1813] p-3 flex flex-wrap items-center justify-between gap-2"
                  >
                    <span>{aiError}</span>
                    {lastAiQuestion && (
                      <button
                        type="button"
                        onClick={() => void handleAskAboutCareer(lastAiQuestion)}
                        disabled={aiLoading}
                        className="min-h-[34px] px-3 py-1 border border-[#C53A13] dark:border-[#EB6842] font-bold uppercase tracking-[0.1em] hover:bg-[#C53A13] hover:text-white transition-colors"
                      >
                        Retry
                      </button>
                    )}
                  </div>
                )}

                {aiAnswer && (
                  <div className="border border-[#D6CFC1] dark:border-[#38322B] bg-[#FBF8F1] dark:bg-[#181512] p-4 space-y-3">
                    <p className="text-sm text-[#151412] dark:text-[#F4EFE6] leading-relaxed whitespace-pre-line">
                      {aiAnswer}
                    </p>
                    {aiCitations.length > 0 && (
                      <div className="pt-2 border-t border-[#D6CFC1] dark:border-[#38322B]">
                        <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#5C574E] dark:text-[#A89F91] mb-1">
                          Citations
                        </p>
                        <ul className="space-y-1">
                          {aiCitations.map((c) => (
                            <li key={c.url}>
                              <a
                                href={c.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-xs font-medium text-[#C53A13] dark:text-[#EB6842] hover:underline"
                              >
                                {c.title || c.url}
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </section>
            )}
          </PageFlipBlock>

          {/* Main Broadsheet Article */}
          <article className="broadsheet-sheet p-4 sm:p-8 lg:p-10">
            <header className="border-b-2 border-[#151412] dark:border-[#DED6C8] pb-5 sm:pb-6 mb-6 sm:mb-8">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C574E] dark:text-[#A89F91] mb-2.5 sm:mb-3">
                <span className="font-bold uppercase tracking-[0.14em] text-[#C53A13] dark:text-[#EB6842]">
                  {career.sectionLabel}
                </span>
                <span aria-hidden="true">·</span>
                <span>{career.byline}</span>
              </div>
              <h1 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-bold text-[#151412] dark:text-[#F4EFE6] leading-tight text-balance mb-3 sm:mb-4">
                {career.title}
              </h1>
              <p className="text-base sm:text-xl text-[#3F3D39] dark:text-[#D5CEC2] leading-relaxed max-w-3xl">
                {career.summary}
              </p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-8">
                <figure>
                  <div className="aspect-[4/3] w-full overflow-hidden border border-[#151412] dark:border-[#DED6C8] bg-[#EFE9DC] dark:bg-[#1A1714]">
                    <CareerArtwork career={career} />
                  </div>
                  <figcaption className="mt-2 font-serif text-xs italic text-[#5C574E] dark:text-[#A89F91]">
                    {career.imageCaption}
                  </figcaption>
                </figure>

                <section>
                  <h2 className="font-serif text-2xl font-bold text-[#151412] dark:text-[#F4EFE6] mb-3">
                    Career Overview
                  </h2>
                  <p className="text-base text-[#3F3D39] dark:text-[#D5CEC2] leading-relaxed max-w-prose first-letter:text-5xl first-letter:font-serif first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-[#151412] dark:first-letter:text-[#F4EFE6]">
                    {career.overview}
                  </p>
                </section>

                <section className="border-t border-[#D6CFC1] dark:border-[#38322B] pt-6">
                  <h2 className="font-serif text-2xl font-bold text-[#151412] dark:text-[#F4EFE6] mb-3">
                    Beginner-Friendly Projects
                  </h2>
                  <div className="space-y-4">
                    {career.beginnerProjects.map((proj, idx) => (
                      <div key={proj.title} className="border border-[#D6CFC1] dark:border-[#38322B] bg-[#FFFDF8] dark:bg-[#221E1A] p-4">
                        <p className="font-mono text-xs text-[#C53A13] dark:text-[#EB6842] font-semibold mb-1">
                          Project 0{idx + 1}
                        </p>
                        <h3 className="font-serif text-lg font-bold text-[#151412] dark:text-[#F4EFE6] mb-1">
                          {proj.title}
                        </h3>
                        <p className="text-sm text-[#3F3D39] dark:text-[#D5CEC2] leading-relaxed">{proj.description}</p>
                      </div>
                    ))}
                  </div>
                </section>
              </div>

              <aside className="lg:col-span-5 space-y-6 border-t border-[#D6CFC1] dark:border-[#38322B] pt-6 lg:border-t-0 lg:pt-0 lg:border-l lg:pl-8">
                <section className="border border-[#151412] dark:border-[#DED6C8] bg-[#FFFDF8] dark:bg-[#221E1A] p-5">
                  <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#C53A13] dark:text-[#EB6842] mb-2">
                    Why This Fits Your Responses
                  </h2>
                  <ul className="space-y-2 text-sm text-[#151412] dark:text-[#F4EFE6] leading-relaxed">
                    {(rec?.reasons ?? []).map((reason) => (
                      <li key={reason}>• {reason}</li>
                    ))}
                  </ul>
                </section>

                <section className="border-b border-[#D6CFC1] dark:border-[#38322B] pb-5">
                  <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#5C574E] dark:text-[#A89F91] mb-2.5">
                    Typical Areas of Work
                  </h2>
                  <ul className="space-y-2 text-sm text-[#3F3D39] dark:text-[#D5CEC2]">
                    {career.typicalAreas.map((area) => (
                      <li key={area}>— {area}</li>
                    ))}
                  </ul>
                </section>

                <section className="border-b border-[#D6CFC1] dark:border-[#38322B] pb-5">
                  <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#5C574E] dark:text-[#A89F91] mb-2.5">
                    Starter Skills
                  </h2>
                  <p className="text-sm text-[#151412] dark:text-[#F4EFE6] leading-relaxed">
                    {career.starterSkills.join(' · ')}
                  </p>
                </section>

                <section className="border-b border-[#D6CFC1] dark:border-[#38322B] pb-5">
                  <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#5C574E] dark:text-[#A89F91] mb-2.5">
                    Tools &amp; Technologies
                  </h2>
                  <p className="text-sm text-[#151412] dark:text-[#F4EFE6] leading-relaxed">
                    {career.toolsAndTech.join(' · ')}
                  </p>
                </section>

                <section className="border-b border-[#D6CFC1] dark:border-[#38322B] pb-5">
                  <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#5C574E] dark:text-[#A89F91] mb-2.5">
                    Skills to Explore Next
                  </h2>
                  <ul className="space-y-2 text-sm text-[#3F3D39] dark:text-[#D5CEC2]">
                    {career.skillsToExploreNext.map((skill) => (
                      <li key={skill}>• {skill}</li>
                    ))}
                  </ul>
                </section>

                <section className="border-b border-[#D6CFC1] dark:border-[#38322B] pb-5 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#5C574E] dark:text-[#A89F91]">
                      Verified Career Sources
                    </h2>
                    <button
                      type="button"
                      onClick={() => void handleSyncSources()}
                      disabled={syncingSources}
                      className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-[0.1em] text-[#C53A13] dark:text-[#EB6842] hover:underline disabled:opacity-50"
                    >
                      <RefreshCw className={`w-3 h-3 ${syncingSources ? 'animate-spin' : ''}`} />
                      {syncingSources ? 'Syncing...' : 'Sync ESCO / O*NET'}
                    </button>
                  </div>

                  {sources.length > 0 ? (
                    <ul className="space-y-2">
                      {sources.map((src) => (
                        <li
                          key={src.sourceUrl}
                          className="text-xs border border-[#EAE2D2] dark:border-[#2E2924] bg-[#FBF8F1] dark:bg-[#1C1916] p-2.5 space-y-1"
                        >
                          <a
                            href={src.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-semibold text-[#151412] dark:text-[#F4EFE6] hover:text-[#C53A13] dark:hover:text-[#EB6842] underline underline-offset-2"
                          >
                            <span>{src.sourceName}</span>
                            <ExternalLink className="w-3 h-3 shrink-0" />
                          </a>
                          <p className="text-[11px] font-mono text-[#5C574E] dark:text-[#A89F91]">
                            Origin: {src.dataOrigin} · Retrieved {src.retrievedAt.slice(0, 10)}
                          </p>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-xs text-[#5C574E] dark:text-[#A89F91]">
                      Loading verified occupational sources...
                    </p>
                  )}

                  {researchReport?.resultSummary?.providers && (
                    <div className="text-[11px] text-[#5C574E] dark:text-[#A89F91] space-y-1 pt-1">
                      {researchReport.resultSummary.providers.map((p) => (
                        <p key={p.provider}>
                          <strong className="uppercase">{p.provider}:</strong>{' '}
                          {p.available ? 'Connected' : p.reason || 'Unavailable'}
                        </p>
                      ))}
                    </div>
                  )}
                </section>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleGenerateRoadmap}
                    disabled={generating}
                    className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#151412] dark:bg-[#F4EFE6] text-white dark:text-[#151412] text-xs font-bold uppercase tracking-[0.14em] hover:bg-[#C53A13] dark:hover:bg-[#E0532B] dark:hover:text-white disabled:opacity-60 transition-colors"
                  >
                    <Calendar className="w-4 h-4" />
                    {generating ? 'Building Roadmap...' : 'Generate Four-Week Roadmap'}
                  </button>
                  <p className="mt-2 text-[11px] text-[#5C574E] dark:text-[#A89F91] text-center">
                    YOUR EDUCATIONAL EXPLORATION, NOT A JOB PROMISE.
                  </p>
                </div>
              </aside>
            </div>
          </article>
        </div>
      </PageTransition>
    </GazetteLayout>
  );
}
