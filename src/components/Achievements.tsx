import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Award, Star, Globe, Users, Languages } from 'lucide-react';
import { ACHIEVEMENTS, LANGUAGES } from '../data/portfolioData';
import {
  sectionContainerVariants,
  fadeUpItemVariants,
  VIEWPORT_CONFIG,
  STANDARD_EASE,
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
      className="py-20 relative surface border-y border-[#E5E7EB] dark:border-[#222730] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          variants={sectionContainerVariants}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <motion.p
            variants={fadeUpItemVariants}
            className="text-xs font-mono font-semibold uppercase tracking-wider text-[#DC2626] dark:text-[#EF4444] mb-2"
          >
            09 · Honors &amp; Recognitions
          </motion.p>
          <motion.h2
            variants={fadeUpItemVariants}
            className="text-3xl sm:text-4xl font-extrabold text-[#111317] dark:text-[#F8F9FA] tracking-tight text-balance"
          >
            Achievements &amp;{' '}
            <span className="font-editorial italic font-normal text-[#2563EB] dark:text-[#3B82F6] underline decoration-[#EAB308] dark:decoration-[#FACC15] underline-offset-4">
              Awards
            </span>
          </motion.h2>
          <motion.p
            variants={fadeUpItemVariants}
            className="mt-3 text-[#525866] dark:text-[#A1A8B3] text-sm sm:text-base"
          >
            University ranks, state innovation awards, global hackathons, and leadership roles.
          </motion.p>
        </motion.div>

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
                whileHover={{ y: -5, transition: { duration: 0.22, ease: STANDARD_EASE } }}
                className="bg-white dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730] rounded-3xl p-6 sm:p-7 flex flex-col justify-between hover:border-[#2563EB] dark:hover:border-[#3B82F6] transition-colors shadow-sm hover:shadow-md group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl surface border border-[#E5E7EB] dark:border-[#222730] flex items-center justify-center text-[#CA8A04] dark:text-[#FACC15] group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#CA8A04] dark:text-[#FACC15]">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#111317] dark:text-[#F8F9FA] mb-2 group-hover:text-[#2563EB] dark:group-hover:text-[#3B82F6] transition-colors">
                    {item.title}
                  </h3>

                  {item.organization && (
                    <div className="text-xs font-mono text-[#6B7280] dark:text-[#9CA3AF] mb-3 font-semibold">
                      {item.organization}
                    </div>
                  )}

                  <p className="text-[#525866] dark:text-[#A1A8B3] text-xs sm:text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          variants={fadeUpItemVariants}
          className="max-w-4xl mx-auto bg-white dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730] rounded-3xl p-6 sm:p-8 shadow-sm"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl surface border border-[#E5E7EB] dark:border-[#222730] flex items-center justify-center text-[#2563EB] dark:text-[#3B82F6]">
              <Languages className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#111317] dark:text-[#F8F9FA]">Languages Spoken</h3>
              <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">Communication proficiency</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {LANGUAGES.map((lang, lIdx) => (
              <motion.div
                key={lIdx}
                whileHover={{ y: -2 }}
                className="surface border border-[#E5E7EB] dark:border-[#222730] hover:border-[#2563EB] dark:hover:border-[#3B82F6] rounded-2xl p-4 flex items-center justify-between gap-2 transition-colors"
              >
                <span className="text-sm font-semibold text-[#111317] dark:text-[#F8F9FA]">{lang.name}</span>
                <span className="text-xs text-[#16A34A] dark:text-[#22C55E] font-mono font-bold whitespace-nowrap">
                  {lang.proficiency}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
