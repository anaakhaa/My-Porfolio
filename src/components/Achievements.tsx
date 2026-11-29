import React from 'react';
import { Trophy, Award, Star, Globe, Users, Languages } from 'lucide-react';
import { ACHIEVEMENTS, LANGUAGES } from '../data/portfolioData';

export const Achievements: React.FC = () => {
  const getIcon = (badge: string) => {
    switch (badge) {
      case 'Academic Honor': return Award;
      case 'Innovation Award': return Trophy;
      case 'Global Hackathon': return Globe;
      case 'Project Expo': return Star;
      case 'Leadership': return Users;
      default: return Trophy;
    }
  };

  return (
    <section
      id="achievements"
      className="py-20 relative bg-[#060b18] border-y border-[#f4f1ea]/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f4f1ea] text-[#070d1d] text-xs font-bold mb-3 shadow">
            <Trophy className="w-3.5 h-3.5" />
            <span>Honors & Recognitions</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#f4f1ea] tracking-tight">
            Achievements & <span className="underline decoration-[#f4f1ea]/40">Awards</span>
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base">
            University ranks, state innovation awards, global hackathons, and leadership roles.
          </p>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {ACHIEVEMENTS.map((item, idx) => {
            const Icon = getIcon(item.badge);
            return (
              <div
                key={idx}
                className="bg-[#0f1a36]/80 backdrop-blur-md border border-[#f4f1ea]/15 rounded-3xl p-6 sm:p-7 flex flex-col justify-between hover:border-[#f4f1ea]/50 hover:-translate-y-1 transition-all duration-300 shadow-xl group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-[#f4f1ea]/10 border border-[#f4f1ea]/25 flex items-center justify-center text-[#f4f1ea] group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="px-3 py-1 rounded-full bg-[#f4f1ea] text-[#070d1d] font-bold text-xs">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#f4f1ea] mb-2 group-hover:text-white transition-colors">
                    {item.title}
                  </h3>

                  {item.organization && (
                    <div className="text-xs font-mono text-[#f4f1ea] mb-3 font-semibold">
                      {item.organization}
                    </div>
                  )}

                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Languages Section */}
        <div className="max-w-2xl mx-auto bg-[#0f1a36]/80 backdrop-blur-md border border-[#f4f1ea]/15 rounded-3xl p-6 sm:p-8 shadow-xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-[#f4f1ea]/10 border border-[#f4f1ea]/25 flex items-center justify-center text-[#f4f1ea]">
              <Languages className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#f4f1ea]">Languages Spoken</h3>
              <p className="text-xs text-slate-300">Communication proficiency</p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {LANGUAGES.map((lang, lIdx) => (
              <div key={lIdx} className="bg-[#16254a] border border-[#f4f1ea]/15 rounded-2xl p-4 flex items-center justify-between">
                <span className="text-sm font-semibold text-[#f4f1ea]">{lang.name}</span>
                <span className="text-xs text-[#070d1d] font-mono bg-[#f4f1ea] px-2.5 py-1 rounded-lg font-bold">{lang.proficiency}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
