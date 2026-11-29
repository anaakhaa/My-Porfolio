import React from 'react';

export const MarqueeBanner: React.FC = () => {
  const items = [
    "Artificial Intelligence",
    "Machine Learning",
    "Python & R",
    "Natural Language Processing",
    "Computer Vision",
    "Data Science",
    "Open to Global Relocation",
    "IoT & Sensor Systems",
    "University 3rd Ranker (MSc AI)",
    "K-DISC State Winner",
  ];

  return (
    <div className="py-4 bg-[#0a1432] text-[#f4f1ea] border-y border-[#f4f1ea]/15 overflow-hidden whitespace-nowrap font-mono font-bold text-xs sm:text-sm tracking-wider uppercase select-none">
      <div className="animate-marquee flex items-center gap-8">
        {[...items, ...items, ...items].map((item, idx) => (
          <div key={idx} className="flex items-center gap-8">
            <span>{item}</span>
            <span className="text-[#f4f1ea]/40">✦</span>
          </div>
        ))}
      </div>
    </div>
  );
};
