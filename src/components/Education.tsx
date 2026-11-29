import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, Calendar, Building, Sparkles } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import {
  sectionContainerVariants,
  fadeUpItemVariants,
  VIEWPORT_CONFIG,
  EXECUTIVE_EASE,
} from './motionPrimitives';

export const Education: React.FC = () => {
  return (
    <section
      id="education"
      className="py-20 relative bg-white"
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
            <GraduationCap className="w-3.5 h-3.5 text-[#245c3d]" />
            <span>Academic Background</span>
          </motion.div>
          <motion.h2
            variants={fadeUpItemVariants}
            className="text-3xl sm:text-4xl font-extrabold text-[#132a1c] tracking-tight"
          >
            Education & <span className="text-[#245c3d] underline decoration-[#a8d5ba]">Credentials</span>
          </motion.h2>
          <motion.p
            variants={fadeUpItemVariants}
            className="mt-3 text-[#3a5a46] text-sm sm:text-base"
          >
            Recognized university ranks highlighting academic rigor and dedication to excellence.
          </motion.p>
        </motion.div>

        {/* Education Timeline Cards */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          variants={sectionContainerVariants}
          className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {EDUCATION.map((item, index) => (
            <motion.div
              key={index}
              variants={fadeUpItemVariants}
              whileHover={{ y: -5, transition: { duration: 0.22, ease: EXECUTIVE_EASE } }}
              className="bg-[#f5faf6] border border-[#cfe3d5] rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col justify-between relative group hover:border-[#7ab893] transition-colors hover:shadow-md"
            >
              <div>
                {/* Top Badge */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#245c3d] text-white font-bold text-xs">
                    <Award className="w-3.5 h-3.5 text-[#d9efe0]" />
                    <span>{item.rank}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-mono text-[#3a5a46] bg-white px-2.5 py-1 rounded-lg border border-[#cfe3d5]">
                    <Calendar className="w-3.5 h-3.5 text-[#245c3d]" />
                    <span>{item.period}</span>
                  </div>
                </div>

                {/* Degree Title */}
                <h3 className="text-lg sm:text-xl font-bold text-[#132a1c] mb-2 group-hover:text-[#245c3d] transition-colors">
                  {item.degree}
                </h3>

                {/* Institution */}
                <div className="flex items-center gap-2 text-[#3a5a46] text-xs sm:text-sm font-medium mb-4">
                  <Building className="w-4 h-4 text-[#245c3d] flex-shrink-0" />
                  <span>{item.institution}</span>
                </div>

                {/* Description */}
                <p className="text-[#3a5a46] text-xs sm:text-sm leading-relaxed">
                  {item.description}
                </p>

                {item.skills && item.skills.length > 0 && (
                  <div className="mt-4 pt-3 border-t border-[#cfe3d5]/70 text-xs text-[#3a5a46]">
                    <span className="font-bold text-[#132a1c]">Skills:</span>{' '}
                    <span>{item.skills.join(', ')}</span>
                  </div>
                )}
              </div>

              {/* Bottom Accent Line */}
              <div className="mt-6 pt-4 border-t border-[#cfe3d5] flex items-center justify-between text-xs text-[#587a64]">
                <span className="font-mono">{item.credentialType || 'Verified Degree'}</span>
                <span className="text-[#245c3d] flex items-center gap-1 font-medium">
                  <Sparkles className="w-3 h-3" />
                  <span>Academic Record</span>
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
