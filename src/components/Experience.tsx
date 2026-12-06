import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolioData';
import {
  sectionContainerVariants,
  fadeUpItemVariants,
  VIEWPORT_CONFIG,
  STANDARD_EASE,
} from './motionPrimitives';

export const Experience: React.FC = () => {
  return (
    <section
      id="experience"
      className="py-20 relative bg-white dark:bg-[#0B0D10] transition-colors duration-300"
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
            08 · Professional Contribution
          </motion.p>
          <motion.h2
            variants={fadeUpItemVariants}
            className="text-3xl sm:text-4xl font-extrabold text-[#111317] dark:text-[#F8F9FA] tracking-tight text-balance"
          >
            Academic{' '}
            <span className="font-editorial italic font-normal text-[#2563EB] dark:text-[#3B82F6] underline decoration-[#EAB308] dark:decoration-[#FACC15] underline-offset-4">
              Experience
            </span>
          </motion.h2>
          <motion.p
            variants={fadeUpItemVariants}
            className="mt-3 text-[#525866] dark:text-[#A1A8B3] text-sm sm:text-base"
          >
            Conducting specialized academic workshops and training sessions on IoT and Machine Learning.
          </motion.p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {EXPERIENCE.map((exp, index) => (
            <motion.div
              key={index}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              variants={fadeUpItemVariants}
              className="surface border border-[#E5E7EB] dark:border-[#222730] rounded-3xl p-6 sm:p-8 shadow-sm relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-[#2563EB] dark:bg-[#3B82F6]" />

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5 mb-2 text-xs font-mono">
                    <span className="font-bold uppercase tracking-wider text-[#2563EB] dark:text-[#3B82F6]">
                      {exp.role}
                    </span>
                    <span className="text-[#D1D5DB] dark:text-[#2E3440]" aria-hidden="true">·</span>
                    <span className="text-[#525866] dark:text-[#A1A8B3] inline-flex items-center gap-1.5 tabular-nums">
                      <Calendar className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#3B82F6]" />
                      <span>{exp.period}</span>
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#111317] dark:text-[#F8F9FA]">
                    {exp.institution}
                  </h3>
                  <div className="flex items-center gap-1.5 text-[#6B7280] dark:text-[#9CA3AF] text-xs mt-1">
                    <MapPin className="w-3.5 h-3.5 text-[#DC2626] dark:text-[#EF4444]" />
                    <span>{exp.location}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-xs font-mono uppercase text-[#6B7280] dark:text-[#9CA3AF] tracking-wider">
                  Conducted Sessions &amp; Workshops
                </h4>
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={VIEWPORT_CONFIG}
                  variants={sectionContainerVariants}
                  className="space-y-3"
                >
                  {exp.responsibilities.map((resp, rIdx) => (
                    <motion.div
                      key={rIdx}
                      variants={fadeUpItemVariants}
                      whileHover={{ x: 4, transition: { duration: 0.2, ease: STANDARD_EASE } }}
                      className="flex items-start gap-3 bg-white dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730] hover:border-[#2563EB] dark:hover:border-[#3B82F6] rounded-2xl p-4 transition-colors"
                    >
                      <div className="w-6 h-6 rounded-xl surface border border-[#E5E7EB] dark:border-[#222730] flex items-center justify-center text-[#16A34A] dark:text-[#22C55E] flex-shrink-0 mt-0.5">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      <p className="text-[#525866] dark:text-[#A1A8B3] text-sm leading-relaxed">
                        {resp}
                      </p>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
