import React, { Suspense, lazy } from 'react';
import { ArrowRight, Download, Github, Linkedin, Sparkles, Award, Cpu, Brain, CheckCircle2 } from 'lucide-react';
import { CERTIFICATIONS, PROJECTS, PersonalInfo } from '../data/portfolioData';

const ThreeBackground = lazy(() =>
  import('./ThreeBackground').then((m) => ({ default: m.ThreeBackground }))
);

interface HeroProps {
  onOpenResume: () => void;
  personalInfo: PersonalInfo;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume, personalInfo }) => {
  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden bg-[#070d1d]">
      {/* Three.js Interactive 3D AI Background */}
      <Suspense fallback={null}>
        <ThreeBackground />
      </Suspense>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#f4f1ea] text-[#070d1d] text-xs font-bold tracking-wide shadow-lg">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{personalInfo.title}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#070d1d]" />
            </div>

            <div className="space-y-3">
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#f4f1ea]">
                Hi, I'm <span className="text-[#f4f1ea] underline decoration-[#f4f1ea]/40">{personalInfo.name}</span>
              </h1>
              <p className="text-lg sm:text-xl font-medium text-slate-300 font-mono">
                {personalInfo.tagline}
              </p>
            </div>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0 font-normal">
              "{personalInfo.summary}"
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href="#projects"
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#f4f1ea] text-[#070d1d] font-bold text-sm shadow-xl hover:bg-slate-200 transition-all transform hover:-translate-y-0.5"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                onClick={onOpenResume}
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#0f1a36] hover:bg-[#16254a] text-[#f4f1ea] border border-[#f4f1ea]/25 font-semibold text-sm shadow-lg transition-all transform hover:-translate-y-0.5"
              >
                <Download className="w-4 h-4 text-[#f4f1ea]" />
                <span>Download Resume</span>
              </button>
            </div>

            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-sm text-slate-300">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#f4f1ea]"></span>
                <span className="font-semibold text-[#f4f1ea]">{personalInfo.location}</span>
              </div>
              <div className="flex items-center gap-3">
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-slate-300 hover:text-[#f4f1ea] transition-colors"
                >
                  <Linkedin className="w-4 h-4 text-[#f4f1ea]" />
                  <span>LinkedIn</span>
                </a>
                <span className="text-slate-600">•</span>
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-slate-300 hover:text-[#f4f1ea] transition-colors"
                >
                  <Github className="w-4 h-4 text-[#f4f1ea]" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Professional AI Intelligence Emblem Avatar Card */}
          <div className="lg:col-span-5 flex justify-center relative">
            
            <div className="relative w-full max-w-md bg-[#0f1a36]/90 border border-[#f4f1ea]/20 rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col items-center text-center">
              
              {/* Custom Crafted Geometric AI Crest Emblem */}
              <div className="relative w-40 h-40 sm:w-44 sm:h-44 rounded-3xl bg-gradient-to-tr from-[#f4f1ea] via-[#d7d0c0] to-slate-400 p-[2px] shadow-2xl mb-6 group">
                <div className="w-full h-full bg-[#070d1d] rounded-[22px] flex flex-col items-center justify-center relative overflow-hidden p-4">
                  <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#f4f1ea_1px,transparent_1px)] [background-size:14px_14px]" />

                  <svg
                    viewBox="0 0 120 120"
                    className="w-24 h-24 relative z-10 group-hover:scale-105 transition-transform duration-300"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="crestGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#f4f1ea" />
                        <stop offset="100%" stopColor="#93c5fd" />
                      </linearGradient>
                    </defs>
                    {/* Outer Orbital Hexagon & Ring */}
                    <circle
                      cx="60"
                      cy="60"
                      r="50"
                      fill="none"
                      stroke="#f4f1ea"
                      strokeOpacity="0.22"
                      strokeWidth="1.5"
                      strokeDasharray="6 4"
                    />
                    <polygon
                      points="60,14 100,37 100,83 60,106 20,83 20,37"
                      fill="#0f1a36"
                      fillOpacity="0.85"
                      stroke="url(#crestGrad)"
                      strokeWidth="2"
                    />
                    {/* Inner Neural Constellation */}
                    <line x1="60" y1="30" x2="40" y2="54" stroke="#f4f1ea" strokeOpacity="0.45" strokeWidth="1.5" />
                    <line x1="60" y1="30" x2="80" y2="54" stroke="#f4f1ea" strokeOpacity="0.45" strokeWidth="1.5" />
                    <line x1="40" y1="54" x2="60" y2="86" stroke="#f4f1ea" strokeOpacity="0.45" strokeWidth="1.5" />
                    <line x1="80" y1="54" x2="60" y2="86" stroke="#f4f1ea" strokeOpacity="0.45" strokeWidth="1.5" />
                    <line x1="40" y1="54" x2="80" y2="54" stroke="#93c5fd" strokeOpacity="0.55" strokeWidth="1.5" />
                    {/* Nodes */}
                    <circle cx="60" cy="30" r="3.5" fill="#f4f1ea" />
                    <circle cx="40" cy="54" r="3.5" fill="#93c5fd" />
                    <circle cx="80" cy="54" r="3.5" fill="#93c5fd" />
                    <circle cx="60" cy="86" r="3.5" fill="#f4f1ea" />
                    {/* Central AR Monogram */}
                    <text
                      x="60"
                      y="64"
                      textAnchor="middle"
                      fill="#f4f1ea"
                      fontSize="18"
                      fontWeight="800"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                      letterSpacing="1"
                    >
                      AR
                    </text>
                  </svg>

                  <span className="font-mono text-[11px] text-[#f4f1ea] font-bold tracking-[0.22em] uppercase mt-1 relative z-10">
                    ANAKHA R.
                  </span>
                </div>
              </div>

              <h3 className="text-xl font-bold text-[#f4f1ea] mb-1">Anakha Ramesh</h3>
              <p className="text-xs text-[#f4f1ea]/80 font-mono mb-6">{personalInfo.title}</p>

              <div className="grid grid-cols-2 gap-3 w-full">
                <div className="bg-[#16254a] border border-[#f4f1ea]/15 rounded-xl p-3 text-left">
                  <div className="flex items-center gap-1.5 text-[#f4f1ea] font-bold text-sm mb-0.5">
                    <Award className="w-4 h-4 text-[#f4f1ea]" />
                    <span>3rd Rank</span>
                  </div>
                  <p className="text-[11px] text-slate-300">MSc Artificial Intelligence</p>
                </div>
                <div className="bg-[#16254a] border border-[#f4f1ea]/15 rounded-xl p-3 text-left">
                  <div className="flex items-center gap-1.5 text-[#f4f1ea] font-bold text-sm mb-0.5">
                    <Award className="w-4 h-4 text-[#f4f1ea]" />
                    <span>7th Rank</span>
                  </div>
                  <p className="text-[11px] text-slate-300">BSc Electronics</p>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-[#f4f1ea]/15 w-full flex items-center justify-between text-xs text-slate-300 font-mono">
                <span>Projects: {PROJECTS.length} Featured</span>
                <span className="text-[#f4f1ea] font-bold">{CERTIFICATIONS.length} Certifications</span>
              </div>

            </div>

          </div>

        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Postgraduate Degree", value: "MSc AI (3rd Rank)", icon: Brain },
            { label: "Undergraduate Degree", value: "BSc Electronics (7th Rank)", icon: Cpu },
            { label: "State Innovation", value: "K-DISC State Winner", icon: Award },
            { label: "Relocation Status", value: "Open Worldwide", icon: CheckCircle2 },
          ].map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div key={idx} className="bg-[#0f1a36]/90 border border-[#f4f1ea]/15 rounded-2xl p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#f4f1ea]/10 border border-[#f4f1ea]/25 flex items-center justify-center text-[#f4f1ea] flex-shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-300">{stat.label}</div>
                  <div className="text-sm font-bold text-[#f4f1ea]">{stat.value}</div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
