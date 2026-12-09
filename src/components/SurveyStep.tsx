import { motion } from 'motion/react';
import type { ReactNode } from 'react';

interface SurveyStepProps {
  stepKey: string;
  stepNumber: number;
  kicker: string;
  headline: string;
  instruction: string;
  direction: number;
  children: ReactNode;
}

const CURL_EASE = [0.22, 1, 0.36, 1] as const;

export function SurveyStep({
  stepKey,
  stepNumber,
  kicker,
  headline,
  instruction,
  direction,
  children,
}: SurveyStepProps) {
  const forward = direction >= 0;

  return (
    <div
      key={stepKey}
      style={{
        perspective: '2200px',
        perspectiveOrigin: forward ? '12% 220px' : '88% 220px',
      }}
    >
      <motion.div
        initial={{
          opacity: 0,
          rotateY: forward ? 28 : -28,
          rotateX: 1,
          skewY: forward ? 1 : -1,
          x: forward ? 18 : -18,
          scale: 0.98,
        }}
        animate={{
          opacity: 1,
          rotateY: 0,
          rotateX: 0,
          skewY: 0,
          x: 0,
          scale: 1,
        }}
        exit={{
          opacity: 0,
          rotateY: forward ? -34 : 34,
          rotateX: -1,
          skewY: forward ? -1.2 : 1.2,
          x: forward ? -18 : 18,
          scale: 0.97,
        }}
        transition={{ duration: 0.4, ease: CURL_EASE }}
        style={{
          transformOrigin: forward ? 'left center' : 'right center',
          transformStyle: 'preserve-3d',
          willChange: 'transform, opacity',
        }}
        className="relative w-full"
      >
        {/* Subtle curl shadow sweep during dispatch page turn */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden z-20"
        >
          <motion.div
            initial={{ opacity: 0.8, x: forward ? '14%' : '-14%' }}
            animate={{ opacity: 0, x: '0%' }}
            exit={{ opacity: 0.85, x: forward ? '-12%' : '12%' }}
            transition={{ duration: 0.4, ease: CURL_EASE }}
            style={{
              background: forward
                ? 'linear-gradient(105deg, transparent 48%, var(--curl-sheen) 74%, var(--curl-edge) 100%)'
                : 'linear-gradient(-105deg, transparent 48%, var(--curl-sheen) 74%, var(--curl-edge) 100%)',
              willChange: 'transform, opacity',
            }}
            className="absolute inset-0"
          />
        </div>

        <div className="border-b border-[#D6CFC1] dark:border-[#38322B] pb-5 mb-6">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C574E] dark:text-[#A89F91] mb-2">
            <span className="font-mono font-semibold text-[#C53A13] dark:text-[#EB6842] tabular-nums">
              Dispatch {String(stepNumber).padStart(2, '0')}
            </span>
            <span aria-hidden="true">·</span>
            <span className="uppercase tracking-[0.14em] font-medium">{kicker}</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#151412] dark:text-[#F4EFE6] leading-tight text-balance mb-2">
            {headline}
          </h2>
          <p className="text-sm sm:text-base text-[#3F3D39] dark:text-[#D5CEC2] max-w-2xl leading-relaxed">
            {instruction}
          </p>
        </div>

        {children}
      </motion.div>
    </div>
  );
}

