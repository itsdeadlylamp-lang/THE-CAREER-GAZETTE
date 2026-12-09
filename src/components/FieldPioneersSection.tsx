import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { CAREER_PATHS } from '../data/careers';
import { FIELD_PIONEERS_BY_CAREER } from '../data/pioneers';
import type { CareerRecommendation } from '../types/gazette';
import { PageFlipBlock } from './PageFlipBlock';
import { PioneerSketch } from './PioneerSketch';

interface FieldPioneersSectionProps {
  recommendations: CareerRecommendation[];
}

export function FieldPioneersSection({ recommendations }: FieldPioneersSectionProps) {
  const topCareerId = recommendations[0]?.career.id ?? CAREER_PATHS[0].id;
  const [selectedCareerId, setSelectedCareerId] = useState(topCareerId);

  useEffect(() => {
    setSelectedCareerId(topCareerId);
  }, [topCareerId]);

  const activeCareer =
    CAREER_PATHS.find((c) => c.id === selectedCareerId) ?? CAREER_PATHS[0];
  const spotlight =
    FIELD_PIONEERS_BY_CAREER[activeCareer.id] ??
    FIELD_PIONEERS_BY_CAREER['frontend-development'];

  return (
    <section aria-labelledby="field-pioneers-heading" className="broadsheet-card p-4 sm:p-6 lg:p-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#D6CFC1] dark:border-[#38322B] pb-4 mb-5 sm:mb-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#C53A13] dark:text-[#EB6842] mb-1 inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            Field Pioneers &amp; Career Inspiration
          </p>
          <h2
            id="field-pioneers-heading"
            className="font-serif text-2xl sm:text-3xl font-bold text-[#151412] dark:text-[#F4EFE6]"
          >
            Notable Figures &amp; Roles in {activeCareer.title}
          </h2>
        </div>

        <div className="w-full md:w-72 shrink-0">
          <label htmlFor="pioneers-field-select" className="sr-only">
            Choose a career field to view pioneers and roles
          </label>
          <select
            id="pioneers-field-select"
            value={activeCareer.id}
            onChange={(e) => setSelectedCareerId(e.target.value)}
            className="w-full min-h-[42px] px-3 py-2 border border-[#151412] dark:border-[#DED6C8] bg-[#FFFDF8] dark:bg-[#181512] text-sm sm:text-xs font-semibold text-[#151412] dark:text-[#F4EFE6]"
          >
            {CAREER_PATHS.map((c) => (
              <option key={c.id} value={c.id}>
                Field: {c.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      <PageFlipBlock flipKey={activeCareer.id}>
        <div className="space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {spotlight.pioneers.map((person) => (
              <article
                key={person.id}
                className="border border-[#D6CFC1] dark:border-[#38322B] bg-[#FBF8F1] dark:bg-[#1C1916] p-4 sm:p-5 flex items-start gap-4"
              >
                <PioneerSketch name={person.name} sketch={person.sketch} />
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#C53A13] dark:text-[#EB6842]">
                    {person.era}
                  </p>
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-[#151412] dark:text-[#F4EFE6] mt-0.5 leading-snug">
                    {person.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#5C574E] dark:text-[#A89F91] mt-0.5">
                    {person.roleTitle}
                  </p>
                  <p className="text-xs sm:text-sm text-[#3F3D39] dark:text-[#D5CEC2] mt-2 leading-relaxed">
                    {person.contribution}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="border-t border-[#EAE2D2] dark:border-[#2E2924] pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="text-xs text-[#5C574E] dark:text-[#A89F91]">
              <span className="font-bold uppercase tracking-[0.12em] text-[#151412] dark:text-[#F4EFE6] mr-2">
                Inspiring Jobs in {activeCareer.title}:
              </span>
              <span className="text-[#3F3D39] dark:text-[#D5CEC2] font-medium">
                {spotlight.inspiringJobs.join(' · ')}
              </span>
            </div>
            <Link
              to={`/careers/${activeCareer.id}`}
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#C53A13] dark:text-[#EB6842] hover:text-[#151412] dark:hover:text-[#F4EFE6] whitespace-nowrap shrink-0"
            >
              Explore This Path
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </PageFlipBlock>
    </section>
  );
}
