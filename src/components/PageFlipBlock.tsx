import { AnimatePresence, motion } from 'motion/react';
import type { ReactNode } from 'react';

interface PageFlipBlockProps {
  flipKey: string | number;
  children: ReactNode;
  axis?: 'horizontal' | 'vertical';
  className?: string;
}

const BLOCK_CURL_EASE = [0.22, 1, 0.36, 1] as const;

/**
 * 3D Newspaper Page-Flip container for tab switches, new blocks, and dynamic sections.
 */
export function PageFlipBlock({
  flipKey,
  children,
  axis = 'horizontal',
  className = '',
}: PageFlipBlockProps) {
  const isHorizontal = axis === 'horizontal';

  const initialState = isHorizontal
    ? { opacity: 0, rotateY: 26, rotateX: 1, skewY: 1, x: 16, scale: 0.985 }
    : { opacity: 0, rotateX: -20, skewX: 0.8, y: 12, scale: 0.985 };

  const exitState = isHorizontal
    ? { opacity: 0, rotateY: -30, rotateX: -1, skewY: -1.2, x: -16, scale: 0.975 }
    : { opacity: 0, rotateX: 18, skewX: -0.8, y: -12, scale: 0.975 };

  return (
    <div
      className={className}
      style={{
        perspective: '2000px',
        perspectiveOrigin: isHorizontal ? '15% 50%' : '50% 15%',
      }}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={flipKey}
          initial={initialState}
          animate={{
            opacity: 1,
            rotateY: 0,
            rotateX: 0,
            skewY: 0,
            skewX: 0,
            x: 0,
            y: 0,
            scale: 1,
          }}
          exit={exitState}
          transition={{ duration: 0.36, ease: BLOCK_CURL_EASE }}
          style={{
            transformOrigin: isHorizontal ? 'left center' : 'top center',
            transformStyle: 'preserve-3d',
            willChange: 'transform, opacity',
          }}
          className="relative"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden z-20"
          >
            <motion.div
              initial={{ opacity: 0.7 }}
              animate={{ opacity: 0 }}
              exit={{ opacity: 0.75 }}
              transition={{ duration: 0.34, ease: BLOCK_CURL_EASE }}
              style={{
                background: isHorizontal
                  ? 'linear-gradient(106deg, transparent 48%, var(--curl-sheen) 75%, var(--curl-edge) 100%)'
                  : 'linear-gradient(to bottom, var(--curl-spine-soft), transparent 45%, var(--curl-sheen) 100%)',
              }}
              className="absolute inset-0"
            />
          </div>

          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

