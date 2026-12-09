import { getAccentToken } from '../data/profileTheme';
import { useAuth } from '../hooks/useAuth';
import { useTheme } from '../hooks/useTheme';
import type { BackdropStyle, ProfileAccentColor } from '../types/gazette';

interface StickyTip {
  id: string;
  kicker: string;
  body: string;
  toneClass: string;
  tiltClass: string;
}

const STICKY_TIPS: StickyTip[] = [
  {
    id: 'tip-mini-project',
    kicker: 'Tip 01 · Explore',
    body: 'Test a field with a 4-hour weekend build before choosing a major.',
    toneClass: 'bg-[#FBF1C7] dark:bg-[#29251A] text-[#151412] dark:text-[#EAE0C8]',
    tiltClass: '-rotate-2',
  },
  {
    id: 'tip-career-map',
    kicker: 'Tip 02 · Progress',
    body: 'Check off Week 1 tasks to watch your Career Map advance.',
    toneClass: 'bg-[#E5EFE2] dark:bg-[#1D251F] text-[#151412] dark:text-[#DCE6D9]',
    tiltClass: 'rotate-1',
  },
  {
    id: 'tip-compare',
    kicker: 'Tip 03 · Compare',
    body: 'Toggle Compare on up to three careers to weigh skills side-by-side.',
    toneClass: 'bg-[#F8E7DD] dark:bg-[#2B201C] text-[#151412] dark:text-[#EADBD2]',
    tiltClass: '-rotate-1',
  },
  {
    id: 'tip-custom-roadmap',
    kicker: 'Tip 04 · Roadmap',
    body: 'Customize or add your own weekly tasks to fit your class schedule.',
    toneClass: 'bg-[#F3EBDC] dark:bg-[#25211C] text-[#151412] dark:text-[#E6DDD0]',
    tiltClass: 'rotate-2',
  },
  {
    id: 'tip-skill-ledger',
    kicker: 'Tip 05 · Skills',
    body: 'Pair one hobby you already love with one starter skill to explore next.',
    toneClass: 'bg-[#FBF1C7] dark:bg-[#29251A] text-[#151412] dark:text-[#EAE0C8]',
    tiltClass: 'rotate-1',
  },
  {
    id: 'tip-ai-desk',
    kicker: 'Tip 06 · Guidance',
    body: 'Ask the Editorial Desk for beginner project ideas paced to your hours.',
    toneClass: 'bg-[#E5EFE2] dark:bg-[#1D251F] text-[#151412] dark:text-[#DCE6D9]',
    tiltClass: '-rotate-2',
  },
  {
    id: 'tip-pioneers',
    kicker: 'Tip 07 · Pioneers',
    body: 'Browse field pioneers to see how real practitioners began.',
    toneClass: 'bg-[#F8E7DD] dark:bg-[#2B201C] text-[#151412] dark:text-[#EADBD2]',
    tiltClass: 'rotate-2',
  },
  {
    id: 'tip-consistency',
    kicker: 'Tip 08 · Rhythm',
    body: 'Three focused hours a week beats cramming—small wins compound.',
    toneClass: 'bg-[#F3EBDC] dark:bg-[#25211C] text-[#151412] dark:text-[#E6DDD0]',
    tiltClass: '-rotate-1',
  },
];

function StickyTipCard({ tip, accentHex }: { tip: StickyTip; accentHex: string }) {
  return (
    <div
      className={`relative w-[172px] sm:w-[196px] min-h-[118px] sm:min-h-[128px] shrink-0 border border-[#151412]/35 dark:border-[#DED6C8]/25 shadow-[2px_3px_0px_rgba(21,20,18,0.12)] dark:shadow-[2px_3px_0px_rgba(0,0,0,0.45)] px-3.5 pt-2 pb-3 flex flex-col justify-between ${tip.toneClass} ${tip.tiltClass}`}
    >
      {/* Masking tape strip */}
      <div
        aria-hidden="true"
        className="w-10 h-2 -mt-3 mx-auto bg-[#DFD2BA]/90 dark:bg-[#4A4237]/85 border border-[#151412]/15 dark:border-[#DED6C8]/20"
      />

      <div className="mt-1.5 space-y-1.5">
        <p
          className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.14em]"
          style={{ color: accentHex }}
        >
          {tip.kicker}
        </p>
        <p className="font-serif text-[11px] sm:text-xs font-semibold leading-snug">
          {tip.body}
        </p>
      </div>

      <div className="mt-2 pt-1.5 border-t border-[#151412]/12 dark:border-[#DED6C8]/12 flex items-center justify-between text-[8px] font-mono uppercase tracking-[0.12em] opacity-65">
        <span>Desk Note</span>
        <span>Gazette</span>
      </div>

      {/* Folded bottom-right corner */}
      <span
        aria-hidden="true"
        className="absolute bottom-0 right-0 w-3 h-3 bg-[#151412]/10 dark:bg-[#DED6C8]/12 [clip-path:polygon(100%_0,0_100%,100%_100%)]"
      />
    </div>
  );
}

