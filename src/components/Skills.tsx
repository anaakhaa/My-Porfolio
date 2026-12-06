import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Code, Database, Brain, Sparkles, Wrench } from 'lucide-react';
import { SKILLS_CATEGORIES } from '../data/portfolioData';
import {
  sectionContainerVariants,
  fadeUpItemVariants,
  VIEWPORT_CONFIG,
  springTabTransition,
  STANDARD_EASE,
} from './motionPrimitives';
import { studioAudio } from '../utils/studioAudio';

type SkillTab = 'all' | 'programming' | 'aiMl' | 'dataAnalytics' | 'professional' | 'additionalTech';

export const Skills: React.FC = () => {
  const [activeTab, setActiveTab] = useState<SkillTab>('all');

  const categories: { id: SkillTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'all', label: 'All Skills', icon: Sparkles },
    { id: 'programming', label: 'Programming', icon: Code },
    { id: 'aiMl', label: 'AI & Machine Learning', icon: Brain },
    { id: 'dataAnalytics', label: 'Data & Analytics', icon: Database },
    { id: 'professional', label: 'Professional Skills', icon: Cpu },
    { id: 'additionalTech', label: 'Frameworks & Tools', icon: Wrench },
  ];

  const getFilteredSkills = () => {
    if (activeTab === 'all') {
      return [
        { category: 'Programming Languages', items: SKILLS_CATEGORIES.programming },
        { category: 'AI & Machine Learning', items: SKILLS_CATEGORIES.aiMl },
        { category: 'Data & Analytics', items: SKILLS_CATEGORIES.dataAnalytics },
        { category: 'Professional Competencies', items: SKILLS_CATEGORIES.professional },
        { category: 'Frameworks, Tools & Hardware', items: SKILLS_CATEGORIES.additionalTech },
      ];
    }

    const mapping: Record<Exclude<SkillTab, 'all'>, { title: string; items: string[] }> = {
      programming: { title: 'Programming Languages', items: SKILLS_CATEGORIES.programming },
      aiMl: { title: 'AI & Machine Learning', items: SKILLS_CATEGORIES.aiMl },
      dataAnalytics: { title: 'Data & Analytics', items: SKILLS_CATEGORIES.dataAnalytics },
      professional: { title: 'Professional Competencies', items: SKILLS_CATEGORIES.professional },
      additionalTech: { title: 'Frameworks, Tools & Hardware', items: SKILLS_CATEGORIES.additionalTech },
    };

    return [mapping[activeTab]];
  };

  return (
    <section
      id="skills"
      className="py-20 relative surface border-y border-[#E5E7EB] dark:border-[#222730] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          variants={sectionContainerVariants}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <motion.p
            variants={fadeUpItemVariants}
            className="text-xs font-mono font-semibold uppercase tracking-wider text-[#DC2626] dark:text-[#EF4444] mb-2"
          >
            03 · Technical Expertise
          </motion.p>
          <motion.h2
            variants={fadeUpItemVariants}
            className="text-3xl sm:text-4xl font-extrabold text-[#111317] dark:text-[#F8F9FA] tracking-tight text-balance"
          >
            Skills &amp;{' '}
            <span className="font-editorial italic font-normal text-[#2563EB] dark:text-[#3B82F6] underline decoration-[#EAB308] dark:decoration-[#FACC15] underline-offset-4">
              Competencies
            </span>
          </motion.h2>
          <motion.p
            variants={fadeUpItemVariants}
            className="mt-3 text-[#525866] dark:text-[#A1A8B3] text-sm sm:text-base"
          >
            Comprehensive proficiency across programming, AI/ML libraries, data analysis, and hardware-software systems.
          </motion.p>
        </motion.div>

        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  studioAudio.playTick();
                  setActiveTab(cat.id);
                }}
                data-cursor-label={cat.label}
                className={`relative flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-white font-bold'
                    : 'bg-white dark:bg-[#0B0D10] text-[#525866] dark:text-[#A1A8B3] hover:text-[#111317] dark:hover:text-[#F8F9FA] border border-[#E5E7EB] dark:border-[#222730]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="skillsActiveTab"
                    transition={springTabTransition}
                    className="absolute inset-0 rounded-xl bg-[#2563EB] dark:bg-[#3B82F6] shadow-sm"
                  />
                )}
                <Icon className="w-4 h-4 relative z-10" />
                <span className="relative z-10">{cat.label}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: STANDARD_EASE }}
            className="max-w-5xl mx-auto space-y-6"
          >
            {getFilteredSkills().map((group, idx) => (
              <motion.div
                key={'category' in group ? group.category : group.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.32, delay: idx * 0.05, ease: STANDARD_EASE }}
                className="bg-white dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730] rounded-3xl p-6 sm:p-8 shadow-sm"
              >
                <div className="flex items-center justify-between gap-3 mb-5 pb-3 border-b border-[#E5E7EB] dark:border-[#222730]">
                  <h3 className="text-lg sm:text-xl font-bold text-[#111317] dark:text-[#F8F9FA]">
                    {'category' in group ? group.category : group.title}
                  </h3>
                  <span className="text-xs font-mono tabular-nums text-[#DC2626] dark:text-[#EF4444] font-semibold">
                    {group.items.length} skills
                  </span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {group.items.map((skill, sIdx) => (
                    <motion.div
                      key={skill}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.2, delay: Math.min(sIdx * 0.02, 0.2), ease: STANDARD_EASE }}
                      whileHover={{ y: -2 }}
                      className="px-4 py-2 rounded-xl surface border border-[#E5E7EB] dark:border-[#222730] text-[#111317] dark:text-[#F8F9FA] text-xs sm:text-sm font-medium hover:border-[#2563EB] dark:hover:border-[#3B82F6] hover:bg-[#EFF6FF] dark:hover:bg-[#172554]/40 transition-colors"
                    >
                      {skill}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
