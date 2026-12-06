import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, BookOpen, Cpu, Target, CheckCircle2 } from 'lucide-react';
import {
  sectionContainerVariants,
  fadeUpItemVariants,
  fadeSlideLeftVariants,
  fadeSlideRightVariants,
  VIEWPORT_CONFIG,
  STANDARD_EASE,
} from './motionPrimitives';

export const About: React.FC = () => {
  const highlights = [
    'University 3rd Rank in MSc AI',
    'University 7th Rank in BSc Electronics',
    'State Winner in K-DISC Innovation',
    'Open to global remote & relocation roles',
  ];

  const capabilityCards = [
    {
      icon: BookOpen,
      title: 'Academic Excellence',
      subtitle: 'Dual University Ranks',
      description: 'Ranked 3rd in MSc Artificial Intelligence (Saintgits) and 7th in BSc Electronics (CAS).',
      accent: 'text-[#CA8A04] dark:text-[#FACC15]',
    },
    {
      icon: Cpu,
      title: 'Technical Expertise',
      subtitle: 'AI, NLP & Hardware',
      description:
        'Proficient in Python, Machine Learning models, Transformers (BERT/RoBERTa), spaCy, Streamlit, and IoT sensor integration.',
      accent: 'text-[#2563EB] dark:text-[#3B82F6]',
    },
    {
      icon: Target,
      title: 'Career Objective',
      subtitle: 'Global AI Opportunities',
      description:
        'Eager to contribute to enterprise technology and intelligent solution development worldwide. Available on 30 days notice.',
      accent: 'text-[#16A34A] dark:text-[#22C55E]',
    },
  ];

  return (
    <section
      id="about"
      className="py-20 relative surface border-y border-[#E5E7EB] dark:border-[#222730] transition-colors duration-300"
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
            01 · Professional Profile
          </motion.p>
          <motion.h2
            variants={fadeUpItemVariants}
            className="text-3xl sm:text-4xl font-extrabold text-[#111317] dark:text-[#F8F9FA] tracking-tight text-balance"
          >
            About{' '}
            <span className="font-editorial italic font-normal text-[#2563EB] dark:text-[#3B82F6] underline decoration-[#EAB308] dark:decoration-[#FACC15] underline-offset-4">
              Me
            </span>
          </motion.h2>
          <motion.p
            variants={fadeUpItemVariants}
            className="mt-3 text-[#525866] dark:text-[#A1A8B3] text-sm sm:text-base"
          >
            Bridging electronic hardware systems with advanced artificial intelligence and machine learning applications.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            variants={fadeSlideLeftVariants}
            className="lg:col-span-7 space-y-6"
          >
            <div className="bg-white dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730] rounded-3xl p-6 sm:p-8 shadow-sm space-y-4">
              <h3 className="text-xl font-bold text-[#111317] dark:text-[#F8F9FA] flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#2563EB] dark:text-[#3B82F6]" />
                <span>Interdisciplinary AI Engineer &amp; Researcher</span>
              </h3>

              <p className="text-[#525866] dark:text-[#A1A8B3] leading-relaxed text-sm sm:text-base">
                As an Artificial Intelligence postgraduate grounded in Electronics, I bring an interdisciplinary systems perspective—combining hardware-level analytical rigor with modern software and AI engineering to build practical, end-to-end intelligent solutions.
              </p>

              <p className="text-[#525866] dark:text-[#A1A8B3] leading-relaxed text-sm sm:text-base">
                My work centers on{' '}
                <strong className="text-[#111317] dark:text-[#F8F9FA] font-semibold">
                  Machine Learning, Natural Language Processing (NLP), Computer Vision, and Data Science
                </strong>
                . Through hands-on research and applied engineering, I have built systems spanning real-time IoT telemetry, transformer-based risk detection frameworks, and hyperlocal campus platforms.
              </p>

              <motion.div
                variants={sectionContainerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_CONFIG}
                className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3"
              >
                {highlights.map((text, idx) => (
                  <motion.div
                    key={idx}
                    variants={fadeUpItemVariants}
                    className="flex items-start gap-2.5"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#16A34A] dark:text-[#22C55E] mt-0.5 flex-shrink-0" />
                    <span className="text-xs text-[#525866] dark:text-[#A1A8B3]">{text}</span>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            variants={sectionContainerVariants}
            className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4"
          >
            {capabilityCards.map((card) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.title}
                  variants={fadeSlideRightVariants}
                  whileHover={{ y: -3, transition: { duration: 0.2, ease: STANDARD_EASE } }}
                  className="bg-white dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730] rounded-2xl p-5 hover:border-[#2563EB] dark:hover:border-[#3B82F6] transition-colors shadow-sm"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`w-10 h-10 rounded-xl surface border border-[#E5E7EB] dark:border-[#222730] flex items-center justify-center ${card.accent}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-[#111317] dark:text-[#F8F9FA]">{card.title}</h4>
                      <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">{card.subtitle}</p>
                    </div>
                  </div>
                  <p className="text-xs text-[#525866] dark:text-[#A1A8B3] leading-relaxed">{card.description}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
