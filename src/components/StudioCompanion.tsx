import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { studioAudio } from '../utils/studioAudio';
import { SPRING_EASE } from './motionPrimitives';

interface StudioCompanionProps {
  reducedMotion?: boolean;
  mascotEnabled?: boolean;
  onToggleMascot?: () => void;
}

const THOUGHTS = [
  'Systems > Screens',
  'AI × Electronics',
  'Models, Data & Rules',
  'Open Worldwide',
];

/**
 * Interactive cursor-tracking companion inspired by M Pranav's portfolio.
 * Eyes smoothly track pointer coordinates with organic blink, playful ping on click,
 * and Send-off / Call-back comfort controls.
 */
export const StudioCompanion: React.FC<StudioCompanionProps> = ({
  reducedMotion = false,
  mascotEnabled = true,
  onToggleMascot,
}) => {
  const faceRef = useRef<HTMLButtonElement | null>(null);
  const leftPupilRef = useRef<HTMLSpanElement | null>(null);
  const rightPupilRef = useRef<HTMLSpanElement | null>(null);
  const [blinking, setBlinking] = useState(false);
  const [thoughtIndex, setThoughtIndex] = useState(0);

  useEffect(() => {
    if (!mascotEnabled || reducedMotion || typeof window === 'undefined') {
      if (leftPupilRef.current) leftPupilRef.current.style.transform = 'translate3d(0px, 0px, 0)';
      if (rightPupilRef.current) rightPupilRef.current.style.transform = 'translate3d(0px, 0px, 0)';
      return;
    }

    let rafId = 0;
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;

    const handlePointerMove = (e: MouseEvent) => {
      const el = faceRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const angle = Math.atan2(dy, dx);
      const dist = Math.min(Math.hypot(dx, dy) / 60, 1) * 3.5;
      targetX = Math.cos(angle) * dist;
      targetY = Math.sin(angle) * dist;
    };

    const tick = () => {
      curX += (targetX - curX) * 0.18;
      curY += (targetY - curY) * 0.18;
      const tx = `translate3d(${curX.toFixed(2)}px, ${curY.toFixed(2)}px, 0)`;
      if (leftPupilRef.current) leftPupilRef.current.style.transform = tx;
      if (rightPupilRef.current) rightPupilRef.current.style.transform = tx;
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', handlePointerMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', handlePointerMove);
      window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion, mascotEnabled]);

  useEffect(() => {
    if (!mascotEnabled || reducedMotion) return;
    const id = window.setInterval(() => {
      setBlinking(true);
      window.setTimeout(() => setBlinking(false), 140);
    }, 4400);
    return () => window.clearInterval(id);
  }, [reducedMotion, mascotEnabled]);

  const handlePoke = () => {
    studioAudio.playPing();
    setBlinking(true);
    setThoughtIndex((i) => (i + 1) % THOUGHTS.length);
    window.setTimeout(() => setBlinking(false), 180);
  };

  return (
    <AnimatePresence mode="wait">
      {mascotEnabled ? (
        <motion.div
          key="companion-active"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.28, ease: SPRING_EASE }}
          className="flex items-center justify-between gap-3 w-full"
        >
          <div className="inline-flex items-center gap-3 min-w-0">
            <motion.button
              ref={faceRef}
              type="button"
              onClick={handlePoke}
              whileHover={{ scale: 1.07, rotate: -4 }}
              whileTap={{ scale: 0.92, rotate: 4 }}
              transition={{ duration: 0.2, ease: SPRING_EASE }}
              title="Click to cycle principle"
              data-cursor-label="Poke"
              aria-label={`Studio companion: ${THOUGHTS[thoughtIndex]}. Click to cycle note.`}
              className="w-12 h-12 rounded-full bg-[#FEF9C3] dark:bg-[#422006] border-2 border-[#111317] dark:border-[#FACC15] flex items-center justify-center gap-1.5 shadow-sm cursor-pointer flex-shrink-0"
            >
              <span className="w-3.5 h-3.5 rounded-full bg-white border border-[#111317] flex items-center justify-center overflow-hidden">
                <span
                  ref={leftPupilRef}
                  className={`w-1.5 rounded-full bg-[#111317] transition-all duration-100 ${
                    blinking ? 'h-0.5' : 'h-1.5'
                  }`}
                />
              </span>
              <span className="w-3.5 h-3.5 rounded-full bg-white border border-[#111317] flex items-center justify-center overflow-hidden">
                <span
                  ref={rightPupilRef}
                  className={`w-1.5 rounded-full bg-[#111317] transition-all duration-100 ${
                    blinking ? 'h-0.5' : 'h-1.5'
                  }`}
                />
              </span>
            </motion.button>
            <div className="text-left leading-tight min-w-0">
              <span className="block text-[11px] font-mono uppercase tracking-wider text-[#6B7280] dark:text-[#9CA3AF]">
                Design &amp; AI Lens
              </span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={thoughtIndex}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18, ease: SPRING_EASE }}
                  className="text-xs font-bold text-[#111317] dark:text-[#F8F9FA] block truncate"
                >
                  {THOUGHTS[thoughtIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          {onToggleMascot && (
            <button
              type="button"
              onClick={() => {
                studioAudio.playWhoosh();
                onToggleMascot();
              }}
              data-cursor-label="Send off"
              className="text-[11px] font-mono font-semibold text-[#525866] dark:text-[#A1A8B3] hover:text-[#DC2626] dark:hover:text-[#EF4444] transition-colors shrink-0"
            >
              Send off
            </button>
          )}
        </motion.div>
      ) : (
        <motion.div
          key="companion-resting"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.94 }}
          transition={{ duration: 0.24, ease: SPRING_EASE }}
          className="flex items-center justify-between gap-3 w-full py-1"
        >
          <span className="text-xs font-mono text-[#6B7280] dark:text-[#9CA3AF]">
            Companion stepped away
          </span>
          {onToggleMascot && (
            <button
              type="button"
              onClick={() => {
                studioAudio.playPing();
                onToggleMascot();
              }}
              data-cursor-label="Call back"
              className="text-xs font-semibold text-[#2563EB] dark:text-[#3B82F6] hover:underline"
            >
              Call back →
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
