import { useState } from 'react';
import { Compass } from 'lucide-react';
import type { CareerPath, EditorialSvgMotif } from '../types/gazette';

function SketchBackdrop({ motif }: { motif: EditorialSvgMotif }) {
  const hatchId = `hatch-${motif}`;
  const crossId = `cross-${motif}`;
  const gridId = `grid-${motif}`;

  return (
    <>
      <defs>
        <pattern id={hatchId} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <line x1="0" y1="0" x2="0" y2="6" className="stroke-[#151412] dark:stroke-[#DED6C8]" strokeWidth="0.7" strokeOpacity="0.28" />
        </pattern>
        <pattern id={crossId} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(28)">
          <line x1="0" y1="0" x2="0" y2="7" className="stroke-[#151412] dark:stroke-[#DED6C8]" strokeWidth="0.65" strokeOpacity="0.32" />
          <line x1="0" y1="0" x2="7" y2="0" className="stroke-[#151412] dark:stroke-[#DED6C8]" strokeWidth="0.65" strokeOpacity="0.24" />
        </pattern>
        <pattern id={gridId} width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" className="stroke-[#151412] dark:stroke-[#DED6C8]" strokeWidth="0.5" strokeOpacity="0.09" />
        </pattern>
      </defs>

      {/* Warm newsprint plate + light drafting grid */}
      <rect width="400" height="300" className="fill-[#F5EFE2] dark:fill-[#1D1915]" />
      <rect x="14" y="14" width="372" height="272" fill={`url(#${gridId})`} />

      {/* Etched double-rule plate frame with registration tick marks */}
      <rect
        x="14"
        y="14"
        width="372"
        height="272"
        fill="none"
        className="stroke-[#151412] dark:stroke-[#DED6C8]"
        strokeWidth="1.2"
        strokeOpacity="0.55"
      />
      <rect
        x="19"
        y="19"
        width="362"
        height="262"
        fill="none"
        className="stroke-[#151412] dark:stroke-[#DED6C8]"
        strokeWidth="0.6"
        strokeDasharray="3 3"
        strokeOpacity="0.4"
      />
      <g className="stroke-[#151412] dark:stroke-[#DED6C8]" strokeWidth="0.9" strokeOpacity="0.5">
        <line x1="8" y1="14" x2="22" y2="14" />
        <line x1="14" y1="8" x2="14" y2="22" />
        <line x1="378" y1="14" x2="392" y2="14" />
        <line x1="386" y1="8" x2="386" y2="22" />
        <line x1="8" y1="286" x2="22" y2="286" />
        <line x1="14" y1="278" x2="14" y2="292" />
        <line x1="378" y1="286" x2="392" y2="286" />
        <line x1="386" y1="278" x2="386" y2="292" />
      </g>
    </>
  );
}

function MotifSvg({ motif }: { motif: EditorialSvgMotif }) {
  const hatch = `url(#hatch-${motif})`;
  const cross = `url(#cross-${motif})`;

  switch (motif) {
    case 'cloud':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <SketchBackdrop motif={motif} />
          <g className="stroke-[#151412] dark:stroke-[#DED6C8]" fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* Upper vaulted cloud structure with engraved contour lines */}
            <path
              d="M116 122 C88 122 72 103 80 82 C88 61 116 56 134 69 C150 38 205 34 232 62 C250 49 282 56 292 78 C316 80 330 100 322 117 C317 125 304 128 290 128 L116 128 Z"
              className="fill-[#FFFDF8] dark:fill-[#26211B]"
              strokeWidth="2"
            />
            <path
              d="M120 122 C102 120 90 105 94 90 C99 76 118 71 132 80"
              strokeWidth="0.9"
              strokeOpacity="0.65"
            />
            <path d="M150 66 Q188 48 222 70" strokeWidth="0.9" strokeDasharray="3 2" />
            <circle cx="200" cy="92" r="21" fill="#C53A13" fillOpacity="0.16" stroke="#C53A13" strokeWidth="1.5" />
            <circle cx="200" cy="92" r="10" stroke="#C53A13" strokeWidth="1.3" />
            <line x1="172" y1="92" x2="228" y2="92" stroke="#C53A13" strokeWidth="1" strokeDasharray="2 2" />

            {/* Routing fiber packet conduits */}
            <path d="M135 128 C135 152 94 148 94 174" strokeWidth="1.5" />
            <path d="M200 128 L200 174" stroke="#C53A13" strokeWidth="2" />
            <path d="M265 128 C265 152 306 148 306 174" strokeWidth="1.5" />
            <circle cx="135" cy="145" r="3" className="fill-[#151412] dark:fill-[#DED6C8]" stroke="none" />
            <circle cx="200" cy="151" r="4" fill="#C53A13" stroke="none" />
            <circle cx="265" cy="145" r="3" className="fill-[#151412] dark:fill-[#DED6C8]" stroke="none" />

            {/* Three isometric container / cluster nodes with hatched sides */}
            {[
              { x: 54, accent: false },
              { x: 160, accent: true },
              { x: 266, accent: false },
            ].map(({ x, accent }) => (
              <g key={x}>
                {/* Top isometric lid */}
                <polygon
                  points={`${x},190 ${x + 40},173 ${x + 80},190 ${x + 40},207`}
                  className="fill-[#FFFDF8] dark:fill-[#2B251E]"
                  stroke={accent ? '#C53A13' : undefined}
                  strokeWidth="1.6"
                />
                {/* Left shaded wall */}
                <polygon
                  points={`${x},190 ${x + 40},207 ${x + 40},256 ${x},239`}
                  className="fill-[#FFFDF8] dark:fill-[#241F19]"
                  stroke={accent ? '#C53A13' : undefined}
                  strokeWidth="1.6"
                />
                <polygon points={`${x},190 ${x + 40},207 ${x + 40},256 ${x},239`} fill={hatch} stroke="none" />
                {/* Right cross-hatched wall */}
                <polygon
                  points={`${x + 40},207 ${x + 80},190 ${x + 80},239 ${x + 40},256`}
                  className="fill-[#EAE2D2] dark:fill-[#1B1713]"
                  stroke={accent ? '#C53A13' : undefined}
                  strokeWidth="1.6"
                />
                <polygon points={`${x + 40},207 ${x + 80},190 ${x + 80},239 ${x + 40},256`} fill={cross} stroke="none" />
                {/* Server rack louvres */}
                <line x1={x + 8} y1="206" x2={x + 32} y2="216" stroke={accent ? '#C53A13' : undefined} strokeWidth="1.2" />
                <line x1={x + 8} y1="217" x2={x + 32} y2="227" stroke={accent ? '#C53A13' : undefined} strokeWidth="1.2" />
                <line x1={x + 8} y1="228" x2={x + 32} y2="238" stroke={accent ? '#C53A13' : undefined} strokeWidth="1.2" />
                <circle cx={x + 40} cy="190" r="4" fill={accent ? '#C53A13' : 'none'} stroke={accent ? '#C53A13' : undefined} strokeWidth="1.3" />
              </g>
            ))}

            {/* Mesh interconnect horizontal baseline */}
            <path d="M94 256 Q200 278 306 256" strokeWidth="1.2" strokeDasharray="4 3" stroke="#C53A13" />
          </g>
        </svg>
      );

    case 'backend':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <SketchBackdrop motif={motif} />
          <g className="stroke-[#151412] dark:stroke-[#DED6C8]" fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* Left: Client Terminal / Request Frame */}
            <rect x="34" y="64" width="94" height="148" className="fill-[#FFFDF8] dark:fill-[#26211B]" strokeWidth="1.8" />
            <rect x="34" y="64" width="94" height="18" fill={hatch} strokeWidth="1.2" />
            <circle cx="44" cy="73" r="2.5" fill="#C53A13" stroke="none" />
            <circle cx="53" cy="73" r="2.5" className="fill-[#151412] dark:fill-[#DED6C8]" stroke="none" />
            <path d="M46 98 L54 104 L46 110" stroke="#C53A13" strokeWidth="1.6" />
            <line x1="60" y1="104" x2="114" y2="104" strokeWidth="1.3" />
            <line x1="46" y1="122" x2="108" y2="122" strokeWidth="1" strokeOpacity="0.65" />
            <line x1="46" y1="136" x2="116" y2="136" strokeWidth="1" strokeOpacity="0.65" />
            {/* Payload braces */}
            <path d="M54 156 C46 156 49 169 44 172 C49 175 46 188 54 188" stroke="#C53A13" strokeWidth="1.5" />
            <path d="M108 156 C116 156 113 169 118 172 C113 175 116 188 108 188" stroke="#C53A13" strokeWidth="1.5" />
            <line x1="62" y1="166" x2="100" y2="166" strokeWidth="1.2" />
            <line x1="62" y1="178" x2="92" y2="178" strokeWidth="1.2" />

            {/* Center: API Router Hub + Auth Seal */}
            <circle cx="200" cy="136" r="36" className="fill-[#FFFDF8] dark:fill-[#26211B]" strokeWidth="1.8" />
            <circle cx="200" cy="136" r="28" fill={cross} strokeWidth="0.9" strokeDasharray="3 2" />
            <circle cx="200" cy="136" r="16" fill="#C53A13" fillOpacity="0.16" stroke="#C53A13" strokeWidth="1.6" />
            {/* Router arrows */}
            <line x1="128" y1="104" x2="168" y2="122" stroke="#C53A13" strokeWidth="1.8" />
            <polygon points="168,122 159,115 162,124" fill="#C53A13" stroke="none" />
            <line x1="168" y1="150" x2="128" y2="170" strokeWidth="1.5" />
            <polygon points="128,170 137,171 134,162" className="fill-[#151412] dark:fill-[#DED6C8]" stroke="none" />

            <line x1="234" y1="118" x2="274" y2="86" stroke="#C53A13" strokeWidth="1.7" />
            <line x1="236" y1="136" x2="274" y2="136" strokeWidth="1.6" />
            <line x1="234" y1="154" x2="274" y2="188" strokeWidth="1.6" />

            {/* Right: 3 Stacked Relational Database Cylinders */}
            {[
              { y: 66, accent: false },
              { y: 120, accent: true },
              { y: 174, accent: false },
            ].map(({ y, accent }) => (
              <g key={y}>
                <path
                  d={`M276 ${y + 12} L276 ${y + 42} A46 12 0 0 0 368 ${y + 42} L368 ${y + 12}`}
                  className="fill-[#FFFDF8] dark:fill-[#26211B]"
                  stroke={accent ? '#C53A13' : undefined}
                  strokeWidth="1.7"
                />
                <path
                  d={`M322 ${y + 24} L322 ${y + 54} A46 12 0 0 0 368 ${y + 42} L368 ${y + 12} A46 12 0 0 1 322 ${y + 24} Z`}
                  fill={hatch}
                  stroke="none"
                />
                <ellipse
                  cx="322"
                  cy={y + 12}
                  rx="46"
                  ry="12"
                  className="fill-[#FBF8F1] dark:fill-[#2D2720]"
                  stroke={accent ? '#C53A13' : undefined}
                  strokeWidth="1.7"
                />
                <path
                  d={`M276 ${y + 26} A46 11 0 0 0 368 ${y + 26}`}
                  stroke={accent ? '#C53A13' : undefined}
                  strokeWidth="0.9"
                  strokeOpacity="0.65"
                />
              </g>
            ))}

            {/* Bottom queue & schema baseline */}
            <rect x="64" y="238" width="272" height="22" className="fill-[#FFFDF8] dark:fill-[#26211B]" strokeWidth="1.4" />
            <rect x="74" y="243" width="42" height="12" fill="#C53A13" fillOpacity="0.22" stroke="#C53A13" strokeWidth="1.1" />
            <rect x="124" y="243" width="42" height="12" fill={hatch} strokeWidth="1.1" />
            <rect x="174" y="243" width="42" height="12" fill={hatch} strokeWidth="1.1" />
            <line x1="230" y1="249" x2="324" y2="249" strokeDasharray="3 2" strokeWidth="1.2" />
          </g>
        </svg>
      );

    case 'mobile':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <SketchBackdrop motif={motif} />
          <g className="stroke-[#151412] dark:stroke-[#DED6C8]" fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* Construction reachability arcs behind phone */}
            <circle cx="240" cy="240" r="145" strokeDasharray="4 4" strokeOpacity="0.35" strokeWidth="1.1" />
            <circle cx="240" cy="240" r="95" stroke="#C53A13" strokeDasharray="3 3" strokeOpacity="0.65" strokeWidth="1.3" />

            {/* Left Drafting Callout Card */}
            <rect x="44" y="64" width="92" height="118" className="fill-[#FFFDF8] dark:fill-[#26211B]" strokeWidth="1.5" />
            <rect x="52" y="74" width="76" height="32" fill={cross} strokeWidth="1.1" />
            <line x1="52" y1="120" x2="116" y2="120" stroke="#C53A13" strokeWidth="1.8" />
            <line x1="52" y1="134" x2="108" y2="134" strokeWidth="1.1" />
            <line x1="52" y1="146" x2="96" y2="146" strokeWidth="1.1" />
            <line x1="52" y1="164" x2="124" y2="164" strokeWidth="1" strokeDasharray="2 2" />
            <path d="M136 96 L158 96" stroke="#C53A13" strokeWidth="1.5" />

            {/* Main Perspective Smartphone Chassis */}
            <rect x="164" y="42" width="128" height="226" rx="16" className="fill-[#EAE2D2] dark:fill-[#15120F]" strokeWidth="1.5" transform="translate(6,6)" />
            <rect x="164" y="42" width="128" height="226" rx="16" className="fill-[#FFFDF8] dark:fill-[#26211B]" strokeWidth="2.1" />
            <rect x="174" y="58" width="108" height="190" rx="6" strokeWidth="1.2" />
            {/* Notch & speaker */}
            <line x1="212" y1="50" x2="244" y2="50" strokeWidth="2" />
            {/* Hero banner on phone screen */}
            <rect x="183" y="68" width="90" height="44" fill="#C53A13" fillOpacity="0.16" stroke="#C53A13" strokeWidth="1.5" />
            <path d="M188 102 L208 84 L224 96 L244 76 L268 102" stroke="#C53A13" strokeWidth="1.4" />
            {/* Stacked list cards */}
            <rect x="183" y="122" width="42" height="40" fill={hatch} strokeWidth="1.2" />
            <rect x="231" y="122" width="42" height="40" className="fill-[#FFFDF8] dark:fill-[#2B251E]" strokeWidth="1.2" />
            <line x1="183" y1="176" x2="273" y2="176" strokeWidth="1.4" />
            <line x1="183" y1="188" x2="246" y2="188" strokeWidth="1.1" />
            <line x1="183" y1="200" x2="262" y2="200" strokeWidth="1.1" />
            {/* Bottom 4-icon tab bar */}
            <line x1="174" y1="224" x2="282" y2="224" strokeWidth="1" />
            <circle cx="195" cy="236" r="5" fill="#C53A13" stroke="none" />
            <rect x="214" y="231" width="10" height="10" strokeWidth="1.2" />
            <rect x="236" y="231" width="10" height="10" strokeWidth="1.2" />
            <circle cx="262" cy="236" r="5" strokeWidth="1.2" />

            {/* Right: Exploded Floating Screen Card + Drafting Stylus */}
            <rect x="306" y="120" width="60" height="84" className="fill-[#FFFDF8] dark:fill-[#26211B]" stroke="#C53A13" strokeWidth="1.5" />
            <line x1="314" y1="136" x2="356" y2="136" stroke="#C53A13" strokeWidth="1.5" />
            <rect x="314" y="148" width="42" height="24" fill={cross} strokeWidth="1" />
            <line x1="314" y1="184" x2="348" y2="184" strokeWidth="1.2" />
            <path d="M292 158 L306 158" stroke="#C53A13" strokeDasharray="2 2" strokeWidth="1.4" />
            {/* Tilted stylus sketch */}
            <polygon points="318,46 330,42 356,96 348,104 340,98" className="fill-[#FFFDF8] dark:fill-[#2B251E]" strokeWidth="1.5" />
            <line x1="348" y1="104" x2="356" y2="112" stroke="#C53A13" strokeWidth="1.6" />
          </g>
        </svg>
      );

    case 'product':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <SketchBackdrop motif={motif} />
          <g className="stroke-[#151412] dark:stroke-[#DED6C8]" fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* Top-left: 2x2 Impact vs Effort Priority Matrix */}
            <line x1="50" y1="158" x2="188" y2="158" strokeWidth="1.8" />
            <line x1="50" y1="158" x2="50" y2="42" strokeWidth="1.8" />
            <line x1="119" y1="44" x2="119" y2="158" strokeDasharray="3 3" strokeOpacity="0.5" strokeWidth="1" />
            <line x1="50" y1="100" x2="186" y2="100" strokeDasharray="3 3" strokeOpacity="0.5" strokeWidth="1" />
            {/* Sticky blocks pinned inside matrix */}
            <rect x="64" y="54" width="44" height="34" fill="#C53A13" fillOpacity="0.18" stroke="#C53A13" strokeWidth="1.5" />
            <circle cx="86" cy="60" r="3" fill="#C53A13" stroke="none" />
            <rect x="128" y="64" width="46" height="28" className="fill-[#FFFDF8] dark:fill-[#26211B]" strokeWidth="1.4" />
            <rect x="132" y="110" width="42" height="32" fill={hatch} strokeWidth="1.3" />
            <path d="M58 144 Q112 108 176 58" stroke="#C53A13" strokeWidth="1.7" strokeDasharray="4 3" />

            {/* Top-right: User Discovery Funnel & Persona Frame */}
            <polygon points="222,50 356,50 328,96 250,96" className="fill-[#FFFDF8] dark:fill-[#26211B]" strokeWidth="1.6" />
            <polygon points="252,102 326,102 308,136 270,136" fill={hatch} strokeWidth="1.5" />
            <polygon points="272,142 306,142 298,168 280,168" fill="#C53A13" fillOpacity="0.22" stroke="#C53A13" strokeWidth="1.5" />
            <line x1="289" y1="168" x2="289" y2="186" stroke="#C53A13" strokeWidth="1.5" />

            {/* Bottom: Horizontal Roadmap Release Timeline with Milestones */}
            <rect x="44" y="194" width="312" height="68" className="fill-[#FFFDF8] dark:fill-[#26211B]" strokeWidth="1.6" />
            <line x1="62" y1="228" x2="338" y2="228" strokeWidth="1.8" />
            {[
              { x: 84, w: 60, y: 205, accent: false },
              { x: 158, w: 72, y: 237, accent: true },
              { x: 244, w: 78, y: 205, accent: false },
            ].map((bar, idx) => (
              <g key={idx}>
                <circle cx={bar.x + 12} cy="228" r="5.5" fill={bar.accent ? '#C53A13' : undefined} className={bar.accent ? '' : 'fill-[#FFFDF8] dark:fill-[#26211B]'} stroke={bar.accent ? '#C53A13' : undefined} strokeWidth="1.6" />
                <rect
                  x={bar.x}
                  y={bar.y}
                  width={bar.w}
                  height="16"
                  fill={bar.accent ? '#C53A13' : cross}
                  fillOpacity={bar.accent ? 0.2 : 1}
                  stroke={bar.accent ? '#C53A13' : undefined}
                  strokeWidth="1.3"
                />
              </g>
            ))}
          </g>
        </svg>
      );

    case 'devops':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <SketchBackdrop motif={motif} />
          <g className="stroke-[#151412] dark:stroke-[#DED6C8]" fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* Infinity / Dual Precision Gear Train */}
            {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              const x1 = 132 + Math.cos(rad) * 48;
              const y1 = 128 + Math.sin(rad) * 48;
              const x2 = 132 + Math.cos(rad) * 58;
              const y2 = 128 + Math.sin(rad) * 58;
              return <line key={`l-${deg}`} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth="3.5" />;
            })}
            <circle cx="132" cy="128" r="46" className="fill-[#FFFDF8] dark:fill-[#26211B]" strokeWidth="1.8" />
            <circle cx="132" cy="128" r="32" fill={hatch} strokeWidth="1.2" />
            <circle cx="132" cy="128" r="14" stroke="#C53A13" fill="#C53A13" fillOpacity="0.2" strokeWidth="1.8" />

            {[0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              const x1 = 268 + Math.cos(rad) * 42;
              const y1 = 128 + Math.sin(rad) * 42;
              const x2 = 268 + Math.cos(rad) * 51;
              const y2 = 128 + Math.sin(rad) * 51;
              return <line key={`r-${deg}`} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth="3.2" stroke="#C53A13" />;
            })}
            <circle cx="268" cy="128" r="40" className="fill-[#FFFDF8] dark:fill-[#26211B]" stroke="#C53A13" strokeWidth="1.8" />
            <circle cx="268" cy="128" r="24" fill={cross} strokeWidth="1.2" />
            <circle cx="268" cy="128" r="11" className="fill-[#151412] dark:fill-[#DED6C8]" stroke="none" />

            {/* Continuous Delivery Pipeline Crossing */}
            <path d="M132 82 C178 82 222 170 268 168" stroke="#C53A13" strokeWidth="2.2" />
            <path d="M132 174 C178 174 222 86 268 88" strokeWidth="1.8" />
            <circle cx="200" cy="128" r="6" fill="#C53A13" stroke="none" />

            {/* Bottom Left: Telemetry Oscilloscope CRT Box */}
            <rect x="48" y="198" width="168" height="64" className="fill-[#FFFDF8] dark:fill-[#26211B]" strokeWidth="1.6" />
            <path d="M58 232 L84 232 L92 212 L102 248 L112 220 L120 232 L152 232 L160 210 L170 246 L180 228 L206 228" stroke="#C53A13" strokeWidth="1.8" />
            <line x1="58" y1="252" x2="206" y2="252" strokeDasharray="2 3" strokeOpacity="0.45" strokeWidth="1" />

            {/* Bottom Right: Analog Uptime Dial Gauge */}
            <path d="M254 256 A52 52 0 0 1 358 256 Z" className="fill-[#FFFDF8] dark:fill-[#26211B]" strokeWidth="1.6" />
            <path d="M266 256 A40 40 0 0 1 346 256" stroke="#C53A13" strokeWidth="3" strokeDasharray="16 6" />
            <line x1="306" y1="256" x2="334" y2="222" stroke="#C53A13" strokeWidth="2.2" />
            <circle cx="306" cy="256" r="5" className="fill-[#151412] dark:fill-[#DED6C8]" stroke="none" />
          </g>
        </svg>
      );

    case 'lawpolicy':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <SketchBackdrop motif={motif} />
          <g className="stroke-[#151412] dark:stroke-[#DED6C8]" fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* Classical Pediment & Portico */}
            <polygon points="200,32 346,82 54,82" className="fill-[#FFFDF8] dark:fill-[#26211B]" strokeWidth="2" />
            <polygon points="200,42 320,76 80,76" fill={hatch} strokeWidth="1" />
            <rect x="64" y="82" width="272" height="12" className="fill-[#FFFDF8] dark:fill-[#26211B]" strokeWidth="1.5" />

            {/* Fluted Columns Left & Right */}
            {[82, 294].map((x) => (
              <g key={x}>
                <rect x={x} y="94" width="24" height="148" className="fill-[#FFFDF8] dark:fill-[#26211B]" strokeWidth="1.5" />
                <line x1={x + 6} y1="98" x2={x + 6} y2="238" strokeWidth="0.9" strokeOpacity="0.6" />
                <line x1={x + 12} y1="98" x2={x + 12} y2="238" strokeWidth="0.9" strokeOpacity="0.6" />
                <line x1={x + 18} y1="98" x2={x + 18} y2="238" strokeWidth="0.9" strokeOpacity="0.6" />
              </g>
            ))}

            {/* Central Balanced Scales of Equity */}
            <line x1="200" y1="98" x2="200" y2="236" strokeWidth="2.6" />
            <rect x="148" y="236" width="104" height="16" fill={cross} strokeWidth="1.6" />
            <rect x="130" y="252" width="140" height="14" className="fill-[#151412] dark:fill-[#DED6C8]" strokeWidth="1.5" />

            {/* Ornate cross-beam */}
            <path d="M122 124 Q160 112 200 122 Q240 112 278 124" stroke="#C53A13" strokeWidth="2.4" />
            <circle cx="200" cy="118" r="6" fill="#C53A13" stroke="none" />

            {/* Left & Right suspended pans */}
            <line x1="126" y1="125" x2="98" y2="184" strokeWidth="1.2" />
            <line x1="126" y1="125" x2="154" y2="184" strokeWidth="1.2" />
            <path d="M94 184 A32 16 0 0 0 158 184 Z" fill="#C53A13" fillOpacity="0.2" stroke="#C53A13" strokeWidth="1.7" />
            <path d="M98 184 L154 184" stroke="#C53A13" strokeWidth="1.3" />

            <line x1="274" y1="125" x2="246" y2="184" strokeWidth="1.2" />
            <line x1="274" y1="125" x2="302" y2="184" strokeWidth="1.2" />
            <path d="M242 184 A32 16 0 0 0 306 184 Z" fill="#C53A13" fillOpacity="0.2" stroke="#C53A13" strokeWidth="1.7" />
            <path d="M246 184 L302 184" stroke="#C53A13" strokeWidth="1.3" />
          </g>
        </svg>
      );

    case 'psychology':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <SketchBackdrop motif={motif} />
          <g className="stroke-[#151412] dark:stroke-[#DED6C8]" fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* Anatomical Profile & Mind Mapping Sphere */}
            <path
              d="M142 254 L142 222 C110 212 92 180 94 140 C96 92 132 54 182 54 C236 54 274 92 272 142 C271 164 263 180 250 194 L258 214 L242 220 L240 236 L216 240 L214 254 Z"
              className="fill-[#FFFDF8] dark:fill-[#26211B]"
              strokeWidth="2"
            />
            {/* Engraved neural mesh inside head */}
            <circle cx="174" cy="122" r="38" fill={hatch} stroke="#C53A13" strokeWidth="1.4" strokeDasharray="3 2" />
            <circle cx="204" cy="138" r="32" fill="#C53A13" fillOpacity="0.14" stroke="#C53A13" strokeWidth="1.4" />
            <path d="M146 112 L176 104 L208 128 L184 152 L152 138 Z" strokeWidth="1.2" />
            <circle cx="176" cy="104" r="4" fill="#C53A13" stroke="none" />
            <circle cx="208" cy="128" r="4" fill="#C53A13" stroke="none" />
            <circle cx="152" cy="138" r="3.5" className="fill-[#151412] dark:fill-[#DED6C8]" stroke="none" />
            <circle cx="184" cy="152" r="3.5" className="fill-[#151412] dark:fill-[#DED6C8]" stroke="none" />

            {/* Right: Behavioral Study Plot & Metronome/Observation Dial */}
            <rect x="284" y="62" width="84" height="84" className="fill-[#FFFDF8] dark:fill-[#26211B]" strokeWidth="1.5" />
            <circle cx="326" cy="104" r="28" strokeDasharray="3 2" strokeWidth="1.2" />
            <circle cx="326" cy="104" r="14" stroke="#C53A13" strokeWidth="1.3" />
            <line x1="326" y1="104" x2="344" y2="82" stroke="#C53A13" strokeWidth="2" />

            {/* Attention & Behavioral Wave Traces */}
            <rect x="266" y="166" width="102" height="88" className="fill-[#FFFDF8] dark:fill-[#26211B]" strokeWidth="1.5" />
            <path d="M276 226 Q296 182 316 220 T358 196" stroke="#C53A13" strokeWidth="2" />
            <path d="M276 238 Q304 214 330 234 T358 216" strokeWidth="1.2" strokeDasharray="3 2" />
            <line x1="276" y1="242" x2="358" y2="242" strokeWidth="1" />
          </g>
        </svg>
      );

    case 'education':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <SketchBackdrop motif={motif} />
          <g className="stroke-[#151412] dark:stroke-[#DED6C8]" fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* Open Teaching Folio with Ribbed Spine & Bookmark */}
            <path
              d="M54 96 Q126 78 200 106 L200 242 Q126 218 54 234 Z"
              className="fill-[#FFFDF8] dark:fill-[#26211B]"
              strokeWidth="2"
            />
            <path
              d="M346 96 Q274 78 200 106 L200 242 Q274 218 346 234 Z"
              className="fill-[#FFFDF8] dark:fill-[#26211B]"
              strokeWidth="2"
            />
            {/* Page thickness leaves underneath */}
            <path d="M46 102 L46 240 Q126 226 200 248 Q274 226 354 240 L354 102" strokeWidth="1.3" />
            {/* Left page lines + stepped mastery staircase */}
            <line x1="74" y1="124" x2="174" y2="132" strokeWidth="1.4" />
            <line x1="74" y1="142" x2="174" y2="150" strokeWidth="1.1" />
            <path d="M78 204 L106 204 L106 188 L134 188 L134 172 L162 172 L162 158" stroke="#C53A13" strokeWidth="2" />
            <circle cx="162" cy="158" r="4" fill="#C53A13" stroke="none" />

            {/* Right page geometric curriculum diagram + hatched block */}
            <rect x="224" y="128" width="98" height="44" fill={hatch} strokeWidth="1.2" />
            <circle cx="273" cy="150" r="16" className="fill-[#FFFDF8] dark:fill-[#26211B]" stroke="#C53A13" strokeWidth="1.5" />
            <line x1="224" y1="190" x2="322" y2="182" strokeWidth="1.2" />
            <line x1="224" y1="206" x2="302" y2="199" strokeWidth="1.2" />

            {/* Crimson bookmark ribbon hanging down */}
            <polygon points="210,104 224,104 224,258 217,246 210,258" fill="#C53A13" fillOpacity="0.88" stroke="#C53A13" strokeWidth="1" />

            {/* Top: Academic Mortarboard / Compass of Inquiry */}
            <polygon points="200,32 252,58 200,78 148,58" fill="#C53A13" fillOpacity="0.18" stroke="#C53A13" strokeWidth="1.8" />
            <path d="M168 66 L168 84 Q200 94 232 84 L232 66" className="fill-[#FFFDF8] dark:fill-[#26211B]" strokeWidth="1.4" />
            <line x1="252" y1="58" x2="252" y2="86" stroke="#C53A13" strokeWidth="1.6" />
            <circle cx="252" cy="88" r="3" fill="#C53A13" stroke="none" />
          </g>
        </svg>
      );
  }
}

export function CareerArtwork({
  career,
  className = '',
}: {
  career: CareerPath;
  className?: string;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  if (career.svgMotif && !career.imageUrl) {
    return (
      <div className={`w-full h-full overflow-hidden bg-[#F5EFE2] dark:bg-[#1D1915] ${className}`}>
        <MotifSvg motif={career.svgMotif} />
      </div>
    );
  }

  if (career.imageUrl && !imgFailed) {
    return (
      <img
        src={career.imageUrl}
        alt={`${career.title} editorial sketch illustration`}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`w-full h-full object-cover dark:brightness-[0.9] dark:contrast-[1.06] ${className}`}
      />
    );
  }

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#EFE9DC] dark:bg-[#1A1714]">
      <Compass className="w-8 h-8 text-[#C53A13] dark:text-[#EB6842] mb-2" />
      <span className="font-serif text-base font-bold text-[#151412] dark:text-[#F4EFE6]">
        {career.title}
      </span>
    </div>
  );
}
