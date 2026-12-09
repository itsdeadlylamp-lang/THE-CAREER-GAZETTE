import { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { CAREER_TICKER_TITLES } from '../data/careers';

export function CareerTicker() {
  const [paused, setPaused] = useState(false);

  return (
    <section
      aria-label="Career titles to explore"
      className="border-y border-[#151412] dark:border-[#DED6C8] bg-[#FFFDF8] dark:bg-[#1C1916] py-3"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-[#D6CFC1] dark:border-[#38322B] mb-2.5">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="font-bold uppercase tracking-[0.16em] text-[#C53A13] dark:text-[#EB6842]">
            CAREER TITLES TO EXPLORE
          </span>
          <span aria-hidden="true" className="text-[#5C574E] dark:text-[#A89F91]">
            ·
          </span>
          <span className="text-[#5C574E] dark:text-[#A89F91]">
            Curated example roles across modern technology &amp; design (hover or focus to pause)
          </span>
        </div>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#151412] dark:text-[#F4EFE6] hover:text-[#C53A13] dark:hover:text-[#EB6842] transition-colors self-start sm:self-auto whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C53A13]"
        >
          {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
          {paused ? 'Resume Strip' : 'Pause Strip'}
        </button>
      </div>

      <div
        className="ticker-container overflow-hidden w-full"
        tabIndex={0}
        aria-label="Scrolling list of curated career titles; focus or hover to pause"
      >
        <div
          className="animate-gazette-ticker flex items-center gap-6 px-4"
          style={paused ? { animationPlayState: 'paused' } : undefined}
        >
          {[...CAREER_TICKER_TITLES, ...CAREER_TICKER_TITLES].map((title, idx) => (
            <div key={`${title}-${idx}`} className="flex items-center gap-6 shrink-0">
              <span className="font-serif text-base sm:text-lg font-semibold text-[#151412] dark:text-[#F4EFE6] whitespace-nowrap">
                {title}
              </span>
              <span aria-hidden="true" className="text-[#C53A13] dark:text-[#EB6842] font-bold text-sm">
                •
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
