import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, BadgeCheck, Building, ShieldCheck } from 'lucide-react';
import { CERTIFICATIONS, Certification } from '../data/portfolioData';
import {
  sectionContainerVariants,
  fadeUpItemVariants,
  VIEWPORT_CONFIG,
  springTabTransition,
  STANDARD_EASE,
} from './motionPrimitives';
import { studioAudio } from '../utils/studioAudio';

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
      className="py-20 relative surface border-y border-[#E5E7EB] dark:border-[#222730] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          variants={sectionContainerVariants}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <motion.p
            variants={fadeUpItemVariants}
            className="text-xs font-mono font-semibold uppercase tracking-wider text-[#DC2626] dark:text-[#EF4444] mb-2"
          >
            07 · Credentials &amp; Badges
          </motion.p>
          <motion.h2
            variants={fadeUpItemVariants}
            className="text-3xl sm:text-4xl font-extrabold text-[#111317] dark:text-[#F8F9FA] tracking-tight text-balance"
          >
            Licenses, Badges &amp;{' '}
            <span className="font-editorial italic font-normal text-[#2563EB] dark:text-[#3B82F6] underline decoration-[#EAB308] dark:decoration-[#FACC15] underline-offset-4">
              Certifications
            </span>
          </motion.h2>
          <motion.p
            variants={fadeUpItemVariants}
            className="mt-3 text-[#525866] dark:text-[#A1A8B3] text-sm sm:text-base"
          >
            {CERTIFICATIONS.length} verified certifications and digital badges across Google Generative AI,
            Machine Learning, Computer Vision, Cybersecurity, and Data Analytics.
          </motion.p>
        </motion.div>

        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  studioAudio.playTick();
                  setSelectedCategory(cat);
                }}
                data-cursor-label={cat}
                className={`relative px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-white font-bold'
                    : 'bg-white dark:bg-[#0B0D10] text-[#525866] dark:text-[#A1A8B3] hover:text-[#111317] dark:hover:text-[#F8F9FA] border border-[#E5E7EB] dark:border-[#222730]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="certsActiveTab"
                    transition={springTabTransition}
                    className="absolute inset-0 rounded-xl bg-[#2563EB] dark:bg-[#3B82F6] shadow-sm"
                  />
                )}
                <span className="relative z-10">{cat}</span>
                <span
                  className={`relative z-10 ml-1.5 text-[11px] font-mono ${
                    isActive ? 'text-white/80' : 'text-[#6B7280] dark:text-[#9CA3AF]'
                  }`}
                >
                  ({getCount(cat)})
                </span>
              </button>
            );
          })}
        </div>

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
                  transition={{ duration: 0.25, delay: Math.min(idx * 0.02, 0.2), ease: STANDARD_EASE }}
                  whileHover={{ y: -4, transition: { duration: 0.2, ease: STANDARD_EASE } }}
                  className="bg-white dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730] rounded-2xl p-5 flex flex-col justify-between hover:border-[#2563EB] dark:hover:border-[#3B82F6] transition-colors shadow-sm hover:shadow-md group"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3.5">
                      <div className="w-9 h-9 rounded-xl surface border border-[#E5E7EB] dark:border-[#222730] flex items-center justify-center text-[#2563EB] dark:text-[#3B82F6] group-hover:scale-110 transition-transform flex-shrink-0">
                        {cert.isBadge ? (
                          <BadgeCheck className="w-4 h-4 text-[#16A34A] dark:text-[#22C55E]" />
                        ) : (
                          <Award className="w-4 h-4 text-[#CA8A04] dark:text-[#FACC15]" />
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-[11px] font-mono">
                        {cert.isBadge && (
                          <span className="font-bold uppercase tracking-wider text-[#16A34A] dark:text-[#22C55E]">
                            {isGoogleBadge ? 'Google Badge' : 'Badge'}
                          </span>
                        )}
                        {cert.isBadge && (
                          <span className="text-[#E5E7EB] dark:text-[#222730]" aria-hidden="true">·</span>
                        )}
                        <span className="text-[#6B7280] dark:text-[#9CA3AF] tabular-nums">
                          {cert.issuedDate}
                        </span>
                      </div>
                    </div>

                    <h3 className="text-sm font-bold text-[#111317] dark:text-[#F8F9FA] mb-2.5 group-hover:text-[#2563EB] dark:group-hover:text-[#3B82F6] transition-colors leading-snug">
                      {cert.title}
                    </h3>

                    {cert.credentialId && (
                      <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#6B7280] dark:text-[#9CA3AF] mb-2.5">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#16A34A] dark:text-[#22C55E] flex-shrink-0" />
                        <span className="truncate" title={cert.credentialId}>
                          ID: {cert.credentialId}
                        </span>
                      </div>
                    )}

                    {cert.skills && cert.skills.length > 0 && (
                      <div className="text-[11px] font-mono text-[#6B7280] dark:text-[#9CA3AF] mb-3 leading-relaxed">
                        {cert.skills.join(' · ')}
                      </div>
                    )}
                  </div>

                  <div className="pt-3 mt-2 border-t border-[#E5E7EB] dark:border-[#222730] flex items-center gap-2 text-xs text-[#525866] dark:text-[#A1A8B3]">
                    <Building className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#3B82F6] flex-shrink-0" />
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
