import React from 'react';
import { GraduationCap, Award, Calendar, Building, Sparkles } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';

export const Education: React.FC = () => {
  return (
    <section
      id="education"
      className="py-20 relative bg-[#070d1d]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f4f1ea] text-[#070d1d] text-xs font-bold mb-3 shadow">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Academic Background</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#f4f1ea] tracking-tight">
            Education & <span className="underline decoration-[#f4f1ea]/40">Credentials</span>
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base">
            Recognized university ranks highlighting academic rigor and dedication to excellence.
          </p>
        </div>

        {/* Education Timeline Cards */}
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {EDUCATION.map((item, index) => (
            <div 
              key={index}
              className="bg-[#0f1a36]/80 backdrop-blur-md border border-[#f4f1ea]/15 rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col justify-between relative group hover:border-[#f4f1ea]/50 transition-all duration-300 hover:-translate-y-1"
            >
              <div>
                {/* Top Badge */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f4f1ea] text-[#070d1d] font-bold text-xs">
                    <Award className="w-3.5 h-3.5 text-[#070d1d]" />
                    <span>{item.rank}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-mono text-slate-300 bg-[#16254a] px-2.5 py-1 rounded-lg border border-[#f4f1ea]/15">
                    <Calendar className="w-3.5 h-3.5 text-[#f4f1ea]" />
                    <span>{item.period}</span>
                  </div>
                </div>

                {/* Degree Title */}
                <h3 className="text-lg sm:text-xl font-bold text-[#f4f1ea] mb-2 group-hover:text-white transition-colors">
                  {item.degree}
                </h3>

                {/* Institution */}
                <div className="flex items-center gap-2 text-slate-300 text-xs sm:text-sm font-medium mb-4">
                  <Building className="w-4 h-4 text-[#f4f1ea] flex-shrink-0" />
                  <span>{item.institution}</span>
                </div>

                {/* Description */}
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Bottom Accent Line */}
              <div className="mt-6 pt-4 border-t border-[#f4f1ea]/15 flex items-center justify-between text-xs text-slate-300">
                <span className="font-mono">Verified Degree</span>
                <span className="text-[#f4f1ea] flex items-center gap-1 font-medium">
                  <Sparkles className="w-3 h-3" />
                  <span>Excellence Award</span>
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
