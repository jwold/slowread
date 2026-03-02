import { useRef, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useUIStore, type PageIndex } from '../../store/ui-store';

interface PageShellProps {
  children: ReactNode[];
}

export function PageShell({ children }: PageShellProps) {
  const currentPage = useUIStore((s) => s.currentPage);
  const setCurrentPage = useUIStore((s) => s.setCurrentPage);
  const containerRef = useRef<HTMLDivElement>(null);

  function handleDragEnd(
    _: unknown,
    info: { offset: { x: number }; velocity: { x: number } }
  ) {
    const threshold = 50;
    const velocityThreshold = 300;

    if (
      info.offset.x < -threshold ||
      info.velocity.x < -velocityThreshold
    ) {
      // Swipe left -> next page
      if (currentPage < 3) {
        setCurrentPage((currentPage + 1) as PageIndex);
      }
    } else if (
      info.offset.x > threshold ||
      info.velocity.x > velocityThreshold
    ) {
      // Swipe right -> previous page
      if (currentPage > 0) {
        setCurrentPage((currentPage - 1) as PageIndex);
      }
    }
  }

  return (
    <div
      ref={containerRef}
      style={{
        flex: 1,
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div
          key={currentPage}
          initial={{ x: '100%', opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: '-100%', opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.2}
          onDragEnd={handleDragEnd}
          style={{
            position: 'absolute',
            inset: 0,
            overflowY: 'auto',
            overflowX: 'hidden',
            touchAction: 'pan-y',
          }}
        >
          <div
            style={{
              maxWidth: 'var(--max-width)',
              margin: '0 auto',
            }}
          >
            {children[currentPage]}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
