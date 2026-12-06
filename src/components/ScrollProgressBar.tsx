import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

interface SectionMilestone {
  id: string;
  label: string;
  fraction: number;
}

const PORTFOLIO_SECTIONS: Array<{ id: string; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'github-activity', label: 'GitHub Activity' },
  { id: 'ai-lab', label: 'AI Lab' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'experience', label: 'Experience' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export const ScrollProgressBar: React.FC = () => {
  const [maxScroll, setMaxScroll] = useState<number>(1);
  const [milestones, setMilestones] = useState<SectionMilestone[]>([]);
  const [currentFraction, setCurrentFraction] = useState<number>(0);
  const [activeLabel, setActiveLabel] = useState<string>('Home');

  const { scrollY } = useScroll();
  const rawProgress = useTransform(scrollY, [0, Math.max(maxScroll, 1)], [0, 1], {
    clamp: true,
  });
  const scaleX = useSpring(rawProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const measureSections = () => {
      const mainEl = document.querySelector('main');
      const mainBottom = mainEl
        ? mainEl.offsetTop + mainEl.offsetHeight
        : document.documentElement.scrollHeight;
      const computedMax = Math.max(mainBottom - window.innerHeight, 1);
      setMaxScroll(computedMax);

      const measured: SectionMilestone[] = [];
      for (const sec of PORTFOLIO_SECTIONS) {
        const el = document.getElementById(sec.id);
        if (!el) continue;
        if (sec.id === 'home') continue;
        const offsetTrigger = Math.max(el.offsetTop - 120, 0);
        const fraction = Math.min(Math.max(offsetTrigger / computedMax, 0), 1);
        measured.push({ id: sec.id, label: sec.label, fraction });
      }
      setMilestones(measured);
    };

    measureSections();

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => measureSections())
        : null;

    const mainEl = document.querySelector('main');
    if (resizeObserver && mainEl) {
      resizeObserver.observe(mainEl);
    }

    window.addEventListener('resize', measureSections, { passive: true });
    return () => {
      window.removeEventListener('resize', measureSections);
      resizeObserver?.disconnect();
    };
  }, []);

  useEffect(() => {
    const unsubscribe = rawProgress.on('change', (latest) => {
      setCurrentFraction(latest);

      const scrollPos = window.scrollY + 180;
      let current = PORTFOLIO_SECTIONS[0].label;
      for (const sec of PORTFOLIO_SECTIONS) {
        const el = document.getElementById(sec.id);
        if (el && scrollPos >= el.offsetTop) {
          current = sec.label;
        }
      }
      setActiveLabel(current);
    });

    return () => unsubscribe();
  }, [rawProgress]);

  const percent = Math.round(currentFraction * 100);

  return (
    <div
      role="progressbar"
      aria-label="Portfolio reading progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
      aria-valuetext={`${activeLabel} (${percent}%)`}
      className="fixed top-0 left-0 right-0 z-[60] h-[3px] bg-[#E5E7EB]/60 dark:bg-[#222730]/70 pointer-events-none print:hidden"
    >
      <motion.div
        style={{ scaleX }}
        className="h-full w-full origin-left bg-gradient-to-r from-[#60A5FA] via-[#2563EB] to-[#1D4ED8] dark:from-[#2563EB] dark:via-[#3B82F6] dark:to-[#93C5FD]"
      />

      {milestones.map((m) => {
        const reached = currentFraction >= m.fraction - 0.005;
        return (
          <span
            key={m.id}
            style={{ left: `${m.fraction * 100}%` }}
            aria-hidden="true"
            className={`absolute top-0 bottom-0 w-px -translate-x-1/2 transition-colors duration-200 ${
              reached
                ? 'bg-white/85 dark:bg-[#0B0D10]/85'
                : 'bg-[#D1D5DB]/70 dark:bg-[#2E3440]/80'
            }`}
          />
        );
      })}
    </div>
  );
};
