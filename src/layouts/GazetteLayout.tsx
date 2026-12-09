import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { DashboardBackdrop } from '../components/DashboardBackdrop';
import { GazetteLogo } from '../components/GazetteLogo';
import { NewspaperHeader } from '../components/NewspaperHeader';
import { ProfileSealBadge } from '../components/ProfileSealBadge';
import { getAccentToken, getPaperBgClass } from '../data/profileTheme';
import { useAuth } from '../hooks/useAuth';
import { useTheme } from '../hooks/useTheme';

interface GazetteLayoutProps {
  children: ReactNode;
  showEditionBar?: boolean;
  editionSection?: string;
  backgroundSlot?: ReactNode;
}

export function GazetteLayout({
  children,
  showEditionBar = true,
  editionSection = 'AI Career Guidance Edition',
  backgroundSlot,
}: GazetteLayoutProps) {
  const { user, profile } = useAuth();
  const { isDark } = useTheme();

  const formattedDate = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date());

  const shortDate = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
  }).format(new Date());

  const firstName = profile?.displayName?.split(' ')[0] || user?.displayName?.split(' ')[0];
  const paperClass = getPaperBgClass(profile?.paperTone);
  const accentHex = getAccentToken(profile?.accentColor, isDark);
  const resolvedBackground = backgroundSlot === undefined ? <DashboardBackdrop /> : backgroundSlot;

  return (
    <div
      className={`min-h-screen ${paperClass} paper-texture text-[#151412] dark:text-[#F4EFE6] flex flex-col transition-colors duration-300`}
    >
      <NewspaperHeader />

      {showEditionBar && (
        <div className="relative z-20 border-b border-[#D6CFC1] dark:border-[#38322B] bg-[#FBF8F1]/95 dark:bg-[#1C1916]/95">
          <div className="max-w-[1280px] mx-auto px-3 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[11px] sm:text-xs text-[#5C574E] dark:text-[#A89F91]">
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 min-w-0">
              <span
                className="w-2 h-2 shrink-0 inline-block"
                style={{ backgroundColor: accentHex }}
                aria-hidden="true"
              />
              <span className="font-semibold uppercase tracking-[0.12em] sm:tracking-[0.14em] text-[#151412] dark:text-[#F4EFE6] truncate">
                {editionSection}
              </span>
              <span aria-hidden="true">·</span>
              <span className="sm:hidden whitespace-nowrap">{shortDate}</span>
              <span className="hidden sm:inline whitespace-nowrap">{formattedDate}</span>
            </div>
            <div className="flex items-center gap-2 truncate max-w-full">
              {firstName ? (
                <Link
                  to="/profile"
                  className="inline-flex items-center gap-1.5 hover:text-[#151412] dark:hover:text-[#F4EFE6] transition-colors truncate"
                >
                  <ProfileSealBadge
                    displayName={profile?.displayName || firstName}
                    avatarIcon={profile?.avatarIcon}
                    frameStyle={profile?.frameStyle}
                    accentColor={profile?.accentColor}
                    size="xs"
                  />
                  <span className="truncate">
                    For <strong className="text-[#151412] dark:text-[#F4EFE6] font-semibold">{firstName}</strong>
                    {profile?.headlineTag ? ` · ${profile.headlineTag}` : ''}
                    {profile?.cohortLabel ? ` · ${profile.cohortLabel}` : ''}
                  </span>
                </Link>
              ) : (
                <span className="hidden sm:inline">Student Career Discovery &amp; Four-Week Exploration</span>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="relative flex-1 overflow-x-clip">
        {resolvedBackground}
        <main className="relative z-10 w-full max-w-[1280px] mx-auto px-3 sm:px-6 lg:px-8 py-5 sm:py-8 lg:py-10">
          {children}
        </main>
      </div>

      <footer className="relative z-20 border-t-2 border-[#151412] dark:border-[#DED6C8] bg-[#FBF8F1] dark:bg-[#1C1916] mt-8 sm:mt-12">
        <div className="max-w-[1280px] mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#5C574E] dark:text-[#A89F91]">
          <div className="flex items-start sm:items-center gap-3">
            <GazetteLogo size="md" />
            <div>
              <p className="font-title text-xl tracking-[0.02em] text-[#151412] dark:text-[#F4EFE6]">
                THE CAREER GAZETTE
              </p>
              <p className="mt-1">
                Educational career exploration for students. Sample career paths and roadmaps are learning guides, not employment promises.
              </p>
            </div>
          </div>
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2 font-medium text-[#151412] dark:text-[#F4EFE6]">
            <Link to="/" className="py-1.5 hover:text-[#C53A13] dark:hover:text-[#EB6842] transition-colors whitespace-nowrap">
              Front Page
            </Link>
            <Link to="/interests" className="py-1.5 hover:text-[#C53A13] dark:hover:text-[#EB6842] transition-colors whitespace-nowrap">
              Interests
            </Link>
            <Link to="/careers" className="py-1.5 hover:text-[#C53A13] dark:hover:text-[#EB6842] transition-colors whitespace-nowrap">
              Career Paths
            </Link>
            <Link to="/roadmap" className="py-1.5 hover:text-[#C53A13] dark:hover:text-[#EB6842] transition-colors whitespace-nowrap">
              Roadmap
            </Link>
            <Link to="/profile" className="py-1.5 hover:text-[#C53A13] dark:hover:text-[#EB6842] transition-colors whitespace-nowrap">
              Profile
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
