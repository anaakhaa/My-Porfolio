import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { STANDARD_EASE } from './motionPrimitives';
import { studioAudio } from '../utils/studioAudio';

interface ScrollToTopButtonProps {
  /** Shifts upward cleanly when the floating Owner Studio bar is visible */
  elevateAboveOwnerBar?: boolean;
}

export const ScrollToTopButton: React.FC<ScrollToTopButtonProps> = ({
  elevateAboveOwnerBar = false,
}) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const updateVisibility = () => {
      const heroEl = document.getElementById('home');
      const heroThreshold = heroEl
        ? Math.max(heroEl.offsetTop + heroEl.offsetHeight - 160, 400)
        : 560;
      setVisible(window.scrollY > heroThreshold);
    };

    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    window.addEventListener('resize', updateVisibility, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateVisibility);
      window.removeEventListener('resize', updateVisibility);
    };
  }, []);

  const handleScrollToTop = () => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          key="scroll-to-top"
          initial={{ opacity: 0, y: 14, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.9 }}
          transition={{ duration: 0.22, ease: STANDARD_EASE }}
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.94 }}
          onClick={() => {
            studioAudio.playWhoosh();
            handleScrollToTop();
          }}
          aria-label="Scroll to top"
          title="Back to top"
          data-cursor-label="Top"
          className={`fixed right-4 sm:right-5 z-40 w-11 h-11 rounded-2xl bg-white/95 dark:bg-[#12151A]/95 backdrop-blur-md border border-[#E5E7EB] dark:border-[#222730] hover:border-[#2563EB] dark:hover:border-[#3B82F6] hover:bg-[#EFF6FF] dark:hover:bg-[#172554]/50 text-[#2563EB] dark:text-[#3B82F6] shadow-lg shadow-[#111317]/10 dark:shadow-black/50 flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:focus-visible:ring-[#3B82F6] print:hidden ${
            elevateAboveOwnerBar ? 'bottom-20' : 'bottom-4 sm:bottom-5'
          }`}
        >
          <ArrowUp className="w-5 h-5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};
