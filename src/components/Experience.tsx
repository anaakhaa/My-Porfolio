import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolioData';
import {
  sectionContainerVariants,
  fadeUpItemVariants,
  VIEWPORT_CONFIG,
  EXECUTIVE_EASE,
} from './motionPrimitives';

export const Experience: React.FC = () => {
  return (
    <section
      id="experience"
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
            <Briefcase className="w-3.5 h-3.5 text-[#245c3d]" />
            <span>Professional Contribution</span>
          </motion.div>
          <motion.h2
            variants={fadeUpItemVariants}
            className="text-3xl sm:text-4xl font-extrabold text-[#132a1c] tracking-tight"
          >
            Work <span className="text-[#245c3d] underline decoration-[#a8d5ba]">Experience</span>
          </motion.h2>
          <motion.p
            variants={fadeUpItemVariants}
            className="mt-3 text-[#3a5a46] text-sm sm:text-base"
          >
            Conducting specialized academic workshops and training sessions on IoT and Machine Learning.
          </motion.p>
        </motion.div>

        {/* Experience Timeline */}
        <div className="max-w-4xl mx-auto">
          {EXPERIENCE.map((exp, index) => (
            <motion.div
              key={index}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              variants={fadeUpItemVariants}
              className="bg-[#f5faf6] border border-[#cfe3d5] rounded-3xl p-6 sm:p-8 shadow-sm relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-[#5b9a74]" />

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-3 py-1 rounded-full bg-[#245c3d] text-white font-bold text-xs">
                      {exp.role}
                    </span>
                    <span className="text-xs text-[#3a5a46] font-mono flex items-center gap-1 bg-[#f5faf6] px-2.5 py-1 rounded-lg border border-[#cfe3d5]">
                      <Calendar className="w-3.5 h-3.5 text-[#245c3d]" />
                      <span>{exp.period}</span>
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#132a1c]">
                    {exp.institution}
                  </h3>
                  <div className="flex items-center gap-1.5 text-[#587a64] text-xs mt-1">
                    <MapPin className="w-3.5 h-3.5 text-[#245c3d]" />
                    <span>{exp.location}</span>
                  </div>
                </div>
              </div>

              {/* Responsibilities / Workshops */}
              <div className="space-y-4">
                <h4 className="text-xs font-mono uppercase text-[#587a64] tracking-wider">Conducted Sessions & Workshops</h4>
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
                      whileHover={{ x: 4, transition: { duration: 0.2, ease: EXECUTIVE_EASE } }}
                      className="flex items-start gap-3 bg-white border border-[#cfe3d5] hover:border-[#7ab893] rounded-2xl p-4 transition-colors"
                    >
                      <div className="w-6 h-6 rounded-xl bg-[#d9efe0] border border-[#a8d5ba] flex items-center justify-center text-[#245c3d] flex-shrink-0 mt-0.5">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      <p className="text-[#3a5a46] text-sm leading-relaxed">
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
