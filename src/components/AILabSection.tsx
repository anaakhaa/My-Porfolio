import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Cpu, SlidersHorizontal, Eye, Languages, ArrowUpRight, Mic, Volume2, Newspaper } from 'lucide-react';
import {
  sectionContainerVariants,
  fadeUpItemVariants,
  VIEWPORT_CONFIG,
  STANDARD_EASE,
} from './motionPrimitives';
import { studioAudio } from '../utils/studioAudio';
import type { AiPulseFilter, AiPulsePayloadClient } from './DailyAIPulseModal';

interface AILabSectionProps {
  onLaunchGame: () => void;
  onLaunchTranslator: () => void;
  aiPulseData: AiPulsePayloadClient | null;
  aiPulseLoading: boolean;
  aiPulseError: string | null;
  onOpenAiPulse: (filter?: AiPulseFilter) => void;
  onRetryAiPulse: () => void;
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
  aiPulseData,
  aiPulseLoading,
  aiPulseError,
  onOpenAiPulse,
  onRetryAiPulse,
}) => {
  const [pulseFilter, setPulseFilter] = useState<AiPulseFilter>('all');

  const previewHeadlines = useMemo(() => {
    const items = aiPulseData?.items ?? [];
    const filtered = pulseFilter === 'all' ? items : items.filter((item) => item.stream === pulseFilter);
    return filtered.slice(0, 4);
  }, [aiPulseData, pulseFilter]);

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

        {/* Compact Daily AI Pulse Card (Research & Builder Feeds + Search-Grounded Trends) */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          variants={sectionContainerVariants}
          className="surface border border-[#E5E7EB] dark:border-[#222730] rounded-3xl p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          <motion.div variants={fadeUpItemVariants} className="lg:col-span-5 space-y-4">
            <p className="text-xs font-mono font-semibold text-[#2563EB] dark:text-[#3B82F6]">
              Daily AI Briefing · Research &amp; Industry
            </p>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#111317] dark:text-[#F8F9FA] tracking-tight text-balance">
              Today&apos;s{' '}
              <span className="font-editorial italic font-normal text-[#2563EB] dark:text-[#3B82F6]">
                AI Pulse
              </span>
            </h3>
            <p className="text-xs sm:text-sm text-[#525866] dark:text-[#A1A8B3] leading-relaxed">
              Daily-cached headlines combining Hugging Face Papers, arXiv, Hacker News AI, and search-grounded industry trends.
            </p>

            {/* Interactive Stream Filter */}
            <div
              role="tablist"
              aria-label="Filter Daily AI Pulse preview"
              className="inline-flex items-center gap-1 p-1 rounded-xl bg-white dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730]"
            >
              {[
                { id: 'all' as const, label: 'All' },
                { id: 'research' as const, label: 'Research' },
                { id: 'industry' as const, label: 'Trends' },
              ].map((tab) => {
                const active = pulseFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      studioAudio.playTick();
                      setPulseFilter(tab.id);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#2563EB] dark:bg-[#3B82F6] text-white'
                        : 'text-[#525866] dark:text-[#A1A8B3] hover:text-[#111317] dark:hover:text-[#F8F9FA]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="pt-1">
              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={() => {
                  studioAudio.playPop();
                  onOpenAiPulse(pulseFilter);
                }}
                data-cursor-label="AI Pulse"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730] hover:border-[#2563EB] dark:hover:border-[#3B82F6] text-[#111317] dark:text-[#F8F9FA] font-bold text-xs shadow-sm transition-colors whitespace-nowrap"
              >
                <Newspaper className="w-4 h-4 text-[#2563EB] dark:text-[#3B82F6]" />
                <span>Open Full Digest</span>
                <ArrowUpRight className="w-4 h-4 text-[#2563EB] dark:text-[#3B82F6]" />
              </motion.button>
            </div>
          </motion.div>

          <motion.div
            variants={fadeUpItemVariants}
            className="lg:col-span-7 bg-white dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730] rounded-2xl p-5 shadow-sm divide-y divide-[#E5E7EB]/80 dark:divide-[#222730]/80"
          >
            {aiPulseLoading && previewHeadlines.length === 0 && (
              <div className="space-y-4 py-1">
                {[0, 1, 2, 3].map((idx) => (
                  <div key={idx} className="space-y-1.5 py-1.5">
                    <div className="h-3.5 w-11/12 rounded bg-[#E5E7EB] dark:bg-[#222730]" />
                    <div className="h-2.5 w-1/3 rounded bg-[#F3F4F6] dark:bg-[#12151A]" />
                  </div>
                ))}
              </div>
            )}

            {!aiPulseLoading && aiPulseError && previewHeadlines.length === 0 && (
              <div className="py-6 text-center space-y-2.5">
                <p className="text-xs text-[#525866] dark:text-[#A1A8B3]">{aiPulseError}</p>
                <button
                  type="button"
                  onClick={() => {
                    studioAudio.playTick();
                    onRetryAiPulse();
                  }}
                  className="px-3.5 py-1.5 rounded-lg bg-[#2563EB] text-white text-xs font-semibold hover:bg-[#1D4ED8] transition-colors"
                >
                  Retry Feed
                </button>
              </div>
            )}

            {!aiPulseLoading && !aiPulseError && previewHeadlines.length === 0 && (
              <div className="py-6 text-center text-xs text-[#525866] dark:text-[#A1A8B3]">
                No headlines currently cached in this stream.
              </div>
            )}

            {previewHeadlines.map((item) => (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                referrerPolicy="no-referrer"
                onClick={() => studioAudio.playTick()}
                className="group py-3 first:pt-1 last:pb-1 flex items-start justify-between gap-3 hover:text-[#2563EB] dark:hover:text-[#3B82F6] transition-colors"
              >
                <div className="min-w-0 space-y-1">
                  <p className="text-sm font-semibold text-[#111317] dark:text-[#F8F9FA] group-hover:text-[#2563EB] dark:group-hover:text-[#3B82F6] transition-colors leading-snug line-clamp-2">
                    {item.title}
                  </p>
                  <div className="flex items-center gap-2 text-[11px] text-[#6B7280] dark:text-[#9CA3AF]">
                    <span className="font-medium text-[#525866] dark:text-[#A1A8B3] truncate">
                      {item.source}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="whitespace-nowrap">
                      {item.stream === 'industry' ? 'Trend' : 'Research'}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums whitespace-nowrap">{item.publishedAt}</span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 shrink-0 mt-0.5 text-[#9CA3AF] group-hover:text-[#2563EB] dark:group-hover:text-[#3B82F6] transition-colors" />
              </a>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
