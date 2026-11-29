import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Award, Star, Globe, Users, Languages } from 'lucide-react';
import { ACHIEVEMENTS, LANGUAGES } from '../data/portfolioData';
import {
  sectionContainerVariants,
  fadeUpItemVariants,
  VIEWPORT_CONFIG,
  EXECUTIVE_EASE,
} from './motionPrimitives';

export const Achievements: React.FC = () => {
  const getIcon = (badge: string) => {
    switch (badge) {
      case 'Academic Honor': return Award;
      case 'Innovation Award': return Trophy;
      case 'Global Hackathon': return Globe;
      case 'Project Expo': return Star;
      case 'Leadership': return Users;
      default: return Trophy;
    }
  };

  return (
    <section
      id="achievements"
      className="py-20 relative bg-[#f5faf6] border-y border-[#cfe3d5]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          variants={sectionContainerVariants}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <motion.div
            variants={fadeUpItemVariants}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#d9efe0] border border-[#a8d5ba] text-[#132a1c] text-xs font-bold mb-3 shadow-sm"
          >
            <Trophy className="w-3.5 h-3.5 text-[#245c3d]" />
            <span>Honors & Recognitions</span>
          </motion.div>
          <motion.h2
            variants={fadeUpItemVariants}
            className="text-3xl sm:text-4xl font-extrabold text-[#132a1c] tracking-tight"
          >
            Achievements & <span className="text-[#245c3d] underline decoration-[#a8d5ba]">Awards</span>
          </motion.h2>
          <motion.p
            variants={fadeUpItemVariants}
            className="mt-3 text-[#3a5a46] text-sm sm:text-base"
          >
            University ranks, state innovation awards, global hackathons, and leadership roles.
          </motion.p>
        </motion.div>

        {/* Achievements Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          variants={sectionContainerVariants}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16"
        >
          {ACHIEVEMENTS.map((item, idx) => {
            const Icon = getIcon(item.badge);
            return (
              <motion.div
                key={idx}
                variants={fadeUpItemVariants}
                whileHover={{ y: -5, transition: { duration: 0.22, ease: EXECUTIVE_EASE } }}
                className="bg-white border border-[#cfe3d5] rounded-3xl p-6 sm:p-7 flex flex-col justify-between hover:border-[#7ab893] transition-colors shadow-sm hover:shadow-md group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-[#d9efe0] border border-[#a8d5ba] flex items-center justify-center text-[#245c3d] group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="px-3 py-1 rounded-full bg-[#245c3d] text-white font-bold text-xs">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#132a1c] mb-2 group-hover:text-[#245c3d] transition-colors">
                    {item.title}
                  </h3>

                  {item.organization && (
                    <div className="text-xs font-mono text-[#245c3d] mb-3 font-semibold">
                      {item.organization}
                    </div>
                  )}

                  <p className="text-[#3a5a46] text-xs sm:text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Languages Section */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          variants={fadeUpItemVariants}
          className="max-w-4xl mx-auto bg-white border border-[#cfe3d5] rounded-3xl p-6 sm:p-8 shadow-sm"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-[#d9efe0] border border-[#a8d5ba] flex items-center justify-center text-[#245c3d]">
              <Languages className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#132a1c]">Languages Spoken</h3>
              <p className="text-xs text-[#587a64]">Communication proficiency</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {LANGUAGES.map((lang, lIdx) => (
              <motion.div
                key={lIdx}
                whileHover={{ y: -2 }}
                className="bg-white border border-[#cfe3d5] hover:border-[#7ab893] rounded-2xl p-4 flex items-center justify-between gap-2 transition-colors"
              >
                <span className="text-sm font-semibold text-[#132a1c]">{lang.name}</span>
                <span className="text-xs text-[#132a1c] font-mono bg-[#d9efe0] border border-[#a8d5ba] px-2.5 py-1 rounded-lg font-bold whitespace-nowrap">{lang.proficiency}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
