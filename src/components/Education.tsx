import React from 'react';
import { motion } from 'framer-motion';
import { Building, Calendar } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import {
  sectionContainerVariants,
  fadeUpItemVariants,
  VIEWPORT_CONFIG,
  STANDARD_EASE,
} from './motionPrimitives';

export const Education: React.FC = () => {
  return (
    <section
      id="education"
      className="py-20 relative bg-white dark:bg-[#0B0D10] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          variants={sectionContainerVariants}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <motion.p
            variants={fadeUpItemVariants}
            className="text-xs font-mono font-semibold uppercase tracking-wider text-[#DC2626] dark:text-[#EF4444] mb-2"
          >
            02 · Academic Background
          </motion.p>
          <motion.h2
            variants={fadeUpItemVariants}
            className="text-3xl sm:text-4xl font-extrabold text-[#111317] dark:text-[#F8F9FA] tracking-tight text-balance"
          >
            Education &amp;{' '}
            <span className="font-editorial italic font-normal text-[#2563EB] dark:text-[#3B82F6] underline decoration-[#EAB308] dark:decoration-[#FACC15] underline-offset-4">
              Credentials
            </span>
          </motion.h2>
          <motion.p
            variants={fadeUpItemVariants}
            className="mt-3 text-[#525866] dark:text-[#A1A8B3] text-sm sm:text-base"
          >
            Recognized university ranks highlighting academic rigor and dedication to excellence.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          variants={sectionContainerVariants}
          className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {EDUCATION.map((item, index) => (
            <motion.article
              key={index}
              variants={fadeUpItemVariants}
              whileHover={{ y: -5, transition: { duration: 0.22, ease: STANDARD_EASE } }}
              className="surface border border-[#E5E7EB] dark:border-[#222730] rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col justify-between relative group hover:border-[#2563EB] dark:hover:border-[#3B82F6] transition-colors"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4 text-xs font-mono">
                  <span className="font-bold text-[#CA8A04] dark:text-[#FACC15] uppercase tracking-wider">
                    {item.rank}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[#6B7280] dark:text-[#9CA3AF] tabular-nums">
                    <Calendar className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#3B82F6]" />
                    <span>{item.period}</span>
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-[#111317] dark:text-[#F8F9FA] mb-2 group-hover:text-[#2563EB] dark:group-hover:text-[#3B82F6] transition-colors">
                  {item.degree}
                </h3>

                <div className="flex items-center gap-2 text-[#525866] dark:text-[#A1A8B3] text-xs sm:text-sm font-medium mb-4">
                  <Building className="w-4 h-4 text-[#2563EB] dark:text-[#3B82F6] flex-shrink-0" />
                  <span>{item.institution}</span>
                </div>

                <p className="text-[#525866] dark:text-[#A1A8B3] text-xs sm:text-sm leading-relaxed">
                  {item.description}
                </p>

                {item.skills && item.skills.length > 0 && (
                  <div className="mt-4 pt-3 border-t border-[#E5E7EB] dark:border-[#222730] text-xs text-[#525866] dark:text-[#A1A8B3]">
                    <span className="font-bold text-[#111317] dark:text-[#F8F9FA]">Focus:</span>{' '}
                    <span>{item.skills.join(' · ')}</span>
                  </div>
                )}
              </div>

              <div className="mt-6 pt-4 border-t border-[#E5E7EB] dark:border-[#222730] flex items-center justify-between text-xs text-[#6B7280] dark:text-[#9CA3AF] font-mono">
                <span>{item.credentialType || 'Verified Degree'}</span>
                <span className="text-[#16A34A] dark:text-[#22C55E] font-semibold">Academic Record</span>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
