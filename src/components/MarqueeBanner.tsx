import React from 'react';

const NODE_COLORS = [
  'text-[#2563EB] dark:text-[#3B82F6]',
  'text-[#CA8A04] dark:text-[#FACC15]',
  'text-[#16A34A] dark:text-[#22C55E]',
  'text-[#DC2626] dark:text-[#EF4444]',
];

export const MarqueeBanner: React.FC = () => {
  const items = [
    'Artificial Intelligence',
    'Machine Learning',
    'Python & R',
    'Natural Language Processing',
    'Computer Vision',
    'Data Science',
    'Open to Global Relocation',
    'IoT & Sensor Systems',
    'University 3rd Ranker (MSc AI)',
    'K-DISC State Winner',
  ];

  return (
    <div className="py-3.5 surface text-[#111317] dark:text-[#F8F9FA] border-y border-[#E5E7EB] dark:border-[#222730] overflow-hidden whitespace-nowrap font-mono font-semibold text-xs sm:text-sm tracking-wider uppercase select-none transition-colors duration-300">
      <div className="animate-marquee flex items-center gap-8">
        {[...items, ...items, ...items].map((item, idx) => (
          <div key={idx} className="flex items-center gap-8">
            <span>{item}</span>
            <span className={NODE_COLORS[idx % NODE_COLORS.length]}>•</span>
          </div>
        ))}
      </div>
    </div>
  );
};
