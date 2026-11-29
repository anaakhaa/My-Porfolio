import React from 'react';
import { User, Sparkles, BookOpen, Cpu, Target, CheckCircle2 } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section
      id="about"
      className="py-20 relative bg-[#060b18] border-y border-[#f4f1ea]/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f4f1ea] text-[#070d1d] text-xs font-bold mb-3 shadow">
            <User className="w-3.5 h-3.5" />
            <span>Professional Profile</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#f4f1ea] tracking-tight">
            About <span className="underline decoration-[#f4f1ea]/40">Me</span>
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base">
            Bridging electronic hardware systems with advanced artificial intelligence and machine learning applications.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Narrative */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-[#0f1a36]/80 backdrop-blur-md border border-[#f4f1ea]/15 rounded-3xl p-6 sm:p-8 shadow-xl space-y-4">
              <h3 className="text-xl font-bold text-[#f4f1ea] flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#f4f1ea]" />
                <span>Interdisciplinary AI Engineer & Researcher</span>
              </h3>
              
              <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                I am a postgraduate in Artificial Intelligence with a strong foundational undergraduate background in Electronics. This unique interdisciplinary background allows me to approach technical challenges analytically and contribute to developing practical, end-to-end intelligent solutions.
              </p>

              <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                My core interests lie in <strong className="text-[#f4f1ea] font-semibold">Machine Learning, Natural Language Processing (NLP), Computer Vision, and Data Science</strong>. I have hands-on academic research and technical project experience ranging from IoT telemetry to advanced transformer-based risk detection frameworks and hyperlocal campus platforms.
              </p>

              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-[#f4f1ea]/10 border border-[#f4f1ea]/30 flex items-center justify-center text-[#f4f1ea] mt-0.5 flex-shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs text-slate-300">University 3rd Rank in MSc AI</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-[#f4f1ea]/10 border border-[#f4f1ea]/30 flex items-center justify-center text-[#f4f1ea] mt-0.5 flex-shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs text-slate-300">University 7th Rank in BSc Electronics</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-[#f4f1ea]/10 border border-[#f4f1ea]/30 flex items-center justify-center text-[#f4f1ea] mt-0.5 flex-shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs text-slate-300">State Winner in K-DISC Innovation</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-[#f4f1ea]/10 border border-[#f4f1ea]/30 flex items-center justify-center text-[#f4f1ea] mt-0.5 flex-shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs text-slate-300">Open to global remote & relocation roles</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Quick Info Cards */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            
            <div className="bg-[#0f1a36]/60 backdrop-blur-md border border-[#f4f1ea]/15 rounded-2xl p-5 hover:border-[#f4f1ea]/40 transition-colors">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-[#f4f1ea]/10 border border-[#f4f1ea]/25 flex items-center justify-center text-[#f4f1ea]">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#f4f1ea]">Academic Excellence</h4>
                  <p className="text-xs text-slate-300">Dual University Ranks</p>
                </div>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Ranked 3rd in MSc Artificial Intelligence (Saintgits) and 7th in BSc Electronics (CAS).
              </p>
            </div>

            <div className="bg-[#0f1a36]/60 backdrop-blur-md border border-[#f4f1ea]/15 rounded-2xl p-5 hover:border-[#f4f1ea]/40 transition-colors">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-[#f4f1ea]/10 border border-[#f4f1ea]/25 flex items-center justify-center text-[#f4f1ea]">
                  <Cpu className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#f4f1ea]">Technical Expertise</h4>
                  <p className="text-xs text-slate-300">AI, NLP & Hardware</p>
                </div>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Proficient in Python, Machine Learning models, Transformers (BERT/RoBERTa), spaCy, Streamlit, and IoT sensor integration.
              </p>
            </div>

            <div className="bg-[#0f1a36]/60 backdrop-blur-md border border-[#f4f1ea]/15 rounded-2xl p-5 hover:border-[#f4f1ea]/40 transition-colors">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-[#f4f1ea]/10 border border-[#f4f1ea]/25 flex items-center justify-center text-[#f4f1ea]">
                  <Target className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#f4f1ea]">Career Objective</h4>
                  <p className="text-xs text-slate-300">Global AI Opportunities</p>
                </div>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Eager to contribute to enterprise technology and intelligent solution development worldwide. Available on 30 days notice.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
