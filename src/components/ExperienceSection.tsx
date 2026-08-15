import React, { useState } from 'react';
import { EXPERIENCES_DATA } from '../data/resortData';
import { MapPin, Compass, ArrowRight, Sparkles } from 'lucide-react';

interface ExperienceSectionProps {
  onEnquireExperience: (title: string) => void;
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({ onEnquireExperience }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'Mountain', 'Desert', 'Lakes', 'Heritage', 'Plateau'];

  const filtered = activeCategory === 'All'
    ? EXPERIENCES_DATA
    : EXPERIENCES_DATA.filter((exp) => exp.category === activeCategory);

  return (
    <section id="experiences" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-12 bg-[#FAF7F2] relative overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1A3835]/10 text-[#1A3835] text-xs font-semibold uppercase tracking-widest">
            <Compass className="w-3.5 h-3.5" />
            <span>Beyond The Stay</span>
          </div>
          <h2 className="font-serif-luxury text-4xl sm:text-5xl lg:text-6xl font-light text-[#14262E]">
            THE WONDERS OF <span className="italic font-normal text-[#2C4A47]">BALTISTAN.</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#5A6872] font-light leading-relaxed">
            From the high-altitude cold dunes of Katpana to the turquoise waters of Kachura Lake and the legendary Deosai Plains, immerse yourself in Pakistan’s crown mountain valley.
          </p>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium tracking-wider transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-[#14262E] text-white shadow-md'
                    : 'bg-white text-[#4A5568] hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Experience Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((exp) => (
            <div
              key={exp.id}
              className="group rounded-[32px] overflow-hidden bg-white shadow-md border border-gray-100 hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <img
                  src={exp.image}
                  alt={exp.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full glass-panel text-[10px] uppercase font-semibold text-[#14262E]">
                  {exp.category}
                </div>
                <div className="absolute bottom-3 left-4 right-4 text-white">
                  <div className="flex items-center gap-1 text-[10px] text-amber-300">
                    <MapPin className="w-3 h-3" />
                    <span>{exp.location}</span>
                  </div>
                  <h3 className="font-serif-luxury text-xl font-light text-white leading-tight mt-0.5">
                    {exp.title}
                  </h3>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <p className="text-xs text-[#5A6872] leading-relaxed font-light">
                  {exp.description}
                </p>

                <div className="pt-2 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-[10px] text-emerald-700 font-semibold uppercase tracking-wider">
                    {exp.highlight}
                  </span>
                  <button
                    onClick={() => onEnquireExperience(exp.title)}
                    className="text-xs font-semibold uppercase tracking-wider text-[#2C4A47] hover:text-[#14262E] flex items-center gap-1 cursor-pointer"
                  >
                    <span>Plan Tour</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
