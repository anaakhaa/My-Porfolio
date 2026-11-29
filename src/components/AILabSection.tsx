import React from 'react';
import { motion } from 'framer-motion';
import { Play, Cpu, SlidersHorizontal, Eye } from 'lucide-react';
import {
  sectionContainerVariants,
  fadeUpItemVariants,
  VIEWPORT_CONFIG,
  EXECUTIVE_EASE,
} from './motionPrimitives';

interface AILabSectionProps {
  onLaunchGame: () => void;
}

const MINI_PREVIEW: Array<Array<0 | 1 | 2>> = [
  [0, 0, 0, 2, 0, 0, 0],
  [0, 0, 1, 1, 0, 0, 0],
  [0, 2, 2, 1, 2, 0, 0],
  [1, 1, 2, 2, 1, 0, 0],
];

export const AILabSection: React.FC<AILabSectionProps> = ({ onLaunchGame }) => {
  return (
    <section id="ai-lab" className="py-20 relative bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          variants={sectionContainerVariants}
          className="bg-[#f5faf6] border border-[#cfe3d5] rounded-3xl p-8 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          {/* Left Narrative */}
          <motion.div variants={fadeUpItemVariants} className="lg:col-span-7 space-y-5">
            <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[#245c3d]">
              Interactive Algorithmic Demo
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#132a1c] tracking-tight text-balance">
              Test Yourself Against My <span className="text-[#245c3d] underline decoration-[#a8d5ba]">Minimax AI</span>
            </h2>
            <p className="text-[#3a5a46] text-sm sm:text-base leading-relaxed max-w-2xl">
              Built to demonstrate adversarial search in action—play Connect-4 against a TypeScript Minimax engine using Alpha-Beta pruning, center-ordered move search, adjustable lookahead depths, and live per-column heuristic evaluation.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1 text-xs text-[#3a5a46]">
              <div className="flex items-start gap-2.5">
                <Cpu className="w-4 h-4 text-[#245c3d] flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-[#132a1c] block">Alpha-Beta Pruning</span>
                  <span>Tracks nodes & pruned branches live</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <SlidersHorizontal className="w-4 h-4 text-[#245c3d] flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-[#132a1c] block">3 Difficulty Tiers</span>
                  <span>Depth 2, Depth 4 & Depth 6</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Eye className="w-4 h-4 text-[#245c3d] flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-[#132a1c] block">Move Evaluation</span>
                  <span>Optional column score readout</span>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={onLaunchGame}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#245c3d] hover:bg-[#1c4a31] text-white font-bold text-sm shadow-sm transition-colors whitespace-nowrap"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Play Minimax Connect-4</span>
              </motion.button>
            </div>
          </motion.div>

          {/* Right Preview Matrix */}
          <motion.div
            variants={fadeUpItemVariants}
            whileHover={{ y: -4, transition: { duration: 0.22, ease: EXECUTIVE_EASE } }}
            onClick={onLaunchGame}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onLaunchGame();
              }
            }}
            aria-label="Launch Minimax Connect-4 Interactive Arena"
            className="lg:col-span-5 bg-white border border-[#cfe3d5] hover:border-[#7ab893] rounded-2xl p-5 shadow-sm cursor-pointer transition-colors"
          >
            <div className="grid grid-cols-7 gap-1.5 mb-3 text-center text-[10px] font-mono text-[#587a64]">
              {['+12', '+24', '+48', 'BEST', '+18', '+6', '-4'].map((score, idx) => (
                <span
                  key={idx}
                  className={`py-0.5 rounded ${
                    idx === 3 ? 'bg-[#245c3d] text-white font-bold' : 'bg-[#f5faf6]'
                  }`}
                >
                  {score}
                </span>
              ))}
            </div>
            <div className="bg-[#d9efe0] border border-[#a8d5ba] rounded-xl p-2.5 grid grid-cols-7 gap-1.5">
              {MINI_PREVIEW.map((row, rIdx) =>
                row.map((cell, cIdx) => (
                  <div
                    key={`${rIdx}-${cIdx}`}
                    className="aspect-square rounded-full bg-white border border-[#cfe3d5] p-1"
                  >
                    {cell === 1 && <div className="w-full h-full rounded-full bg-[#245c3d]" />}
                    {cell === 2 && <div className="w-full h-full rounded-full bg-[#d97706]" />}
                  </div>
                ))
              )}
            </div>
            <div className="mt-3 flex items-center justify-between text-xs font-mono text-[#587a64]">
              <span>Depth 4 · 1,180 nodes · 492 pruned</span>
              <span className="text-[#245c3d] font-semibold">Launch →</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
