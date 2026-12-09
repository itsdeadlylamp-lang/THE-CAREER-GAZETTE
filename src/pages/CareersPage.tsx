import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { GazetteLayout } from '../layouts/GazetteLayout';
import { PageTransition } from '../components/PageTransition';
import { PageFlipBlock } from '../components/PageFlipBlock';
import { CareerCard } from '../components/CareerCard';
import { CAREER_PATHS, computeRecommendations } from '../data/careers';
import { useAuth } from '../hooks/useAuth';

const INTEREST_FILTERS = [
  'All',
  'Medicine',
  'Architecture',
  'Finance',
  'Media',
  'Climate',
  'Law',
  'Psychology',
  'Education',
  'Coding',
  'AI',
  'Design',
  'Data',
  'Engineering',
  'Cybersecurity',
  'Hardware',
  'Gaming',
  'Business',
  'Research',
];

export function CareersPage() {
  const { survey, savedCareers, toggleBookmark } = useAuth();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedInterest, setSelectedInterest] = useState('All');
  const [savedOnly, setSavedOnly] = useState(false);
  const [compareIds, setCompareIds] = useState<string[]>([
    CAREER_PATHS[0].id,
    CAREER_PATHS[4].id,
  ]);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const recommendations = useMemo(() => computeRecommendations(survey), [survey]);
  const savedSet = useMemo(() => new Set(savedCareers.map((s) => s.careerId)), [savedCareers]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return recommendations.filter((rec) => {
      if (savedOnly && !savedSet.has(rec.career.id)) return false;
      if (
        selectedInterest !== 'All' &&
        !rec.career.relevantInterests.includes(selectedInterest)
      ) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        rec.career.title,
        rec.career.summary,
        ...rec.career.starterSkills,
        ...rec.career.toolsAndTech,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [recommendations, searchQuery, selectedInterest, savedOnly, savedSet]);

  const comparedCareers = useMemo(
    () => CAREER_PATHS.filter((c) => compareIds.includes(c.id)),
    [compareIds]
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
    setErrorMsg(null);
    try {
      await toggleBookmark(careerId);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to update saved career.');
    }
  }

  return (
    <GazetteLayout editionSection="Career Paths Section">
      <PageTransition>
        <div className="space-y-8 sm:space-y-10">
          <section className="broadsheet-sheet p-5 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C53A13] dark:text-[#EB6842] mb-2">
              Curated Sample Career Dossiers · {CAREER_PATHS.length} Fields
            </p>
            <h1 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-bold text-[#151412] dark:text-[#F4EFE6] leading-tight text-balance mb-3">
              Explore Career Paths &amp; Starter Craft
            </h1>
            <p className="text-sm sm:text-base text-[#3F3D39] dark:text-[#D5CEC2] max-w-2xl leading-relaxed">
              Browse detailed editorial dossiers across {CAREER_PATHS.length} fields spanning medicine, architecture, finance, journalism, climate science, law, psychology, education, design, and engineering. Switch category tabs to flip through matching dossiers.
            </p>
          </section>

          <section
            aria-label="Search and filter careers"
            className="broadsheet-card p-3.5 sm:p-5 space-y-3.5 sm:space-y-4"
          >
            <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
              <div className="relative flex-1">
                <label htmlFor="career-search" className="sr-only">
                  Search career titles, skills, or tools
                </label>
                <Search className="w-4 h-4 text-[#5C574E] dark:text-[#A89F91] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="career-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by role, tool (Figma, Python, SQL), or skill..."
                  className="w-full min-h-[44px] pl-10 pr-4 py-2.5 border border-[#151412] dark:border-[#DED6C8] bg-[#FFFDF8] dark:bg-[#181512] text-base sm:text-sm text-[#151412] dark:text-[#F4EFE6] placeholder:text-[#8B8376] dark:placeholder:text-[#787064] focus:outline-2 focus:outline-[#C53A13]"
                />
              </div>

              <button
                type="button"
                onClick={() => setSavedOnly((s) => !s)}
                aria-pressed={savedOnly}
                className={`min-h-[44px] px-4 py-2.5 border text-xs font-bold uppercase tracking-[0.12em] transition-colors whitespace-nowrap shrink-0 ${
                  savedOnly
                    ? 'border-[#C53A13] bg-[#C53A13] text-white'
                    : 'border-[#151412] dark:border-[#DED6C8] bg-[#FFFDF8] dark:bg-[#181512] text-[#151412] dark:text-[#F4EFE6] hover:bg-[#151412] hover:text-white dark:hover:bg-[#F4EFE6] dark:hover:text-[#151412]'
                }`}
              >
                Saved Only ({savedCareers.length})
              </button>
            </div>

            <div className="flex overflow-x-auto no-scrollbar sm:flex-wrap items-center gap-2 pt-0.5 pb-1 sm:pb-0">
              {INTEREST_FILTERS.map((interest) => {
                const active = selectedInterest === interest;
                return (
                  <button
                    key={interest}
                    type="button"
                    onClick={() => setSelectedInterest(interest)}
                    aria-pressed={active}
                    className={`min-h-[40px] px-3.5 py-1.5 text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'border-[#151412] bg-[#151412] text-white dark:border-[#F4EFE6] dark:bg-[#F4EFE6] dark:text-[#151412]'
                        : 'border-[#D6CFC1] dark:border-[#38322B] bg-[#FBF8F1] dark:bg-[#1C1916] text-[#3F3D39] dark:text-[#D5CEC2] hover:border-[#151412] hover:text-[#151412] dark:hover:border-[#DED6C8] dark:hover:text-[#F4EFE6]'
                    }`}
                  >
                    {interest}
                  </button>
                );
              })}
            </div>
          </section>

          {errorMsg && (
            <div
              role="alert"
              className="border border-[#C53A13] dark:border-[#E0532B] bg-[#FFF5F2] dark:bg-[#2E1813] px-4 py-3 text-xs text-[#8E2508] dark:text-[#FCA58B]"
            >
              {errorMsg}
            </div>
          )}

          <PageFlipBlock flipKey={`${selectedInterest}-${savedOnly}`}>
            {filtered.length > 0 ? (
              <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                {filtered.map((rec) => (
                  <CareerCard
                    key={rec.career.id}
                    recommendation={rec}
                    isSaved={savedSet.has(rec.career.id)}
                    isCompared={compareIds.includes(rec.career.id)}
                    onToggleSave={handleToggleSave}
                    onToggleCompare={handleToggleCompare}
                  />
                ))}
              </section>
            ) : (
              <div className="broadsheet-sheet p-6 sm:p-10 text-center">
                <h2 className="font-serif text-2xl font-bold text-[#151412] dark:text-[#F4EFE6] mb-2">
                  No Matching Career Articles Found
                </h2>
                <p className="text-sm text-[#5C574E] dark:text-[#A89F91] mb-4">
                  Try clearing your search term or switching back to All interests.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedInterest('All');
                    setSavedOnly(false);
                  }}
                  className="min-h-[44px] px-5 py-2.5 bg-[#C53A13] text-white text-xs font-bold uppercase tracking-[0.12em] hover:bg-[#A9300E] transition-colors"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </PageFlipBlock>

          <section aria-labelledby="directory-compare-heading" className="broadsheet-card p-4 sm:p-6 lg:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#D6CFC1] dark:border-[#38322B] pb-4 mb-5">
              <h2 id="directory-compare-heading" className="font-serif text-2xl font-bold text-[#151412] dark:text-[#F4EFE6]">
                Side-by-Side Comparison
              </h2>
              <span className="text-xs text-[#5C574E] dark:text-[#A89F91]">
                Select up to 3 paths using “Compare” on any article card
              </span>
            </div>

            <PageFlipBlock flipKey={compareIds.join('-')} axis="vertical">
              {/* Mobile stacked comparison cards */}
              <div className="md:hidden space-y-4">
                {comparedCareers.map((c) => (
                  <article key={c.id} className="border border-[#D6CFC1] dark:border-[#38322B] bg-[#FBF8F1] dark:bg-[#1C1916] p-4 space-y-2.5">
                    <h3 className="font-serif text-lg font-bold text-[#151412] dark:text-[#F4EFE6] border-b border-[#D6CFC1] dark:border-[#38322B] pb-2">
                      <Link to={`/careers/${c.id}`} className="hover:text-[#C53A13] dark:hover:text-[#EB6842]">
                        {c.title}
                      </Link>
                    </h3>
                    <dl className="space-y-2 text-sm">
                      <div>
                        <dt className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#5C574E] dark:text-[#A89F91]">
                          Tools &amp; Tech
                        </dt>
                        <dd className="text-[#151412] dark:text-[#F4EFE6] mt-0.5">{c.toolsAndTech.join(', ')}</dd>
                      </div>
                      <div>
                        <dt className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#5C574E] dark:text-[#A89F91]">
                          Skills to Explore Next
                        </dt>
                        <dd className="text-[#3F3D39] dark:text-[#D5CEC2] mt-0.5">
                          {c.skillsToExploreNext.slice(0, 3).join(' · ')}
                        </dd>
                      </div>
                    </dl>
                  </article>
                ))}
              </div>

              {/* Tablet & Desktop comparison table */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b-2 border-[#151412] dark:border-[#DED6C8]">
                      <th className="py-3 pr-4 text-xs font-bold uppercase tracking-[0.12em] text-[#5C574E] dark:text-[#A89F91] w-36 lg:w-40">
                        Topic
                      </th>
                      {comparedCareers.map((c) => (
                        <th key={c.id} className="py-3 px-3 lg:px-4 font-serif text-base lg:text-lg font-bold text-[#151412] dark:text-[#F4EFE6]">
                          <Link to={`/careers/${c.id}`} className="hover:text-[#C53A13] dark:hover:text-[#EB6842]">
                            {c.title}
                          </Link>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EAE2D2] dark:divide-[#2E2924] text-sm">
                    <tr>
                      <th className="py-3.5 pr-4 text-xs font-semibold uppercase tracking-[0.1em] text-[#5C574E] dark:text-[#A89F91] align-top">
                        Tools &amp; Tech
                      </th>
                      {comparedCareers.map((c) => (
                        <td key={c.id} className="py-3.5 px-3 lg:px-4 text-[#151412] dark:text-[#F4EFE6] align-top">
                          {c.toolsAndTech.join(', ')}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <th className="py-3.5 pr-4 text-xs font-semibold uppercase tracking-[0.1em] text-[#5C574E] dark:text-[#A89F91] align-top">
                        Skills to Explore Next
                      </th>
                      {comparedCareers.map((c) => (
                        <td key={c.id} className="py-3.5 px-3 lg:px-4 text-[#3F3D39] dark:text-[#D5CEC2] align-top">
                          {c.skillsToExploreNext.slice(0, 3).join(' · ')}
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </PageFlipBlock>
          </section>
        </div>
      </PageTransition>
    </GazetteLayout>
  );
}
