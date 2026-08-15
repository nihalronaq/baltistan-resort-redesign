import React from 'react';
import { REVIEWS_DATA } from '../data/resortData';
import { Star, Quote, Sparkles, MapPin } from 'lucide-react';

export const ReviewsSection: React.FC = () => {
  return (
    <section id="reviews" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-12 bg-[#FAF7F2] relative overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1A3835]/10 text-[#1A3835] text-xs font-semibold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Guest Impressions</span>
          </div>
          <h2 className="font-serif-luxury text-4xl sm:text-5xl lg:text-6xl font-light text-[#14262E]">
            TESTIMONIALS OF <span className="italic font-normal text-[#2C4A47]">SERENITY.</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#5A6872] font-light leading-relaxed">
            Read stories from travelers, families, and tour groups who chose Baltistan Resort for their Karakoram journey.
          </p>
        </div>

        {/* 3 Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS_DATA.map((rev) => (
            <div
              key={rev.id}
              className="p-8 rounded-[36px] bg-white shadow-lg border border-gray-100/80 flex flex-col justify-between space-y-6 relative"
            >
              <Quote className="w-8 h-8 text-[#2C4A47]/20 absolute top-6 right-6" />

              <div className="space-y-4">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                <p className="text-xs sm:text-sm text-[#4A5568] leading-relaxed font-light italic">
                  "{rev.comment}"
                </p>
              </div>

              <div className="pt-4 border-t border-gray-100">
                <h4 className="text-xs font-semibold text-[#14262E]">{rev.guestName}</h4>
                <div className="flex items-center justify-between text-[10px] text-gray-500 mt-1">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-2.5 h-2.5" />
                    {rev.location}
                  </span>
                  <span className="text-[#2C4A47] font-medium">{rev.roomTypeStayed}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
