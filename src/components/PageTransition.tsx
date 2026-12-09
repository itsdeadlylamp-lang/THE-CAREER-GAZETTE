import { motion } from 'motion/react';
import type { ReactNode } from 'react';

interface PageTransitionProps {
  children: ReactNode;
  className?: string;
}

const PAGE_TURN_EASE = [0.22, 1, 0.36, 1] as const;

export function PageTransition({ children, className = '' }: PageTransitionProps) {
  return (
    <div
      className={className}
      style={{
        perspective: '2400px',
        perspectiveOrigin: '12% 240px',
      }}
    >
      <motion.div
        initial={{
          opacity: 0,
          rotateY: 26,
          rotateX: 1,
          skewY: 0.9,
          x: 16,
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
          rotateY: -36,
          rotateX: -1.1,
          skewY: -1.2,
          x: -18,
          scale: 0.965,
        }}
        transition={{ duration: 0.44, ease: PAGE_TURN_EASE }}
        style={{
          transformOrigin: 'left center',
          transformStyle: 'preserve-3d',
          willChange: 'transform, opacity',
        }}
        className="relative"
      >
        {/* Left binding crease shadow that deepens as the sheet bends */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0.9 }}
          animate={{ opacity: 0 }}
          exit={{ opacity: 1 }}
          transition={{ duration: 0.44, ease: PAGE_TURN_EASE }}
          style={{
            background:
              'linear-gradient(to right, var(--curl-spine), var(--curl-spine-soft) 38%, transparent 100%)',
          }}
          className="pointer-events-none absolute inset-y-0 left-0 w-24 z-30"
        />

        {/* Sweeping highlight and underside curl shadow across the turning sheet */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden z-30"
        >
          <motion.div
            initial={{ opacity: 0.9, x: '16%' }}
            animate={{ opacity: 0, x: '-6%' }}
            exit={{ opacity: 0.95, x: '-14%' }}
            transition={{ duration: 0.46, ease: PAGE_TURN_EASE }}
            style={{
              background:
                'linear-gradient(106deg, transparent 42%, var(--curl-sheen) 68%, var(--curl-mid) 85%, var(--curl-edge) 100%)',
              willChange: 'transform, opacity',
            }}
            className="absolute inset-0"
          />
        </div>

        {children}
      </motion.div>
    </div>
  );
}

