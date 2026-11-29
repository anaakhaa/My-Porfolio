import React, { useState } from 'react';
import { Award, Building, ShieldCheck, Tag } from 'lucide-react';
import { CERTIFICATIONS, Certification } from '../data/portfolioData';

type FilterCategory = 'All' | Certification['category'];

export const Certifications: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('All');

  const categories: FilterCategory[] = [
    'All',
    'Google & GenAI',
    'Infosys Springboard',
    'Coursera & Technical',
    'Badges & Honors',
  ];

  const filteredCerts =
    selectedCategory === 'All'
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((cert) => cert.category === selectedCategory);

  const getCount = (cat: FilterCategory) =>
    cat === 'All'
      ? CERTIFICATIONS.length
      : CERTIFICATIONS.filter((c) => c.category === cat).length;

  return (
    <section
      id="certifications"
      className="py-20 relative bg-[#060b18] border-y border-[#f4f1ea]/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f4f1ea] text-[#070d1d] text-xs font-bold mb-3 shadow">
            <Award className="w-3.5 h-3.5" />
            <span>Professional Credentials</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#f4f1ea] tracking-tight">
            Licenses &{' '}
            <span className="underline decoration-[#f4f1ea]/40">
              Certifications
            </span>
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base">
            {CERTIFICATIONS.length} verified certifications across Generative AI,
            Machine Learning, Computer Vision, Cybersecurity, and Data Analytics.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-[#f4f1ea] text-[#070d1d] font-bold shadow-lg'
                    : 'bg-[#0f1a36] text-slate-300 hover:text-[#f4f1ea] hover:bg-[#16254a] border border-[#f4f1ea]/15'
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`ml-1.5 text-[11px] font-mono ${
                    isActive ? 'text-[#070d1d]/75' : 'text-slate-400'
                  }`}
                >
                  ({getCount(cat)})
                </span>
              </button>
            );
          })}
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredCerts.map((cert) => (
            <div
              key={cert.id}
              className="bg-[#0f1a36]/80 backdrop-blur-md border border-[#f4f1ea]/15 rounded-2xl p-5 flex flex-col justify-between hover:border-[#f4f1ea]/50 hover:-translate-y-1 transition-all duration-300 shadow-xl group"
            >
              <div>
                <div className="flex items-center justify-between mb-3.5">
                  <div className="w-9 h-9 rounded-xl bg-[#f4f1ea]/10 border border-[#f4f1ea]/25 flex items-center justify-center text-[#f4f1ea] group-hover:scale-110 transition-transform">
                    <Award className="w-4 h-4" />
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-[#16254a] text-slate-200 font-mono text-[11px] border border-[#f4f1ea]/15">
                    {cert.issuedDate}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-[#f4f1ea] mb-2.5 group-hover:text-white transition-colors leading-snug">
                  {cert.title}
                </h3>

                {cert.credentialId && (
                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-400 mb-2.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#f4f1ea]/70 flex-shrink-0" />
                    <span className="truncate" title={cert.credentialId}>
                      ID: {cert.credentialId}
                    </span>
                  </div>
                )}

                {cert.skills && cert.skills.length > 0 && (
                  <div className="flex flex-wrap gap-1 mb-3">
                    {cert.skills.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#16254a] border border-[#f4f1ea]/15 text-[10px] font-mono text-[#f4f1ea]/90"
                      >
                        <Tag className="w-2.5 h-2.5" />
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-3 mt-2 border-t border-[#f4f1ea]/15 flex items-center gap-2 text-xs text-slate-300">
                <Building className="w-3.5 h-3.5 text-[#f4f1ea] flex-shrink-0" />
                <span className="font-medium truncate" title={cert.issuer}>
                  {cert.issuer}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
