import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { GazetteLogo } from './GazetteLogo';
import { ThemeToggle } from './ThemeToggle';

export function NewspaperHeader() {
  const { user, survey } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const inEdition = Boolean(user || survey);

  const navItems = inEdition
    ? [
        { to: '/dashboard', label: 'Dashboard' },
        { to: '/interests', label: 'Interests' },
        { to: '/careers', label: 'Career Paths' },
        { to: '/roadmap', label: 'Roadmap' },
        { to: '/profile', label: 'Profile' },
      ]
    : [
        { to: '/', label: 'Front Page' },
        { to: '/interests', label: 'Interests' },
        { to: '/careers', label: 'Career Paths' },
        { to: '/roadmap', label: 'Roadmap' },
        { to: '/profile', label: 'Profile' },
      ];

  const primaryAction = survey
    ? { to: '/survey', label: 'Update Survey' }
    : { to: '/survey', label: 'Start Survey' };

  return (
    <header className="sticky top-0 z-40 bg-[#FBF8F1]/95 dark:bg-[#1C1916]/95 backdrop-blur-sm border-b border-[#151412] dark:border-[#DED6C8]">
      <div className="max-w-[1280px] mx-auto px-3 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-4 lg:gap-6">
        <Link
          to={inEdition ? '/dashboard' : '/'}
          className="inline-flex items-center gap-2.5 text-[#151412] dark:text-[#F4EFE6] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C53A13]"
        >
          <GazetteLogo size="sm" />
          <span className="font-title text-xl sm:text-2xl lg:text-[1.7rem] tracking-[0.02em]">
            THE CAREER GAZETTE
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-3.5 lg:gap-6 text-xs lg:text-sm font-medium text-[#3F3D39] dark:text-[#D5CEC2]"
        >
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C53A13] ${
                  isActive
                    ? 'border-[#C53A13] text-[#151412] dark:text-[#F4EFE6] font-semibold'
                    : 'border-transparent hover:border-[#151412] dark:hover:border-[#DED6C8] hover:text-[#151412] dark:hover:text-[#F4EFE6]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <ThemeToggle compact />

          <Link
            to={primaryAction.to}
            className="hidden sm:inline-flex items-center justify-center px-3 lg:px-4 py-2 min-h-[38px] bg-[#C53A13] text-white text-xs font-semibold tracking-wide hover:bg-[#A9300E] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#151412] dark:focus-visible:outline-[#F4EFE6]"
          >
            {primaryAction.label}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] border border-[#D6CFC1] dark:border-[#38322B] bg-[#FFFDF8] dark:bg-[#221E1A] text-[#151412] dark:text-[#F4EFE6] hover:border-[#151412] dark:hover:border-[#DED6C8] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#D6CFC1] dark:border-[#38322B] bg-[#FBF8F1] dark:bg-[#1C1916] px-4 py-3">
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `min-h-[44px] flex items-center px-2 text-sm font-medium border-b border-[#EAE2D2] dark:border-[#2E2924] ${
                    isActive
                      ? 'text-[#C53A13] dark:text-[#EB6842] font-semibold'
                      : 'text-[#151412] dark:text-[#F4EFE6]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to={primaryAction.to}
              onClick={() => setMobileOpen(false)}
              className="mt-3 min-h-[44px] flex items-center justify-center px-4 py-2.5 bg-[#C53A13] text-white text-sm font-semibold text-center"
            >
              {primaryAction.label}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
