import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUp, FileText, Mail, Sparkles } from 'lucide-react';
import { ACHIEVEMENTS, CERTIFICATIONS, PROJECTS, Project } from '../data/portfolioData';
import { modalBackdropVariants, modalPanelVariants, STANDARD_EASE } from './motionPrimitives';
import { studioAudio } from '../utils/studioAudio';

interface TheEndModalProps {
  isOpen: boolean;
  onOpenAuto: () => void;
  onClose: () => void;
  reducedMotion: boolean;
  onOpenResume: () => void;
  onSelectProject: (project: Project) => void;
  onLaunchGame: () => void;
}

function formatElapsed(totalSeconds: number): string {
  const safe = Math.max(1, totalSeconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  if (mins === 0) {
    return `${secs} ${secs === 1 ? 'second' : 'seconds'}`;
  }
  return `${mins} ${mins === 1 ? 'minute' : 'minutes'} and ${secs} ${secs === 1 ? 'second' : 'seconds'}`;
}

export const TheEndModal: React.FC<TheEndModalProps> = ({
  isOpen,
  onOpenAuto,
  onClose,
  reducedMotion,
  onOpenResume,
  onSelectProject,
  onLaunchGame,
}) => {
  const [elapsedSeconds, setElapsedSeconds] = useState(1);
  const [scrolledMeters, setScrolledMeters] = useState(0);
  const [blinkCount, setBlinkCount] = useState(1);
  const [slideIndex, setSlideIndex] = useState(0);
  const [eyeBlinking, setEyeBlinking] = useState(false);
  const [feedbackState, setFeedbackState] = useState<'none' | 'yes' | 'no'>('none');

  const autoTriggeredRef = useRef(false);
  const lastScrollYRef = useRef(0);
  const totalScrolledPxRef = useRef(0);
  const eyesRef = useRef<HTMLDivElement | null>(null);
  const leftPupilRef = useRef<HTMLSpanElement | null>(null);
  const rightPupilRef = useRef<HTMLSpanElement | null>(null);

  // Track real session time & organic blink count from page load
  useEffect(() => {
    const startTime = Date.now();
    const timerId = window.setInterval(() => {
      setElapsedSeconds(Math.max(1, Math.floor((Date.now() - startTime) / 1000)));
    }, 1000);

    const blinkId = window.setInterval(() => {
      setBlinkCount((prev) => prev + 1);
      setEyeBlinking(true);
      window.setTimeout(() => setEyeBlinking(false), 130);
    }, 4200);

    return () => {
      window.clearInterval(timerId);
      window.clearInterval(blinkId);
    };
  }, []);

  // Track real scroll distance and detect reaching the bottom once
  useEffect(() => {
    if (typeof window === 'undefined') return;
    lastScrollYRef.current = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;
      const delta = Math.abs(currentY - lastScrollYRef.current);
      lastScrollYRef.current = currentY;
      totalScrolledPxRef.current += delta;
      // 96 CSS px/in ≈ 3780 px per metre
      setScrolledMeters(totalScrolledPxRef.current / 3780);

      const docHeight = document.documentElement.scrollHeight;
      const remaining = docHeight - (currentY + window.innerHeight);
      if (
        !autoTriggeredRef.current &&
        currentY > 500 &&
        remaining <= 28
      ) {
        autoTriggeredRef.current = true;
        studioAudio.playPing();
        onOpenAuto();
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [onOpenAuto]);

  // Cycle slides automatically while open unless reducedMotion is enabled
  useEffect(() => {
    if (!isOpen) return;
    setSlideIndex(0);
    setFeedbackState('none');
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || reducedMotion || feedbackState !== 'none') return;
    const cycleId = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % 5);
    }, 4200);
    return () => window.clearInterval(cycleId);
  }, [isOpen, reducedMotion, feedbackState]);

  // Escape to close
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Cursor-tracking pupils inside the modal header
  useEffect(() => {
    if (!isOpen || reducedMotion || typeof window === 'undefined') return;
    let rafId = 0;
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;

    const handleMove = (e: MouseEvent) => {
      const el = eyesRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const dx = e.clientX - (rect.left + rect.width / 2);
      const dy = e.clientY - (rect.top + rect.height / 2);
      const angle = Math.atan2(dy, dx);
      const dist = Math.min(Math.hypot(dx, dy) / 70, 1) * 2.4;
      targetX = Math.cos(angle) * dist;
      targetY = Math.sin(angle) * dist;
    };

    const tick = () => {
      curX += (targetX - curX) * 0.2;
      curY += (targetY - curY) * 0.2;
      const tx = `translate3d(${curX.toFixed(2)}px, ${curY.toFixed(2)}px, 0)`;
      if (leftPupilRef.current) leftPupilRef.current.style.transform = tx;
      if (rightPupilRef.current) rightPupilRef.current.style.transform = tx;
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.cancelAnimationFrame(rafId);
    };
  }, [isOpen, reducedMotion]);

  const slides = [
    'You reached the bottom. Most portfolios never get this far.',
    `You spent ${formatElapsed(elapsedSeconds)} here. I counted. It is literally my job.`,
    `You scrolled about ${Math.max(0.4, scrolledMeters).toFixed(1)} metres of design to get here.`,
    `I blinked ${blinkCount} times while you read. You never noticed. Most of design is invisible.`,
    `Two university ranks, ${PROJECTS.length} projects, ${CERTIFICATIONS.length} credentials, ${ACHIEVEMENTS.length} honors, and one slightly needy pill.`,
  ];

  const handleSurpriseMe = () => {
    studioAudio.playPing();
    onClose();
    const featured = PROJECTS.find((p) => p.id === 'project-5') || PROJECTS[0];
    if (Math.random() > 0.5 && featured) {
      onSelectProject(featured);
    } else {
      onLaunchGame();
    }
  };

  const handleBackToTop = () => {
    studioAudio.playWhoosh();
    onClose();
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="the-end-backdrop"
          variants={modalBackdropVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Portfolio wrap-up"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-white/45 dark:bg-black/65 backdrop-blur-md"
        >
          <motion.div
            key="the-end-card"
            variants={modalPanelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-[28px] bg-[#0E0E10] text-white border border-black/20 dark:border-white/15 p-6 sm:p-7 shadow-[0_32px_80px_-16px_rgba(0,0,0,0.7)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 mb-5">
              <div className="flex items-center gap-2.5">
                <div
                  ref={eyesRef}
                  className="flex items-center gap-1 px-2 py-1 rounded-full bg-[#191A1F] border border-white/10"
                >
                  <span className="w-3.5 h-3.5 rounded-full bg-white flex items-center justify-center overflow-hidden">
                    <span
                      ref={leftPupilRef}
                      className={`w-1.5 rounded-full bg-[#0E172A] transition-[height] duration-100 ${
                        eyeBlinking ? 'h-0.5' : 'h-1.5'
                      }`}
                    />
                  </span>
                  <span className="w-3.5 h-3.5 rounded-full bg-white flex items-center justify-center overflow-hidden">
                    <span
                      ref={rightPupilRef}
                      className={`w-1.5 rounded-full bg-[#0E172A] transition-[height] duration-100 ${
                        eyeBlinking ? 'h-0.5' : 'h-1.5'
                      }`}
                    />
                  </span>
                </div>
                <span className="text-xs font-semibold text-[#D1D5DB]">The end</span>
              </div>

              <button
                type="button"
                onClick={() => {
                  studioAudio.playTick();
                  onClose();
                }}
                aria-label="Close wrap-up modal"
                data-cursor-label="Close"
                className="w-8 h-8 rounded-full bg-[#1E2026] hover:bg-[#2C2F38] border border-white/10 flex items-center justify-center text-[#9CA3AF] hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Kicker + Cycling Editorial Headline */}
            <div className="mb-5">
              <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#9CA3AF] mb-2">
                That&apos;s a wrap
              </p>

              <div className="min-h-[4.75rem] flex items-start">
                <AnimatePresence mode="wait">
                  <motion.h3
                    key={slideIndex}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: STANDARD_EASE }}
                    className="font-editorial text-2xl sm:text-[1.8rem] font-normal leading-[1.2] text-white text-balance"
                  >
                    {slides[slideIndex]}
                  </motion.h3>
                </AnimatePresence>
              </div>

              {/* Interactive 5-Dash Slide Progress Indicator */}
              <div className="flex items-center gap-1.5 mt-4" role="tablist" aria-label="Wrap-up highlights">
                {slides.map((_, idx) => {
                  const isActive = idx === slideIndex;
                  return (
                    <button
                      key={idx}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Highlight ${idx + 1} of ${slides.length}`}
                      onClick={() => {
                        studioAudio.playTick();
                        setSlideIndex(idx);
                      }}
                      className={`h-1 rounded-full transition-all duration-200 ${
                        isActive
                          ? 'w-6 bg-[#FACC15]'
                          : 'w-3.5 bg-white/20 hover:bg-white/40'
                      }`}
                    />
                  );
                })}
              </div>
            </div>

            {/* Question & Action Controls */}
            {feedbackState === 'none' && (
              <div className="pt-4 border-t border-white/10">
                <p className="text-xs sm:text-sm text-[#9CA3AF] mb-3.5">
                  One question before you go: did this portfolio feel clear?
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      studioAudio.playPing();
                      setFeedbackState('yes');
                    }}
                    data-cursor-label="Yes!"
                    className="px-4 py-2 rounded-full bg-white hover:bg-[#F3F4F6] text-[#0E0E10] text-xs font-bold transition-colors whitespace-nowrap"
                  >
                    Yes, obvious
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      studioAudio.playTick();
                      setFeedbackState('no');
                    }}
                    data-cursor-label="Feedback"
                    className="px-4 py-2 rounded-full bg-[#2563EB] hover:bg-[#3B82F6] text-white text-xs font-bold transition-colors whitespace-nowrap"
                  >
                    Not quite
                  </button>
                  <button
                    type="button"
                    onClick={handleSurpriseMe}
                    data-cursor-label="Surprise"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#23252A] hover:bg-[#2E3138] text-white text-xs font-bold transition-colors whitespace-nowrap"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#FACC15]" />
                    <span>Surprise me</span>
                  </button>
                </div>
              </div>
            )}

            {feedbackState === 'yes' && (
              <div className="pt-4 border-t border-white/10 space-y-3">
                <p className="text-xs sm:text-sm text-[#86EFAC]">
                  Thank you! Ready to collaborate on AI, NLP, or intelligent systems engineering.
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenResume();
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#0E0E10] text-xs font-bold hover:bg-[#F3F4F6] transition-colors"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Open Resume</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleBackToTop}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#23252A] hover:bg-[#2E3138] text-white text-xs font-bold transition-colors"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                    <span>Back to top</span>
                  </button>
                </div>
              </div>
            )}

            {feedbackState === 'no' && (
              <div className="pt-4 border-t border-white/10 space-y-3">
                <p className="text-xs sm:text-sm text-[#D1D5DB]">
                  Appreciate the honesty—jump straight to what you need or send a quick note.
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      document.getElementById('contact')?.scrollIntoView({
                        behavior: reducedMotion ? 'auto' : 'smooth',
                      });
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#2563EB] hover:bg-[#3B82F6] text-white text-xs font-bold transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Send Message</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      document.getElementById('projects')?.scrollIntoView({
                        behavior: reducedMotion ? 'auto' : 'smooth',
                      });
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#23252A] hover:bg-[#2E3138] text-white text-xs font-bold transition-colors"
                  >
                    <span>Browse Projects</span>
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
