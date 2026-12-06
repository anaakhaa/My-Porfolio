import React, { useEffect, useRef, useState } from 'react';

interface TactileCursorProps {
  disabled?: boolean;
}

function inferCursorLabel(el: HTMLElement | null): string | null {
  if (!el) return null;
  const labeled = el.closest('[data-cursor-label]') as HTMLElement | null;
  if (labeled?.dataset.cursorLabel) {
    return labeled.dataset.cursorLabel;
  }
  const anchor = el.closest('a') as HTMLAnchorElement | null;
  if (anchor) {
    if (anchor.target === '_blank') return 'Open ↗';
    if (anchor.href?.startsWith('mailto:')) return 'Email';
    return 'Go';
  }
  const btn = el.closest('button, [role="button"]') as HTMLElement | null;
  if (btn) return 'Click';
  return null;
}

/**
 * Enhanced contextual ring cursor inspired by M Pranav's comfort settings.
 * Leaves native pointer intact and follows mouse with compositor-only transforms.
 */
export const TactileCursor: React.FC<TactileCursorProps> = ({ disabled = false }) => {
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(false);
  const [hoverLabel, setHoverLabel] = useState<string | null>(null);
  const [isPressed, setIsPressed] = useState(false);

  useEffect(() => {
    if (disabled || typeof window === 'undefined') {
      setActive(false);
      return;
    }

    const finePointer = window.matchMedia?.('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || prefersReduced) {
      setActive(false);
      return;
    }

    let rafId = 0;
    let mx = -100;
    let my = -100;
    let rx = -100;
    let ry = -100;
    let visible = false;

    const handleMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (!visible) {
        visible = true;
        setActive(true);
      }
      const target = e.target as HTMLElement | null;
      setHoverLabel(inferCursorLabel(target));
    };

    const handleDown = () => setIsPressed(true);
    const handleUp = () => setIsPressed(false);

    const handleLeave = () => {
      visible = false;
      setActive(false);
    };

    const loop = () => {
      rx += (mx - rx) * 0.24;
      ry += (my - ry) * 0.24;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      }
      rafId = window.requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mousedown', handleDown, { passive: true });
    window.addEventListener('mouseup', handleUp, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    rafId = window.requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
      document.removeEventListener('mouseleave', handleLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, [disabled]);

  if (!active || disabled) return null;

  const hoveringInteractive = Boolean(hoverLabel);

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className="fixed top-0 left-0 z-[70] pointer-events-none print:hidden flex items-center"
    >
      <div
        className={`rounded-full flex items-center justify-center transition-[width,height,border-color,transform,opacity] duration-150 ${
          isPressed ? 'scale-80' : 'scale-100'
        } ${
          hoveringInteractive
            ? 'w-11 h-11 border-[2.5px] border-[#2563EB] dark:border-[#3B82F6] bg-[#2563EB]/5 dark:bg-[#3B82F6]/10 shadow-[0_0_0_2px_rgba(255,255,255,0.65)] dark:shadow-[0_0_0_2px_rgba(11,13,16,0.75)]'
            : 'w-7 h-7 border-[2.5px] border-[#111317]/65 dark:border-[#F8F9FA]/70 shadow-[0_0_0_1.5px_rgba(255,255,255,0.7)] dark:shadow-[0_0_0_1.5px_rgba(11,13,16,0.7)]'
        }`}
      >
        <span
          className={`rounded-full transition-all duration-150 ${
            hoveringInteractive
              ? 'w-4 h-4 border border-[#2563EB]/60 dark:border-[#3B82F6]/70'
              : 'w-2.5 h-2.5 border border-[#111317]/35 dark:border-[#F8F9FA]/45'
          }`}
        />
      </div>
      {hoverLabel && (
        <span className="ml-2 px-2.5 py-0.5 rounded-full bg-[#111317] dark:bg-[#F8F9FA] text-white dark:text-[#111317] text-[10px] font-mono font-bold whitespace-nowrap shadow-md">
          {hoverLabel}
        </span>
      )}
    </div>
  );
};
