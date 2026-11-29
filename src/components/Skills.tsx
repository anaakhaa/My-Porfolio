import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Code, Database, Brain, Sparkles, Wrench } from 'lucide-react';
import { SKILLS_CATEGORIES } from '../data/portfolioData';
import {
  sectionContainerVariants,
  fadeUpItemVariants,
  VIEWPORT_CONFIG,
  springTabTransition,
  EXECUTIVE_EASE,
} from './motionPrimitives';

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
      className="py-20 relative bg-[#f5faf6] border-y border-[#cfe3d5]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          variants={sectionContainerVariants}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <motion.div
            variants={fadeUpItemVariants}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#d9efe0] border border-[#a8d5ba] text-[#132a1c] text-xs font-bold mb-3 shadow-sm"
          >
            <Cpu className="w-3.5 h-3.5 text-[#245c3d]" />
            <span>Technical Expertise</span>
          </motion.div>
          <motion.h2
            variants={fadeUpItemVariants}
            className="text-3xl sm:text-4xl font-extrabold text-[#132a1c] tracking-tight"
          >
            Skills & <span className="text-[#245c3d] underline decoration-[#a8d5ba]">Competencies</span>
          </motion.h2>
          <motion.p
            variants={fadeUpItemVariants}
            className="mt-3 text-[#3a5a46] text-sm sm:text-base"
          >
            Comprehensive proficiency across programming, AI/ML libraries, data analysis, and hardware-software systems.
          </motion.p>
        </motion.div>

        {/* Category Navigation Tabs with sliding indicator */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`relative flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-white font-bold'
                    : 'bg-white text-[#3a5a46] hover:text-[#132a1c] hover:bg-[#eef7f0] border border-[#cfe3d5]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="skillsActiveTab"
                    transition={springTabTransition}
                    className="absolute inset-0 rounded-xl bg-[#245c3d] shadow-sm"
                  />
                )}
                <Icon className="w-4 h-4 relative z-10" />
                <span className="relative z-10">{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Grid with smooth filter transitions */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: EXECUTIVE_EASE }}
            className="max-w-5xl mx-auto space-y-8"
          >
            {getFilteredSkills().map((group, idx) => (
              <motion.div
                key={'category' in group ? group.category : group.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.06, ease: EXECUTIVE_EASE }}
                className="bg-white border border-[#cfe3d5] rounded-3xl p-6 sm:p-8 shadow-sm"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-3 h-8 rounded-full bg-[#7ab893]" />
                  <h3 className="text-lg sm:text-xl font-bold text-[#132a1c]">
                    {'category' in group ? group.category : group.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {group.items.map((skill, sIdx) => (
                    <motion.div
                      key={skill}
                      initial={{ opacity: 0, scale: 0.94 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.22, delay: Math.min(sIdx * 0.025, 0.25), ease: EXECUTIVE_EASE }}
                      whileHover={{ y: -2 }}
                      className="px-4 py-2 rounded-xl bg-[#f5faf6] border border-[#cfe3d5] text-[#132a1c] text-xs sm:text-sm font-medium hover:border-[#7ab893] hover:bg-[#d9efe0]/70 transition-colors flex items-center gap-2 group"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#245c3d] group-hover:scale-150 transition-transform" />
                      <span>{skill}</span>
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