function PaperAirplaneSvg({
  flipHorizontal = false,
  sizeClass = 'w-28 sm:w-36 h-12 sm:h-14',
  accentHex = '#C53A13',
}: {
  flipHorizontal?: boolean;
  sizeClass?: string;
  accentHex?: string;
}) {
  return (
    <svg
      viewBox="0 0 180 56"
      fill="none"
      className={`${sizeClass} ${flipHorizontal ? '-scale-x-100' : ''}`}
      aria-hidden="true"
    >
      {/* Dashed ink flight trail */}
      <path
        d="M4 44 C 28 46, 54 38, 86 28"
        stroke="currentColor"
        strokeOpacity="0.34"
        strokeWidth="1.5"
        strokeDasharray="4 4"
        strokeLinecap="round"
      />
      {/* Upper wing */}
      <polygon
        points="92,26 172,12 114,32"
        className="fill-[#FFFDF8] dark:fill-[#EAE0D0] stroke-[#151412] dark:stroke-[#F4EFE6]"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {/* Accent edge trim */}
      <line
        x1="106"
        y1="25"
        x2="167"
        y2="13.5"
        stroke={accentHex}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Inner shadow fold */}
      <polygon
        points="114,32 172,12 124,42"
        className="fill-[#DFD5C2] dark:fill-[#8F8577] stroke-[#151412] dark:stroke-[#F4EFE6]"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      {/* Lower tail fin */}
      <polygon
        points="124,42 135,34 114,32"
        className="fill-[#EFE6D5] dark:fill-[#B5AA9A] stroke-[#151412] dark:stroke-[#F4EFE6]"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Outer right wing */}
      <polygon
        points="124,42 172,12 146,45"
        className="fill-[#FBF8F1] dark:fill-[#D6CCC0] stroke-[#151412] dark:stroke-[#F4EFE6]"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DashboardBackdrop({
  backdropStyle: backdropOverride,
  accentColor: accentOverride,
}: {
  backdropStyle?: BackdropStyle;
  accentColor?: ProfileAccentColor;
} = {}) {
  const { profile } = useAuth();
  const { isDark } = useTheme();

  const effectiveStyle = backdropOverride ?? profile?.backdropStyle ?? 'airplanes-notes';
  const accentHex = getAccentToken(accentOverride ?? profile?.accentColor ?? 'vermilion', isDark);

  if (effectiveStyle === 'minimal') {
    return null;
  }

  const showStickyNotes =
    effectiveStyle === 'airplanes-notes' || effectiveStyle === 'notes-only';
  const showAirplanes =
    effectiveStyle === 'airplanes-notes' || effectiveStyle === 'airplanes-only';

  const rowTopBase = [...STICKY_TIPS, ...STICKY_TIPS];
  const rowMidOrdered = [
    STICKY_TIPS[4],
    STICKY_TIPS[1],
    STICKY_TIPS[6],
    STICKY_TIPS[2],
    STICKY_TIPS[7],
    STICKY_TIPS[0],
    STICKY_TIPS[5],
    STICKY_TIPS[3],
  ];
  const rowMidBase = [...rowMidOrdered, ...rowMidOrdered];
  const rowBotOrdered = [...STICKY_TIPS].reverse();
  const rowBotBase = [...rowBotOrdered, ...rowBotOrdered];

  const rowOne = [...rowTopBase, ...rowTopBase];
  const rowTwo = [...rowMidBase, ...rowMidBase];
  const rowThree = [...rowBotBase, ...rowBotBase];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none fixed inset-0 top-14 sm:top-16 z-0 overflow-hidden"
    >
      {/* Drifting Sticky-Note Tip Lanes */}
      {showStickyNotes && (
        <div className="absolute inset-0 flex flex-col justify-between py-4 sm:py-6 opacity-75 dark:opacity-45">
          <div className="overflow-hidden -rotate-1 scale-[1.02]">
            <div className="animate-sticky-strip flex gap-6 sm:gap-10 px-4">
              {rowOne.map((tip, idx) => (
                <StickyTipCard key={`top-${tip.id}-${idx}`} tip={tip} accentHex={accentHex} />
              ))}
            </div>
          </div>

          <div className="hidden md:block overflow-hidden rotate-1 scale-[1.02]">
            <div className="animate-sticky-strip-reverse flex gap-8 sm:gap-12 px-4">
              {rowTwo.map((tip, idx) => (
                <StickyTipCard key={`mid-${tip.id}-${idx}`} tip={tip} accentHex={accentHex} />
              ))}
            </div>
          </div>

          <div className="overflow-hidden -rotate-1 scale-[1.02]">
            <div className="animate-sticky-strip flex gap-6 sm:gap-10 px-4">
              {rowThree.map((tip, idx) => (
                <StickyTipCard key={`bot-${tip.id}-${idx}`} tip={tip} accentHex={accentHex} />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Flying Origami Paper Airplanes */}
      {showAirplanes && (
        <div className="absolute inset-0 text-[#151412] dark:text-[#F4EFE6] opacity-85 dark:opacity-65">
          <div className="animate-paper-plane-1 absolute top-0 left-0 will-change-transform">
            <PaperAirplaneSvg sizeClass="w-28 sm:w-36 h-12 sm:h-14" accentHex={accentHex} />
          </div>
          <div className="animate-paper-plane-2 absolute top-0 left-0 will-change-transform">
            <PaperAirplaneSvg flipHorizontal sizeClass="w-24 sm:w-32 h-10 sm:h-12" accentHex={accentHex} />
          </div>
          <div className="animate-paper-plane-3 absolute top-0 left-0 will-change-transform">
            <PaperAirplaneSvg sizeClass="w-24 sm:w-28 h-10 sm:h-11 opacity-85" accentHex={accentHex} />
          </div>
          <div className="animate-paper-plane-4 absolute top-0 left-0 will-change-transform">
            <PaperAirplaneSvg sizeClass="w-32 sm:w-40 h-14 sm:h-16" accentHex={accentHex} />
          </div>
          <div className="animate-paper-plane-5 absolute top-0 left-0 will-change-transform">
            <PaperAirplaneSvg flipHorizontal sizeClass="w-20 sm:w-24 h-8 sm:h-10 opacity-80" accentHex={accentHex} />
          </div>
        </div>
      )}
    </div>
  );
}
