import React, { Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Github, Linkedin, Sparkles, Award, Cpu, Brain, CheckCircle2 } from 'lucide-react';
import { CERTIFICATIONS, PROJECTS, PersonalInfo } from '../data/portfolioData';
import { EXECUTIVE_EASE } from './motionPrimitives';

const ThreeBackground = lazy(() =>
  import('./ThreeBackground').then((m) => ({ default: m.ThreeBackground }))
);

interface HeroProps {
  onOpenResume: () => void;
  personalInfo: PersonalInfo;
}

const heroContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const heroItem = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EXECUTIVE_EASE },
  },
};

export const Hero: React.FC<HeroProps> = ({ onOpenResume, personalInfo }) => {
  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden bg-white">
      {/* Three.js Interactive 3D AI Background */}
      <Suspense fallback={null}>
        <ThreeBackground />
      </Suspense>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Staggered Editorial Entrance */}
          <motion.div
            variants={heroContainer}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 space-y-6 text-center lg:text-left"
          >
            <motion.div
              variants={heroItem}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#d9efe0] border border-[#a8d5ba] text-[#132a1c] text-xs font-bold tracking-wide shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#245c3d]" />
              <span>{personalInfo.title}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#245c3d]" />
            </motion.div>

            <motion.div variants={heroItem} className="space-y-3">
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#132a1c]">
                Hi, I'm <span className="text-[#245c3d] underline decoration-[#a8d5ba]">{personalInfo.name}</span>
              </h1>
              <p className="text-lg sm:text-xl font-medium text-[#3a5a46] font-mono">
                {personalInfo.tagline}
              </p>
            </motion.div>

            <motion.p
              variants={heroItem}
              className="text-[#3a5a46] text-base sm:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0 font-normal"
            >
              "{personalInfo.summary}"
            </motion.p>

            <motion.div
              variants={heroItem}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2"
            >
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href="#projects"
                className="group flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#245c3d] text-white font-bold text-sm shadow-md hover:bg-[#1c4a31] transition-colors"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </motion.a>

              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={onOpenResume}
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#f5faf6] hover:bg-[#eef7f0] text-[#132a1c] border border-[#cfe3d5] hover:border-[#7ab893] font-semibold text-sm shadow-sm transition-colors"
              >
                <Download className="w-4 h-4 text-[#245c3d]" />
                <span>Download Resume</span>
              </motion.button>
            </motion.div>

            <motion.div
              variants={heroItem}
              className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-sm text-[#3a5a46]"
            >
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#5b9a74]"></span>
                <span className="font-semibold text-[#132a1c]">{personalInfo.location}</span>
              </div>
              <div className="flex items-center gap-3">
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-[#3a5a46] hover:text-[#245c3d] transition-colors font-medium"
                >
                  <Linkedin className="w-4 h-4 text-[#245c3d]" />
                  <span>LinkedIn</span>
                </a>
                <span className="text-[#cfe3d5]">•</span>
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-[#3a5a46] hover:text-[#245c3d] transition-colors font-medium"
                >
                  <Github className="w-4 h-4 text-[#245c3d]" />
                  <span>GitHub</span>
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Animated AI Intelligence Emblem Card */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.15, ease: EXECUTIVE_EASE }}
            className="lg:col-span-5 flex justify-center relative"
          >
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25, ease: EXECUTIVE_EASE }}
              className="relative w-full max-w-md bg-white/95 border border-[#cfe3d5] rounded-3xl p-6 sm:p-8 shadow-xl shadow-[#132a1c]/5 flex flex-col items-center text-center"
            >
              {/* Brand Monogram Emblem */}
              <motion.div
                animate={{ y: [-3, 3, -3] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="relative w-40 h-40 sm:w-44 sm:h-44 rounded-3xl bg-gradient-to-tr from-[#7ab893] via-[#a8d5ba] to-[#d9efe0] p-[2px] shadow-lg mb-6 group"
              >
                <div className="w-full h-full bg-white rounded-[22px] overflow-hidden relative flex items-center justify-center">
                  <img
                    src="/assets/aistudio/Gemini_Generated_Image_tb6qcmtb6qcmtb6q_8b9a4057.png"
                    alt="Anakha R. personal emblem"
                    className="w-full h-full object-cover object-[50%_44%] scale-[2.3] group-hover:scale-[2.4] transition-transform duration-300"
                  />
                </div>
              </motion.div>

              <h3 className="text-xl font-bold text-[#132a1c] mb-1">Anakha Ramesh</h3>
              <p className="text-xs text-[#587a64] font-mono mb-6">{personalInfo.title}</p>

              <div className="grid grid-cols-2 gap-3 w-full">
                <motion.div
                  whileHover={{ y: -2 }}
                  className="bg-[#f5faf6] border border-[#cfe3d5] rounded-xl p-3 text-left transition-colors hover:border-[#7ab893]"
                >
                  <div className="flex items-center gap-1.5 text-[#132a1c] font-bold text-sm mb-0.5">
                    <Award className="w-4 h-4 text-[#245c3d]" />
                    <span>3rd Rank</span>
                  </div>
                  <p className="text-[11px] text-[#3a5a46]">MSc Artificial Intelligence</p>
                </motion.div>
                <motion.div
                  whileHover={{ y: -2 }}
                  className="bg-[#f5faf6] border border-[#cfe3d5] rounded-xl p-3 text-left transition-colors hover:border-[#7ab893]"
                >
                  <div className="flex items-center gap-1.5 text-[#132a1c] font-bold text-sm mb-0.5">
                    <Award className="w-4 h-4 text-[#245c3d]" />
                    <span>7th Rank</span>
                  </div>
                  <p className="text-[11px] text-[#3a5a46]">BSc Electronics</p>
                </motion.div>
              </div>

              <div className="mt-5 pt-4 border-t border-[#cfe3d5] w-full flex items-center justify-between text-xs text-[#3a5a46] font-mono">
                <span>Projects: {PROJECTS.length} Featured</span>
                <span className="text-[#245c3d] font-bold">{CERTIFICATIONS.length} Certifications</span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom KPI Strip with Staggered Entrance */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.08, delayChildren: 0.35 },
            },
          }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { label: "Postgraduate Degree", value: "MSc AI (3rd Rank)", icon: Brain },
            { label: "Undergraduate Degree", value: "BSc Electronics (7th Rank)", icon: Cpu },
            { label: "State Innovation", value: "K-DISC State Winner", icon: Award },
            { label: "Relocation Status", value: "Open Worldwide", icon: CheckCircle2 },
          ].map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={idx}
                variants={heroItem}
                whileHover={{ y: -3 }}
                className="bg-[#f5faf6] border border-[#cfe3d5] hover:border-[#7ab893] rounded-2xl p-4 flex items-center gap-3 shadow-sm transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-[#d9efe0] border border-[#a8d5ba] flex items-center justify-center text-[#245c3d] flex-shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-[#587a64]">{stat.label}</div>
                  <div className="text-sm font-bold text-[#132a1c]">{stat.value}</div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
