import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Calendar } from 'lucide-react';
import { GazetteLogo } from '../components/GazetteLogo';
import { PageTransition } from '../components/PageTransition';
import { ThemeToggle } from '../components/ThemeToggle';
import { MagazineCoverStrip } from '../components/MagazineCoverStrip';
import { CAREER_PATHS, HERO_COVER_IMAGE } from '../data/careers';
import { getPaperBgClass } from '../data/profileTheme';
import { useAuth } from '../hooks/useAuth';

export function CoverPage() {
  const { user, profile, survey } = useAuth();
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const formattedDate = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date());

  const startJourneyTarget = survey ? '/dashboard' : '/survey';
  const exploreEditionTarget = survey ? '/dashboard' : '/careers';
  const paperClass = getPaperBgClass(profile?.paperTone);

  return (
    <div
      className={`relative min-h-screen ${paperClass} paper-texture py-6 sm:py-14 px-3 sm:px-6 lg:px-8 flex items-center justify-center overflow-hidden transition-colors duration-300`}
    >
      <MagazineCoverStrip />
      <PageTransition className="relative z-10 w-full max-w-[1140px]">
        <div className="broadsheet-sheet p-4 sm:p-8 lg:p-11">
          {/* Edition Top Strip */}
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-xs text-[#5C574E] dark:text-[#A89F91] pb-3 border-b border-[#D6CFC1] dark:border-[#38322B]"
          >
            <span className="font-bold uppercase tracking-[0.16em] text-[#C53A13] dark:text-[#EB6842]">
              AI CAREER GUIDANCE EDITION
            </span>
            <div className="flex items-center gap-2.5 sm:gap-3.5">
              <span className="hidden md:inline font-mono uppercase tracking-[0.1em]">
                {formattedDate}
              </span>
              <span aria-hidden="true" className="hidden md:inline">
                ·
              </span>
              <ThemeToggle compact />
              <Link
                to={user ? '/dashboard' : '/login'}
                className="font-semibold text-[#151412] dark:text-[#F4EFE6] hover:text-[#C53A13] dark:hover:text-[#EB6842] underline underline-offset-4 transition-colors whitespace-nowrap py-1"
              >
                {user ? 'Open My Edition' : 'Sign In'}
              </Link>
            </div>
          </motion.div>

          {/* Masthead */}
          <motion.header
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="text-center pt-4 sm:pt-6 pb-3"
          >
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5">
              <GazetteLogo size="lg" />
              <h1 className="font-title text-[clamp(2.5rem,7.8vw,6.15rem)] uppercase text-[#151412] dark:text-[#F4EFE6]">
                THE CAREER GAZETTE
              </h1>
            </div>
            <div className="mt-3 sm:mt-4 border-t-[3px] border-b border-[#151412] dark:border-[#DED6C8] py-1.5 flex items-center justify-between text-[10px] sm:text-xs font-mono uppercase tracking-[0.14em] text-[#5C574E] dark:text-[#A89F91]">
              <span>VOL. XXVI · STUDENT PRESS</span>
              <span className="hidden sm:inline">{CAREER_PATHS.length} CAREER DOSSIERS · 4-WEEK PLANS</span>
              <span>EST. 2024</span>
            </div>
          </motion.header>

          {/* High-Contrast Dark Editorial Feature Plate (inspired by broadsheet front page) */}
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, delay: 0.09, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 border-2 border-[#151412] dark:border-[#DED6C8] bg-[#151412] text-[#FFFDF8] overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-7 p-5 sm:p-8 lg:p-9 flex flex-col justify-between gap-5 border-b lg:border-b-0 lg:border-r border-[#38322B]">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#EB6842] mb-2.5">
                    Lead Dispatch · Front Page
                  </p>
                  <h2 className="font-serif text-[clamp(1.75rem,3.8vw,3.15rem)] font-extrabold text-[#FFFDF8] leading-[1.06] text-balance">
                    YOUR FUTURE. YOUR INTERESTS. YOUR NEXT DISCOVERY.
                  </h2>
                </div>

                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
                  <Link
                    to={startJourneyTarget}
                    className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#C53A13] text-white text-xs sm:text-sm font-bold uppercase tracking-[0.12em] hover:bg-[#DC491E] active:translate-y-px transition-all whitespace-nowrap"
                  >
                    {survey ? 'OPEN MY EDITION' : 'START YOUR JOURNEY'}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to={exploreEditionTarget}
                    className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 border border-[#DED6C8] bg-transparent text-[#FFFDF8] text-xs sm:text-sm font-bold uppercase tracking-[0.12em] hover:bg-[#FFFDF8] hover:text-[#151412] transition-colors whitespace-nowrap"
                  >
                    EXPLORE THE EDITION
                  </Link>
                </div>
              </div>

              <figure className="lg:col-span-5 relative min-h-[220px] sm:min-h-[260px] bg-[#1E1A16]">
                {!heroImgFailed ? (
                  <>
                    <img
                      src={HERO_COVER_IMAGE}
                      alt="Student sketching design and engineering notes in an open notebook at a sunlit library desk"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgFailed(true)}
                      className="w-full h-full object-cover grayscale contrast-125 opacity-90"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#151412]/80 via-[#151412]/20 to-transparent"
                    />
                  </>
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                    <GazetteLogo size="md" className="mb-3" />
                    <p className="font-title text-2xl uppercase text-[#FFFDF8]">THE CAREER GAZETTE</p>
                  </div>
                )}
                <figcaption className="absolute bottom-2.5 left-3.5 right-3.5 font-serif text-[11px] italic text-[#EAE2D2]">
                  Fig. 1 — Every path begins with curiosity, notebooks, and deliberate experimentation.
                </figcaption>
              </figure>
            </div>
          </motion.section>

          {/* Editorial Introduction + Three-Column Newspaper Preview Spread */}
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Edition Previews"
            className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-6"
          >
            <div className="md:col-span-5 pb-5 border-b border-[#D6CFC1] dark:border-[#38322B] md:pb-0 md:border-b-0 md:pr-6 md:border-r">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#5C574E] dark:text-[#A89F91] mb-2">
                About This Issue
              </p>
              <p className="editorial-dropcap text-sm sm:text-base text-[#3F3D39] dark:text-[#D5CEC2] leading-relaxed">
                Explore career paths grounded in what already excites you. By connecting your everyday interests, hobbies, and favorite subjects, The Career Gazette helps you spot fields worth testing—and guides you through a practical four-week plan.
              </p>
            </div>

            <article className="md:col-span-3 pb-5 border-b border-[#D6CFC1] dark:border-[#38322B] md:pb-0 md:border-b-0 md:pr-5 md:border-r">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C53A13] dark:text-[#EB6842] mb-1">
                01 · Discovery Survey
              </p>
              <h3 className="font-serif text-lg font-bold text-[#151412] dark:text-[#F4EFE6] mb-1.5 leading-snug">
                Start From Interests &amp; Hobbies
              </h3>
              <p className="text-xs sm:text-sm text-[#3F3D39] dark:text-[#D5CEC2] leading-relaxed">
                Flip through a 7-step broadsheet survey and see transparent skill breakdowns for why each field fits.
              </p>
            </article>

            <article className="md:col-span-4 lg:col-span-4 flex flex-col justify-between gap-3">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C53A13] dark:text-[#EB6842] mb-1">
                  02 · 4-Week Roadmaps
                </p>
                <h3 className="font-serif text-lg font-bold text-[#151412] dark:text-[#F4EFE6] mb-1.5 leading-snug">
                  Turn Curiosity Into Action
                </h3>
                <p className="text-xs sm:text-sm text-[#3F3D39] dark:text-[#D5CEC2] leading-relaxed">
                  Follow week-by-week starter projects paced to your hours, complete with pinned study tips and saved progress.
                </p>
              </div>
              <Link
                to="/interests"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#151412] dark:text-[#F4EFE6] hover:text-[#C53A13] dark:hover:text-[#EB6842]"
              >
                <Calendar className="w-3.5 h-3.5 text-[#C53A13] dark:text-[#EB6842]" />
                Preview Interest-to-Field Atlas
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </article>
          </motion.section>
        </div>
      </PageTransition>
    </div>
  );
}
