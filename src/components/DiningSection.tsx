import React from 'react';
import { DINING_DATA } from '../data/resortData';
import { Utensils, Clock, Check, ArrowRight, Sparkles } from 'lucide-react';

interface DiningSectionProps {
  onEnquireDining: (title?: string) => void;
}

export const DiningSection: React.FC<DiningSectionProps> = ({ onEnquireDining }) => {
  return (
    <section id="dining" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-12 bg-[#F3EFE6] relative overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-gray-300/60">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1A3835]/10 text-[#1A3835] text-xs font-semibold uppercase tracking-widest">
              <Utensils className="w-3.5 h-3.5" />
              <span>Taste The Journey</span>
            </div>
            <h2 className="font-serif-luxury text-4xl sm:text-5xl lg:text-6xl font-light text-[#14262E]">
              CULINARY & <span className="italic font-normal text-[#2C4A47]">DINING SERVICES.</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#4A5568] max-w-md font-light">
            Savor nourishing mountain breakfasts, panoramic garden afternoon high tea, and custom evening banquets prepared with fresh local flavors.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {DINING_DATA.map((dine) => (
            <div
              key={dine.id}
              className="rounded-[32px] overflow-hidden bg-white shadow-lg border border-gray-100/80 flex flex-col sm:flex-row transition-all duration-300 hover:shadow-xl group"
            >
              {/* Image */}
              <div className="relative sm:w-2/5 aspect-[4/3] sm:aspect-auto overflow-hidden">
                <img
                  src={dine.image}
                  alt={dine.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-r from-black/50 to-transparent" />
                <div className="absolute bottom-3 left-3 text-white">
                  <div className="inline-flex items-center gap-1 text-[10px] text-amber-300">
                    <Clock className="w-3 h-3" />
                    <span>{dine.hours}</span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 sm:w-3/5 flex flex-col justify-between space-y-4">
                <div className="space-y-1.5">
                  <span className="text-[10px] uppercase tracking-widest text-[#8C6D23] font-semibold block">
                    {dine.category}
                  </span>
                  <h3 className="font-serif-luxury text-2xl font-light text-[#14262E]">
                    {dine.title}
                  </h3>
                  <p className="text-xs text-[#5A6872] leading-relaxed font-light">
                    {dine.description}
                  </p>
                </div>

                <div className="space-y-1.5">
                  {dine.features.map((f, i) => (
                    <div key={i} className="flex items-center gap-2 text-[11px] text-[#5A6872]">
                      <div className="w-3.5 h-3.5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                        <Check className="w-2 h-2" />
                      </div>
                      <span>{f}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => onEnquireDining(dine.title)}
                  className="text-xs font-semibold uppercase tracking-wider text-[#2C4A47] hover:text-[#14262E] flex items-center gap-1 pt-1 cursor-pointer"
                >
                  <span>Enquire / Book Table</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
