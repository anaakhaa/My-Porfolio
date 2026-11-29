import React from 'react';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolioData';

export const Experience: React.FC = () => {
  return (
    <section
      id="experience"
      className="py-20 relative bg-[#070d1d]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f4f1ea] text-[#070d1d] text-xs font-bold mb-3 shadow">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Professional Contribution</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#f4f1ea] tracking-tight">
            Work <span className="underline decoration-[#f4f1ea]/40">Experience</span>
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base">
            Conducting specialized academic workshops and training sessions on IoT and Machine Learning.
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="max-w-4xl mx-auto">
          {EXPERIENCE.map((exp, index) => (
            <div
              key={index}
              className="bg-[#0f1a36]/80 backdrop-blur-md border border-[#f4f1ea]/15 rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-[#f4f1ea]" />

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-3 py-1 rounded-full bg-[#f4f1ea] text-[#070d1d] font-bold text-xs">
                      Resource Person
                    </span>
                    <span className="text-xs text-slate-300 font-mono flex items-center gap-1 bg-[#16254a] px-2.5 py-1 rounded-lg border border-[#f4f1ea]/15">
                      <Calendar className="w-3.5 h-3.5 text-[#f4f1ea]" />
                      <span>{exp.period}</span>
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#f4f1ea]">
                    {exp.institution}
                  </h3>
                  <div className="flex items-center gap-1.5 text-slate-300 text-xs mt-1">
                    <MapPin className="w-3.5 h-3.5 text-[#f4f1ea]" />
                    <span>{exp.location}</span>
                  </div>
                </div>
              </div>

              {/* Responsibilities / Workshops */}
              <div className="space-y-4">
                <h4 className="text-xs font-mono uppercase text-slate-300 tracking-wider">Conducted Sessions & Workshops</h4>
                <div className="space-y-3">
                  {exp.responsibilities.map((resp, rIdx) => (
                    <div key={rIdx} className="flex items-start gap-3 bg-[#16254a] border border-[#f4f1ea]/15 rounded-2xl p-4">
                      <div className="w-6 h-6 rounded-xl bg-[#f4f1ea]/10 border border-[#f4f1ea]/30 flex items-center justify-center text-[#f4f1ea] flex-shrink-0 mt-0.5">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      <p className="text-slate-200 text-sm leading-relaxed">
                        {resp}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
