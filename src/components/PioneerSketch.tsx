import type { PioneerSketchStyle } from '../data/pioneers';

interface PioneerSketchProps {
  name: string;
  sketch: PioneerSketchStyle;
}

function HairContour({ hair }: { hair: PioneerSketchStyle['hair'] }) {
  switch (hair) {
    case 'bob':
      return (
        <path
          d="M34 52 C32 24, 88 24, 86 52 L88 68 C82 68, 79 62, 78 52 C74 39, 46 39, 42 52 C41 62, 38 68, 32 68 Z"
          fill="currentColor"
          fillOpacity="0.88"
        />
      );
    case 'bun':
      return (
        <>
          <circle cx="60" cy="21" r="10" fill="currentColor" fillOpacity="0.9" />
          <path
            d="M36 47 C36 25, 84 25, 84 47 C75 37, 45 37, 36 47 Z"
            fill="currentColor"
            fillOpacity="0.88"
          />
        </>
      );
    case 'curly':
      return (
        <g fill="currentColor" fillOpacity="0.88">
          <circle cx="42" cy="36" r="10" />
          <circle cx="54" cy="29" r="11" />
          <circle cx="67" cy="29" r="11" />
          <circle cx="78" cy="37" r="10" />
          <circle cx="36" cy="48" r="7" />
          <circle cx="84" cy="48" r="7" />
        </g>
      );
    case 'wavesLong':
      return (
        <path
          d="M33 50 C31 22, 89 22, 87 50 L91 82 C85 83, 81 74, 80 56 C74 40, 46 40, 40 56 C39 74, 35 83, 29 82 Z"
          fill="currentColor"
          fillOpacity="0.86"
        />
      );
    case 'wavy':
      return (
        <path
          d="M34 50 C34 23, 86 23, 86 50 C88 60, 84 72, 80 72 C79 58, 76 42, 60 40 C44 42, 41 58, 40 72 C36 72, 32 60, 34 50 Z"
          fill="currentColor"
          fillOpacity="0.88"
        />
      );
    case 'parted':
      return (
        <path
          d="M37 48 C36 24, 84 24, 83 48 C78 39, 64 38, 55 34 C49 38, 41 42, 37 48 Z"
          fill="currentColor"
          fillOpacity="0.9"
        />
      );
    case 'short':
    default:
      return (
        <path
          d="M38 46 C38 25, 82 25, 82 46 C73 37, 47 37, 38 46 Z"
          fill="currentColor"
          fillOpacity="0.88"
        />
      );
  }
}

function MotifGlyph({ motif }: { motif: PioneerSketchStyle['motif'] }) {
  switch (motif) {
    case 'code':
      return <path d="M97 20 L92 24 L97 28 M104 20 L109 24 L104 28" stroke="#C53A13" strokeWidth="1.6" fill="none" strokeLinecap="round" />;
    case 'neural':
      return (
        <g stroke="#C53A13" strokeWidth="1.3" fill="#C53A13">
          <circle cx="94" cy="20" r="1.8" />
          <circle cx="106" cy="20" r="1.8" />
          <circle cx="100" cy="29" r="1.8" />
          <line x1="94" y1="20" x2="106" y2="20" />
          <line x1="94" y1="20" x2="100" y2="29" />
          <line x1="106" y1="20" x2="100" y2="29" />
        </g>
      );
    case 'chart':
      return (
        <g fill="#C53A13">
          <rect x="93" y="25" width="3" height="6" />
          <rect x="98.5" y="21" width="3" height="10" />
          <rect x="104" y="17" width="3" height="14" />
        </g>
      );
    case 'shield':
      return <path d="M100 16 L107 19 V24 C107 28 103.5 30.5 100 32 C96.5 30.5 93 28 93 24 V19 Z" stroke="#C53A13" strokeWidth="1.5" fill="none" />;
    case 'pen':
      return <path d="M94 30 L105 18 L108 21 L97 32 L93 33 Z" stroke="#C53A13" strokeWidth="1.4" fill="none" />;
    case 'cloud':
      return <path d="M94 29 H107 A3.5 3.5 0 0 0 106 22.5 A4.5 4.5 0 0 0 97.5 21 A3.5 3.5 0 0 0 94 29 Z" stroke="#C53A13" strokeWidth="1.4" fill="none" />;
    case 'medical':
      return <path d="M100 18 V30 M94 24 H106" stroke="#C53A13" strokeWidth="2.4" strokeLinecap="round" />;
    case 'arch':
      return <path d="M93 31 V23 A7 7 0 0 1 107 23 V31" stroke="#C53A13" strokeWidth="1.5" fill="none" />;
    case 'leaf':
      return <path d="M94 30 C94 21, 102 17, 108 17 C108 25, 102 30, 94 30 Z" stroke="#C53A13" strokeWidth="1.4" fill="none" />;
    case 'rocket':
      return <path d="M100 16 C104 20 105 26 103 31 H97 C95 26 96 20 100 16 Z" stroke="#C53A13" strokeWidth="1.4" fill="none" />;
    case 'scales':
      return <path d="M100 17 V31 M93 20 H107 M93 20 L91 26 H95 Z M107 20 L105 26 H109 Z" stroke="#C53A13" strokeWidth="1.3" fill="none" />;
    case 'book':
      return <path d="M93 20 H100 V30 H93 Z M100 20 H107 V30 H100 Z" stroke="#C53A13" strokeWidth="1.4" fill="none" />;
    case 'gear':
    case 'ledger':
    case 'press':
    case 'mind':
    default:
      return <circle cx="100" cy="24" r="6" stroke="#C53A13" strokeWidth="1.5" fill="none" strokeDasharray="2.5 2" />;
  }
}

