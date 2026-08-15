import React from 'react';
import { SERVICES_DATA } from '../data/resortData';
import { Clock, Wifi, Flame, Trees, Compass, Car, Sparkles, ShieldCheck } from 'lucide-react';

export const ServicesSection: React.FC = () => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Clock':
        return <Clock className="w-5 h-5" />;
      case 'Wifi':
        return <Wifi className="w-5 h-5" />;
      case 'Flame':
        return <Flame className="w-5 h-5" />;
      case 'Trees':
        return <Trees className="w-5 h-5" />;
      case 'Compass':
        return <Compass className="w-5 h-5" />;
      case 'Car':
        return <Car className="w-5 h-5" />;
      default:
        return <ShieldCheck className="w-5 h-5" />;
    }
  };

  return (
    <section id="services" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-12 bg-[#F8F5EE] relative overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1A3835]/10 text-[#1A3835] text-xs font-semibold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Resort Amenities</span>
          </div>
          <h2 className="font-serif-luxury text-4xl sm:text-5xl lg:text-6xl font-light text-[#14262E]">
            HOSPITALITY & <span className="italic font-normal text-[#2C4A47]">COMFORT ESSENTIALS.</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#5A6872] font-light leading-relaxed">
            Every detail is designed to keep you rested, warm, and well-connected during your mountain retreat in Skardu.
          </p>
        </div>

        {/* 6 Grid items */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES_DATA.map((srv) => (
            <div
              key={srv.id}
              className="p-6 rounded-[28px] bg-white shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex items-start gap-4"
            >
              <div className="p-3 rounded-2xl bg-[#1A3835]/10 text-[#1A3835] shrink-0">
                {getIcon(srv.iconName)}
              </div>
              <div className="space-y-1">
                <span className="text-[9px] uppercase tracking-widest text-[#8C6D23] font-semibold block">
                  {srv.category}
                </span>
                <h3 className="text-sm font-semibold text-[#14262E]">{srv.title}</h3>
                <p className="text-xs text-[#5A6872] leading-relaxed font-light">
                  {srv.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
