import { motion } from 'motion/react';

interface ProgressIndicatorProps {
  currentStep: number;
  totalSteps: number;
  stepLabels?: string[];
  label?: string;
}

export function ProgressIndicator({
  currentStep,
  totalSteps,
  stepLabels,
  label = 'Edition Progress',
}: ProgressIndicatorProps) {
  const ratio = Math.min(1, Math.max(0, currentStep / totalSteps));
  const currentLabel = stepLabels?.[currentStep - 1];

  return (
    <div className="w-full">
      <div className="flex items-baseline justify-between gap-4 mb-2">
        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5C574E] dark:text-[#A89F91]">
          {label}
          {currentLabel ? ` · ${currentLabel}` : ''}
        </span>
        <span className="font-mono text-xs font-medium text-[#151412] dark:text-[#F4EFE6] tabular-nums">
          {String(currentStep).padStart(2, '0')} / {String(totalSteps).padStart(2, '0')}
        </span>
      </div>
      <div
        className="w-full h-1.5 bg-[#E6DEC8] dark:bg-[#2E2924] overflow-hidden"
        role="progressbar"
        aria-valuenow={currentStep}
        aria-valuemin={1}
        aria-valuemax={totalSteps}
      >
        <motion.div
          className="h-full bg-[#C53A13] origin-left"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: ratio }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </div>
  );
}
