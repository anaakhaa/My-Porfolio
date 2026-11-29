import React, { useState } from 'react';
import { Cpu, Code, Database, Brain, Sparkles, Wrench } from 'lucide-react';
import { SKILLS_CATEGORIES } from '../data/portfolioData';

export const Skills: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'programming' | 'aiMl' | 'dataAnalytics' | 'professional' | 'additionalTech'>('all');

  const categories = [
    { id: 'all', label: 'All Skills', icon: Sparkles },
    { id: 'programming', label: 'Programming', icon: Code },
    { id: 'aiMl', label: 'AI & Machine Learning', icon: Brain },
    { id: 'dataAnalytics', label: 'Data & Analytics', icon: Database },
    { id: 'professional', label: 'Professional Skills', icon: Cpu },
    { id: 'additionalTech', label: 'Frameworks & Tools', icon: Wrench },
  ];

  const getFilteredSkills = () => {
    if (activeTab === 'all') {
      return [
        { category: 'Programming Languages', items: SKILLS_CATEGORIES.programming },
        { category: 'AI & Machine Learning', items: SKILLS_CATEGORIES.aiMl },
        { category: 'Data & Analytics', items: SKILLS_CATEGORIES.dataAnalytics },
        { category: 'Professional Competencies', items: SKILLS_CATEGORIES.professional },
        { category: 'Frameworks, Tools & Hardware', items: SKILLS_CATEGORIES.additionalTech },
      ];
    }
    
    const mapping: Record<string, { title: string; items: string[] }> = {
      programming: { title: 'Programming Languages', items: SKILLS_CATEGORIES.programming },
      aiMl: { title: 'AI & Machine Learning', items: SKILLS_CATEGORIES.aiMl },
      dataAnalytics: { title: 'Data & Analytics', items: SKILLS_CATEGORIES.dataAnalytics },
      professional: { title: 'Professional Competencies', items: SKILLS_CATEGORIES.professional },
      additionalTech: { title: 'Frameworks, Tools & Hardware', items: SKILLS_CATEGORIES.additionalTech },
    };

    return [mapping[activeTab]];
  };

  return (
    <section
      id="skills"
      className="py-20 relative bg-[#060b18] border-y border-[#f4f1ea]/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f4f1ea] text-[#070d1d] text-xs font-bold mb-3 shadow">
            <Cpu className="w-3.5 h-3.5" />
            <span>Technical Expertise</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#f4f1ea] tracking-tight">
            Skills & <span className="underline decoration-[#f4f1ea]/40">Competencies</span>
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base">
            Comprehensive proficiency across programming, AI/ML libraries, data analysis, and hardware-software systems.
          </p>
        </div>

        {/* Category Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id as any)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-[#f4f1ea] text-[#070d1d] font-bold shadow-lg'
                    : 'bg-[#0f1a36] text-slate-300 hover:text-[#f4f1ea] hover:bg-[#16254a] border border-[#f4f1ea]/15'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <div className="max-w-5xl mx-auto space-y-8">
          {getFilteredSkills().map((group, idx) => (
            <div key={idx} className="bg-[#0f1a36]/80 backdrop-blur-md border border-[#f4f1ea]/15 rounded-3xl p-6 sm:p-8 shadow-xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-3 h-8 rounded-full bg-[#f4f1ea]" />
                <h3 className="text-lg sm:text-xl font-bold text-[#f4f1ea]">{'category' in group ? group.category : group.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {group.items.map((skill, sIdx) => (
                  <div
                    key={sIdx}
                    className="px-4 py-2 rounded-xl bg-[#16254a] border border-[#f4f1ea]/15 text-slate-200 text-xs sm:text-sm font-medium hover:border-[#f4f1ea]/50 hover:bg-[#1c2e5c] transition-all flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#f4f1ea] group-hover:scale-150 transition-transform" />
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
