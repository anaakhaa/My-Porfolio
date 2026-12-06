import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { STANDARD_EASE } from './motionPrimitives';
import { studioAudio } from '../utils/studioAudio';

interface ComfortSettingsPopoverProps {
  isOpen: boolean;
  onClose: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  reducedMotion: boolean;
  onToggleReducedMotion: () => void;
  mascotEnabled: boolean;
  onToggleMascot: () => void;
  cursorEnabled: boolean;
  onToggleCursor: () => void;
}

interface ToggleRowProps {
  id: string;
  label: string;
  description: string;
  checked: boolean;
  onToggle: () => void;
}

const ComfortToggleRow: React.FC<ToggleRowProps> = ({
  id,
  label,
  description,
  checked,
  onToggle,
}) => {
  return (
    <div className="flex items-start justify-between gap-4 py-3 border-b border-[#E5E7EB]/80 dark:border-[#222730]/80 last:border-b-0">
      <div className="min-w-0">
        <label
          htmlFor={id}
          className="block text-sm font-bold text-[#111317] dark:text-[#F8F9FA] cursor-pointer"
        >
          {label}
        </label>
        <p className="mt-0.5 text-xs leading-relaxed text-[#525866] dark:text-[#A1A8B3]">
          {description}
        </p>
      </div>

      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={onToggle}
        data-cursor-label={checked ? 'Off' : 'On'}
        className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:focus-visible:ring-[#3B82F6] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#12151A] mt-0.5 ${
          checked
            ? 'bg-[#2563EB] dark:bg-[#3B82F6]'
            : 'bg-[#D1D5DB] dark:bg-[#374151]'
        }`}
      >
        <span
          aria-hidden="true"
          className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-out ${
            checked ? 'translate-x-5' : 'translate-x-0'
          }`}
        />
      </button>
    </div>
  );
};

export const ComfortSettingsPopover: React.FC<ComfortSettingsPopoverProps> = ({
  isOpen,
  onClose,
  soundEnabled,
  onToggleSound,
  reducedMotion,
  onToggleReducedMotion,
  mascotEnabled,
  onToggleMascot,
  cursorEnabled,
  onToggleCursor,
}) => {
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    const handlePointerDown = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-accessibility-trigger="true"]')) {
        return;
      }
      if (panelRef.current && !panelRef.current.contains(target)) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={panelRef}
          key="comfort-settings-popover"
          role="dialog"
          aria-label="Comfort settings"
          initial={{ opacity: 0, y: -8, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -6, scale: 0.97 }}
          transition={{ duration: 0.18, ease: STANDARD_EASE }}
          className="fixed top-[68px] right-4 sm:right-6 lg:right-8 z-50 w-[calc(100vw-2rem)] sm:w-[360px] max-h-[calc(100vh-5.5rem)] overflow-y-auto rounded-2xl bg-white dark:bg-[#12151A] border border-[#E5E7EB] dark:border-[#222730] shadow-[0_24px_60px_-14px_rgba(17,19,23,0.22)] dark:shadow-[0_24px_60px_-14px_rgba(0,0,0,0.75)] p-5 text-left"
        >
          <div className="pb-3 border-b border-[#E5E7EB] dark:border-[#222730]">
            <h2 className="text-base font-extrabold text-[#111317] dark:text-[#F8F9FA]">
              Comfort settings
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[#525866] dark:text-[#A1A8B3]">
              This page is playful on purpose. Tune it to the way you like to browse. Your choices are remembered.
            </p>
          </div>

          <div className="divide-y-0">
            <ComfortToggleRow
              id="comfort-sound"
              label="Sound"
              description="Little sound effects play at different moments: a ping, a tick, a whoosh, a chime."
              checked={soundEnabled}
              onToggle={onToggleSound}
            />

            <ComfortToggleRow
              id="comfort-motion"
              label="Motion"
              description="Some parts move on their own so you can take them in quickly. Switch this off if motion makes you dizzy."
              checked={!reducedMotion}
              onToggle={() => {
                studioAudio.playTick();
                onToggleReducedMotion();
              }}
            />

            <ComfortToggleRow
              id="comfort-guide"
              label="Chico (Guide)"
              description="Chico's floating guide eyes follow you around the page. If that feels distracting, send him off. You can call him back here."
              checked={mascotEnabled}
              onToggle={onToggleMascot}
            />

            <ComfortToggleRow
              id="comfort-pointer"
              label="Large pointer"
              description="A bigger ring and label travel with your mouse, with a thicker outline. Your own cursor always stays visible."
              checked={cursorEnabled}
              onToggle={onToggleCursor}
            />
          </div>

          <div className="mt-3 rounded-xl bg-[#ECFDF5] dark:bg-[#052E16]/45 border border-[#A7F3D0] dark:border-[#166534] p-3 flex items-start gap-2.5 text-xs text-[#166534] dark:text-[#86EFAC]">
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#16A34A] dark:text-[#22C55E]" />
            <p className="leading-relaxed">
              Works with screen readers. Every control is labelled, and nothing on this page depends on sight or sound alone.
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