export function PioneerSketch({ name, sketch }: PioneerSketchProps) {
  return (
    <div
      className="w-20 h-24 sm:w-24 sm:h-28 shrink-0 border border-[#151412] dark:border-[#DED6C8] bg-[#F6F1E7] dark:bg-[#181512] text-[#151412] dark:text-[#F4EFE6] p-1"
      aria-label={`Editorial ink sketch portrait of ${name}`}
    >
      <svg viewBox="0 0 120 132" className="w-full h-full" role="img" aria-label={`Sketch of ${name}`}>
        {/* Engraving crosshatch background lines */}
        <g stroke="currentColor" strokeOpacity="0.14" strokeWidth="1">
          <line x1="8" y1="22" x2="36" y2="8" />
          <line x1="8" y1="36" x2="48" y2="12" />
          <line x1="8" y1="50" x2="32" y2="34" />
          <line x1="76" y1="58" x2="112" y2="36" />
          <line x1="82" y1="74" x2="112" y2="54" />
          <line x1="12" y1="112" x2="34" y2="96" />
          <line x1="86" y1="114" x2="112" y2="96" />
        </g>

        {/* Subtle inner engraving frame */}
        <rect x="4" y="4" width="112" height="124" fill="none" stroke="currentColor" strokeOpacity="0.32" strokeWidth="1" />

        {/* Field vignette emblem in top-right corner */}
        <MotifGlyph motif={sketch.motif} />

        {/* Shoulders & Collar */}
        {sketch.collar === 'turtleneck' ? (
          <g>
            <path d="M22 126 C24 96, 40 88, 60 88 C80 88, 96 96, 98 126 Z" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.6" />
            <rect x="48" y="76" width="24" height="16" rx="2" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="1.5" />
          </g>
        ) : (
          <g>
            <path d="M20 126 C23 96, 40 88, 60 88 C80 88, 97 96, 100 126 Z" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.6" />
            {/* Collar lapels */}
            <path d="M47 88 L60 112 L73 88" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <path d="M40 93 L49 112 L57 107" fill="none" stroke="currentColor" strokeWidth="1.2" />
            <path d="M80 93 L71 112 L63 107" fill="none" stroke="currentColor" strokeWidth="1.2" />
          </g>
        )}

        {/* Neck */}
        <path d="M51 74 V89 H69 V74" fill="#FBF8F1" fillOpacity="0.15" stroke="currentColor" strokeWidth="1.5" />

        {/* Head silhouette */}
        <ellipse cx="60" cy="54" rx="20" ry="24" fill="#FBF8F1" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.8" />

        {/* Hair engraving */}
        <HairContour hair={sketch.hair} />

        {/* Facial ink line details (editorial sketch minimalism) */}
        <g stroke="currentColor" strokeLinecap="round" fill="none">
          {/* Eyebrows */}
          <path d="M48 49 Q52 47 56 49" strokeWidth="1.4" />
          <path d="M64 49 Q68 47 72 49" strokeWidth="1.4" />
          {/* Eyes */}
          <circle cx="52" cy="53" r="1.4" fill="currentColor" />
          <circle cx="68" cy="53" r="1.4" fill="currentColor" />
          {/* Nose shadow stroke */}
          <path d="M60 52 V61 L63 62" strokeWidth="1.3" />
          {/* Gentle confident smile */}
          <path d="M54 67 Q60 70 66 67" strokeWidth="1.4" />
          {/* Cheek hatching */}
          <line x1="44" y1="60" x2="48" y2="62" strokeOpacity="0.45" strokeWidth="1" />
          <line x1="44" y1="63" x2="48" y2="65" strokeOpacity="0.45" strokeWidth="1" />
        </g>

        {/* Optional Eyeglasses */}
        {sketch.glasses && (
          <g stroke="currentColor" strokeWidth="1.4" fill="none">
            <rect x="45.5" y="49.5" width="12" height="8" rx="1.5" />
            <rect x="62.5" y="49.5" width="12" height="8" rx="1.5" />
            <line x1="57.5" y1="53" x2="62.5" y2="53" />
          </g>
        )}
      </svg>
    </div>
  );
}
