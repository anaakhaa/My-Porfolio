import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, BadgeCheck, Building, ShieldCheck, Tag } from 'lucide-react';
import { CERTIFICATIONS, Certification } from '../data/portfolioData';
import {
  sectionContainerVariants,
  fadeUpItemVariants,
  VIEWPORT_CONFIG,
  springTabTransition,
  EXECUTIVE_EASE,
} from './motionPrimitives';

type FilterCategory = 'All' | Certification['category'];

export const Certifications: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('All');

  const categories: FilterCategory[] = [
    'All',
    'Google Badges',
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
      className="py-20 relative bg-[#f5faf6] border-y border-[#cfe3d5]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          variants={sectionContainerVariants}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <motion.div
            variants={fadeUpItemVariants}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#d9efe0] border border-[#a8d5ba] text-[#132a1c] text-xs font-bold mb-3 shadow-sm"
          >
            <Award className="w-3.5 h-3.5 text-[#245c3d]" />
            <span>Professional Credentials & Badges</span>
          </motion.div>
          <motion.h2
            variants={fadeUpItemVariants}
            className="text-3xl sm:text-4xl font-extrabold text-[#132a1c] tracking-tight"
          >
            Licenses, Badges &{' '}
            <span className="text-[#245c3d] underline decoration-[#a8d5ba]">
              Certifications
            </span>
          </motion.h2>
          <motion.p
            variants={fadeUpItemVariants}
            className="mt-3 text-[#3a5a46] text-sm sm:text-base"
          >
            {CERTIFICATIONS.length} verified certifications and digital badges across Google Generative AI,
            Machine Learning, Computer Vision, Cybersecurity, and Data Analytics.
          </motion.p>
        </motion.div>

        {/* Category Filter Tabs with sliding pill */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`relative px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-white font-bold'
                    : 'bg-[#f5faf6] text-[#3a5a46] hover:text-[#132a1c] hover:bg-[#eef7f0] border border-[#cfe3d5]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="certsActiveTab"
                    transition={springTabTransition}
                    className="absolute inset-0 rounded-xl bg-[#245c3d] shadow-sm"
                  />
                )}
                <span className="relative z-10">{cat}</span>
                <span
                  className={`relative z-10 ml-1.5 text-[11px] font-mono ${
                    isActive ? 'text-[#d9efe0]' : 'text-[#587a64]'
                  }`}
                >
                  ({getCount(cat)})
                </span>
              </button>
            );
          })}
        </div>

        {/* Certifications Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filteredCerts.map((cert, idx) => {
              const isGoogleBadge = cert.issuer === 'Google' || cert.category === 'Google Badges';
              return (
                <motion.div
                  layout
                  key={cert.id}
                  initial={{ opacity: 0, y: 16, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25, delay: Math.min(idx * 0.02, 0.2), ease: EXECUTIVE_EASE }}
                  whileHover={{ y: -4, transition: { duration: 0.2, ease: EXECUTIVE_EASE } }}
                  className="bg-white border border-[#cfe3d5] rounded-2xl p-5 flex flex-col justify-between hover:border-[#7ab893] transition-colors shadow-sm hover:shadow-md group"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3.5">
                      <div className="w-9 h-9 rounded-xl bg-[#d9efe0] border border-[#a8d5ba] flex items-center justify-center text-[#245c3d] group-hover:scale-110 transition-transform flex-shrink-0">
                        {cert.isBadge ? (
                          <BadgeCheck className="w-4 h-4" />
                        ) : (
                          <Award className="w-4 h-4" />
                        )}
                      </div>
                      <div className="flex items-center gap-1.5">
                        {cert.isBadge && (
                          <span className="px-2 py-0.5 rounded-md bg-[#d9efe0] border border-[#a8d5ba] text-[#245c3d] font-bold text-[10px] uppercase tracking-wider">
                            {isGoogleBadge ? 'Google Badge' : 'Badge'}
                          </span>
                        )}
                        <span className="px-2.5 py-1 rounded-lg bg-white text-[#3a5a46] font-mono text-[11px] border border-[#cfe3d5]">
                          {cert.issuedDate}
                        </span>
                      </div>
                    </div>

                    <h3 className="text-sm font-bold text-[#132a1c] mb-2.5 group-hover:text-[#245c3d] transition-colors leading-snug">
                      {cert.title}
                    </h3>

                    {cert.credentialId && (
                      <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#587a64] mb-2.5">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#245c3d] flex-shrink-0" />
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
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white border border-[#cfe3d5] text-[10px] font-mono text-[#245c3d]"
                          >
                            <Tag className="w-2.5 h-2.5" />
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="pt-3 mt-2 border-t border-[#cfe3d5] flex items-center gap-2 text-xs text-[#3a5a46]">
                    <Building className="w-3.5 h-3.5 text-[#245c3d] flex-shrink-0" />
                    <span className="font-medium truncate" title={cert.issuer}>
                      {cert.issuer}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
