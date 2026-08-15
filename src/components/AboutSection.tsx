import React, { useState } from 'react';
import { ArrowRight, Compass, Mountain, Shield, Award, Sparkles } from 'lucide-react';
import { RESORT_INFO } from '../data/resortData';
import aboutMainImage from '../assets/images/exterior-02.jpg';
import aboutSecondaryImage from '../assets/images/exterior-03.jpg';

interface AboutSectionProps {
  onOpenBooking: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenBooking }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <section id="about" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-12 relative overflow-hidden bg-[#F8F5EE]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Signature Arched Image Portal Composition */}
          <div className="lg:col-span-6 relative">
            {/* Primary Tall Arched Portal */}
            <div
              className="relative w-full max-w-md mx-auto aspect-[4/5] rounded-[48px] overflow-hidden shadow-2xl transition-transform duration-700 ease-out group"
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
            >
              <img
                src={aboutMainImage}
                alt="Baltistan Resort Skardu Architecture"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="text-[10px] uppercase tracking-widest text-amber-300 font-semibold block mb-1">
                  SKARDU RESORT ARCHITECTURE
                </span>
                <p className="font-serif-luxury text-2xl font-light">
                  A sanctuary beneath towering Karakoram heights
                </p>
              </div>
            </div>

            {/* Overlapping Floating Secondary Image Thumbnail */}
            <div className="hidden sm:block absolute -bottom-6 -right-4 lg:-right-8 w-44 sm:w-52 aspect-[3/4] rounded-[28px] overflow-hidden shadow-2xl border-4 border-[#F8F5EE] z-20 transition-transform duration-500 hover:scale-105">
              <img
                src={aboutSecondaryImage}
                alt="Baltistan Resort Winter Landscape"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 text-white">
                <span className="text-[9px] uppercase tracking-wider text-amber-200 font-semibold block">
                  Winter Season
                </span>
              </div>
            </div>
          </div>

          {/* Right: Editorial Storytelling Content */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1A3835]/10 text-[#1A3835] text-xs font-semibold uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Journeys Worth Remembering</span>
            </div>

            <h2 className="font-serif-luxury text-4xl sm:text-5xl lg:text-6xl font-light text-[#14262E] leading-tight">
              REFINED MOUNTAIN <br />
              <span className="italic font-normal text-[#2C4A47]">HOSPITALITY IN SKARDU.</span>
            </h2>

            <p className="text-sm sm:text-base text-[#4A5568] leading-relaxed font-light">
              Nestled against the dramatic peaks of Gilgit-Baltistan, Baltistan Resort blends authentic local warmth with restful residential suites. Whether returning from a safari across Katpana cold dunes, cruising the turquoise waters of Kachura Lake, or visiting the historic Shigar Fort, our resort provides a calm, rejuvenating haven.
            </p>

            {/* Core Values / Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-white shadow-sm border border-gray-100 flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-[#1A3835]/10 text-[#1A3835] shrink-0">
                  <Mountain className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-[#14262E] uppercase tracking-wider">
                    Unrivaled Scenery
                  </h4>
                  <p className="text-xs text-[#718096] mt-0.5">
                    Surrounded by expansive Karakoram ridgelines and starry night skies.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white shadow-sm border border-gray-100 flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-[#1A3835]/10 text-[#1A3835] shrink-0">
                  <Compass className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-[#14262E] uppercase tracking-wider">
                    Local Excursion Hub
                  </h4>
                  <p className="text-xs text-[#718096] mt-0.5">
                    Centrally positioned for seamless day trips to Deosai and Cold Deserts.
                  </p>
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <button
                onClick={onOpenBooking}
                className="gold-gradient-btn text-white py-3.5 px-7 rounded-full text-xs font-semibold uppercase tracking-widest shadow-md flex items-center gap-2 cursor-pointer"
              >
                <span>BOOK YOUR RETREAT</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#rooms"
                className="text-xs uppercase tracking-widest text-[#2C4A47] font-semibold hover:underline flex items-center gap-1.5"
              >
                <span>View Accommodations</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
