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
    <div className="py-4 bg-[#d9efe0] text-[#132a1c] border-y border-[#a8d5ba] overflow-hidden whitespace-nowrap font-mono font-bold text-xs sm:text-sm tracking-wider uppercase select-none">
      <div className="animate-marquee flex items-center gap-8">
        {[...items, ...items, ...items].map((item, idx) => (
          <div key={idx} className="flex items-center gap-8">
            <span>{item}</span>
            <span className="text-[#245c3d]/60">✦</span>
          </div>
        ))}
      </div>
    </div>
  );
};
