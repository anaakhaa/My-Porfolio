import React from 'react';
import { motion } from 'framer-motion';
import { User, Sparkles, BookOpen, Cpu, Target, CheckCircle2 } from 'lucide-react';
import {
  sectionContainerVariants,
  fadeUpItemVariants,
  fadeSlideLeftVariants,
  fadeSlideRightVariants,
  VIEWPORT_CONFIG,
  EXECUTIVE_EASE,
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
    },
    {
      icon: Cpu,
      title: 'Technical Expertise',
      subtitle: 'AI, NLP & Hardware',
      description:
        'Proficient in Python, Machine Learning models, Transformers (BERT/RoBERTa), spaCy, Streamlit, and IoT sensor integration.',
    },
    {
      icon: Target,
      title: 'Career Objective',
      subtitle: 'Global AI Opportunities',
      description:
        'Eager to contribute to enterprise technology and intelligent solution development worldwide. Available on 30 days notice.',
    },
  ];

  return (
    <section
      id="about"
      className="py-20 relative bg-[#f5faf6] border-b border-[#cfe3d5]"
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
            <User className="w-3.5 h-3.5 text-[#245c3d]" />
            <span>Professional Profile</span>
          </motion.div>
          <motion.h2
            variants={fadeUpItemVariants}
            className="text-3xl sm:text-4xl font-extrabold text-[#132a1c] tracking-tight"
          >
            About <span className="text-[#245c3d] underline decoration-[#a8d5ba]">Me</span>
          </motion.h2>
          <motion.p
            variants={fadeUpItemVariants}
            className="mt-3 text-[#3a5a46] text-sm sm:text-base"
          >
            Bridging electronic hardware systems with advanced artificial intelligence and machine learning applications.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Narrative */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            variants={fadeSlideLeftVariants}
            className="lg:col-span-7 space-y-6"
          >
            <div className="bg-white border border-[#cfe3d5] rounded-3xl p-6 sm:p-8 shadow-sm space-y-4">
              <h3 className="text-xl font-bold text-[#132a1c] flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#245c3d]" />
                <span>Interdisciplinary AI Engineer & Researcher</span>
              </h3>

              <p className="text-[#3a5a46] leading-relaxed text-sm sm:text-base">
                I am a postgraduate in Artificial Intelligence with a strong foundational undergraduate background in Electronics. This unique interdisciplinary background allows me to approach technical challenges analytically and contribute to developing practical, end-to-end intelligent solutions.
              </p>

              <p className="text-[#3a5a46] leading-relaxed text-sm sm:text-base">
                My core interests lie in <strong className="text-[#132a1c] font-semibold">Machine Learning, Natural Language Processing (NLP), Computer Vision, and Data Science</strong>. I have hands-on academic research and technical project experience ranging from IoT telemetry to advanced transformer-based risk detection frameworks and hyperlocal campus platforms.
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
                    <div className="w-5 h-5 rounded-full bg-[#d9efe0] border border-[#a8d5ba] flex items-center justify-center text-[#245c3d] mt-0.5 flex-shrink-0">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-xs text-[#3a5a46]">{text}</span>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.div>

          {/* Right Column: Staggered Quick Info Cards */}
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
                  whileHover={{ y: -3, transition: { duration: 0.2, ease: EXECUTIVE_EASE } }}
                  className="bg-white border border-[#cfe3d5] rounded-2xl p-5 hover:border-[#7ab893] transition-colors shadow-sm"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-[#d9efe0] border border-[#a8d5ba] flex items-center justify-center text-[#245c3d]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-[#132a1c]">{card.title}</h4>
                      <p className="text-xs text-[#587a64]">{card.subtitle}</p>
                    </div>
                  </div>
                  <p className="text-xs text-[#3a5a46] leading-relaxed">{card.description}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
