import React from 'react';
import { motion } from 'framer-motion';
import { Play, Cpu, SlidersHorizontal, Eye, Languages, ArrowUpRight, Mic, Volume2 } from 'lucide-react';
import {
  sectionContainerVariants,
  fadeUpItemVariants,
  VIEWPORT_CONFIG,
  STANDARD_EASE,
} from './motionPrimitives';
import { studioAudio } from '../utils/studioAudio';

interface AILabSectionProps {
  onLaunchGame: () => void;
  onLaunchTranslator: () => void;
}

const MINI_PREVIEW: Array<Array<0 | 1 | 2>> = [
  [0, 0, 0, 2, 0, 0, 0],
  [0, 0, 1, 1, 0, 0, 0],
  [0, 2, 2, 1, 2, 0, 0],
  [1, 1, 2, 2, 1, 0, 0],
];

const SUPPORTED_LANG_PAIRS = [
  { label: 'Malayalam', native: 'മലയാളം' },
  { label: 'English', native: 'EN' },
  { label: 'Hindi', native: 'हिन्दी' },
  { label: 'Arabic', native: 'العربية' },
  { label: 'German', native: 'Deutsch' },
  { label: 'Japanese', native: '日本語' },
];

export const AILabSection: React.FC<AILabSectionProps> = ({
  onLaunchGame,
  onLaunchTranslator,
}) => {
  return (
    <section id="ai-lab" className="py-20 relative bg-white dark:bg-[#0B0D10] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          variants={sectionContainerVariants}
          className="surface border border-[#E5E7EB] dark:border-[#222730] rounded-3xl p-8 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          {/* Left Narrative */}
          <motion.div variants={fadeUpItemVariants} className="lg:col-span-7 space-y-5">
            <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[#DC2626] dark:text-[#EF4444]">
              06 · Interactive Systems Lab
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111317] dark:text-[#F8F9FA] tracking-tight text-balance">
              Test Yourself Against My{' '}
              <span className="font-editorial italic font-normal text-[#2563EB] dark:text-[#3B82F6] underline decoration-[#EAB308] dark:decoration-[#FACC15] underline-offset-4">
                Minimax AI
              </span>
            </h2>
            <p className="text-[#525866] dark:text-[#A1A8B3] text-sm sm:text-base leading-relaxed max-w-2xl">
              Built to demonstrate adversarial search in action—play Connect-4 against a TypeScript Minimax engine using Alpha-Beta pruning, center-ordered move search, adjustable lookahead depths, and live per-column heuristic evaluation.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1 text-xs text-[#525866] dark:text-[#A1A8B3]">
              <div className="flex items-start gap-2.5">
                <Cpu className="w-4 h-4 text-[#2563EB] dark:text-[#3B82F6] flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-[#111317] dark:text-[#F8F9FA] block">Alpha-Beta Pruning</span>
                  <span>Tracks nodes &amp; pruned branches live</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <SlidersHorizontal className="w-4 h-4 text-[#CA8A04] dark:text-[#FACC15] flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-[#111317] dark:text-[#F8F9FA] block">3 Difficulty Tiers</span>
                  <span>Depth 2, Depth 4 &amp; Depth 6</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Eye className="w-4 h-4 text-[#16A34A] dark:text-[#22C55E] flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-[#111317] dark:text-[#F8F9FA] block">Move Evaluation</span>
                  <span>Optional column score readout</span>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={() => {
                  studioAudio.playPop();
                  onLaunchGame();
                }}
                data-cursor-label="Play AI"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA] text-white font-bold text-sm shadow-sm transition-colors whitespace-nowrap"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Play Minimax Connect-4</span>
              </motion.button>
            </div>
          </motion.div>

          {/* Right Preview Matrix */}
          <motion.div
            variants={fadeUpItemVariants}
            whileHover={{ y: -4, transition: { duration: 0.22, ease: STANDARD_EASE } }}
            onClick={() => {
              studioAudio.playPop();
              onLaunchGame();
            }}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                studioAudio.playPop();
                onLaunchGame();
              }
            }}
            data-cursor-label="Play"
            aria-label="Launch Minimax Connect-4 Interactive Arena"
            className="lg:col-span-5 bg-white dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730] hover:border-[#2563EB] dark:hover:border-[#3B82F6] rounded-2xl p-5 shadow-sm cursor-pointer transition-colors"
          >
            <div className="grid grid-cols-7 gap-1.5 mb-3 text-center text-[10px] font-mono text-[#6B7280] dark:text-[#9CA3AF]">
              {['+12', '+24', '+48', 'BEST', '+18', '+6', '-4'].map((score, idx) => (
                <span
                  key={idx}
                  className={`py-0.5 rounded ${
                    idx === 3
                      ? 'bg-[#16A34A] dark:bg-[#22C55E] text-white dark:text-[#0B0D10] font-bold'
                      : 'surface'
                  }`}
                >
                  {score}
                </span>
              ))}
            </div>
            <div className="surface border border-[#E5E7EB] dark:border-[#222730] rounded-xl p-2.5 grid grid-cols-7 gap-1.5">
              {MINI_PREVIEW.map((row, rIdx) =>
                row.map((cell, cIdx) => (
                  <div
                    key={`${rIdx}-${cIdx}`}
                    className="aspect-square rounded-full bg-white dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730] p-1"
                  >
                    {cell === 1 && <div className="w-full h-full rounded-full bg-[#111317] dark:bg-[#F8F9FA]" />}
                    {cell === 2 && <div className="w-full h-full rounded-full bg-[#2563EB] dark:bg-[#3B82F6]" />}
                  </div>
                ))
              )}
            </div>
            <div className="mt-3 flex items-center justify-between text-xs font-mono text-[#6B7280] dark:text-[#9CA3AF]">
              <span>Depth 4 · 1,180 nodes · 492 pruned</span>
              <span className="text-[#2563EB] dark:text-[#3B82F6] font-semibold">Launch →</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Secondary Live Speech-to-Speech Recruiter Translator Card */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          variants={sectionContainerVariants}
          className="surface border border-[#E5E7EB] dark:border-[#222730] rounded-3xl p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          <motion.div variants={fadeUpItemVariants} className="lg:col-span-7 space-y-4">
            <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[#16A34A] dark:text-[#22C55E]">
              Multilingual Real-Time Audio
            </p>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#111317] dark:text-[#F8F9FA] tracking-tight text-balance">
              Live Speech-to-Speech{' '}
              <span className="font-editorial italic font-normal text-[#2563EB] dark:text-[#3B82F6]">
                Recruiter Translator
              </span>
            </h3>
            <p className="text-xs sm:text-sm text-[#525866] dark:text-[#A1A8B3] leading-relaxed max-w-2xl">
              Speak into your microphone for low-latency real-time voice translation across Malayalam, English, Hindi, Arabic, German, Japanese, Tamil, and Korean—complete with live dual transcripts and a personal saved phrasebook.
            </p>

            <div className="pt-1">
              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={() => {
                  studioAudio.playPop();
                  onLaunchTranslator();
                }}
                data-cursor-label="Translate"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730] hover:border-[#2563EB] dark:hover:border-[#3B82F6] text-[#111317] dark:text-[#F8F9FA] font-bold text-xs shadow-sm transition-colors whitespace-nowrap"
              >
                <Languages className="w-4 h-4 text-[#16A34A] dark:text-[#22C55E]" />
                <span>Open Live Interpreter</span>
                <ArrowUpRight className="w-4 h-4 text-[#2563EB] dark:text-[#3B82F6]" />
              </motion.button>
            </div>
          </motion.div>

          <motion.div
            variants={fadeUpItemVariants}
            whileHover={{ y: -4, transition: { duration: 0.22, ease: STANDARD_EASE } }}
            onClick={() => {
              studioAudio.playPop();
              onLaunchTranslator();
            }}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                studioAudio.playPop();
                onLaunchTranslator();
              }
            }}
            data-cursor-label="Speak"
            aria-label="Open Live Speech-to-Speech Recruiter Translator"
            className="lg:col-span-5 bg-white dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730] hover:border-[#2563EB] dark:hover:border-[#3B82F6] rounded-2xl p-5 shadow-sm cursor-pointer transition-colors space-y-4"
          >
            <div className="flex items-center justify-between text-xs font-mono text-[#6B7280] dark:text-[#9CA3AF]">
              <span className="inline-flex items-center gap-1.5 text-[#111317] dark:text-[#F8F9FA] font-semibold">
                <Mic className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#3B82F6]" />
                <span>16kHz Voice Input</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#16A34A] dark:text-[#22C55E] font-semibold">
                <Volume2 className="w-3.5 h-3.5" />
                <span>24kHz Output</span>
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {SUPPORTED_LANG_PAIRS.map((item) => (
                <div
                  key={item.label}
                  className="surface border border-[#E5E7EB] dark:border-[#222730] rounded-xl px-2.5 py-2 text-center"
                >
                  <div className="text-xs font-bold text-[#111317] dark:text-[#F8F9FA]">{item.native}</div>
                  <div className="text-[10px] font-mono text-[#6B7280] dark:text-[#9CA3AF]">{item.label}</div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between text-xs font-mono text-[#6B7280] dark:text-[#9CA3AF] pt-1 border-t border-[#E5E7EB] dark:border-[#222730]">
              <span>10 Target Languages</span>
              <span className="text-[#2563EB] dark:text-[#3B82F6] font-semibold">Launch →</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
