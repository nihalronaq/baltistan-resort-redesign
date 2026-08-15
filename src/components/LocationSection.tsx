import React from 'react';
import { RESORT_INFO } from '../data/resortData';
import { MapPin, Navigation, Compass, Plane, Mountain } from 'lucide-react';

export const LocationSection: React.FC = () => {
  return (
    <section id="location" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-12 bg-[#F3EFE6] relative overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1A3835]/10 text-[#1A3835] text-xs font-semibold uppercase tracking-widest">
              <Compass className="w-3.5 h-3.5" />
              <span>Gateway to K2</span>
            </div>

            <h2 className="font-serif-luxury text-4xl sm:text-5xl font-light text-[#14262E] leading-tight">
              PERFECTLY PLACED IN <br />
              <span className="italic font-normal text-[#2C4A47]">SKARDU VALLEY.</span>
            </h2>

            <p className="text-xs sm:text-sm text-[#4A5568] leading-relaxed font-light">
              Situated in Skardu, Baltistan Resort is easily accessible from Skardu International Airport and serves as the ultimate basecamp for expeditions to Katpana Desert, Shangrila Lake, and Deosai National Park.
            </p>

            <div className="space-y-3 pt-2">
              <div className="p-4 rounded-2xl bg-white shadow-sm border border-gray-100 flex items-center gap-3">
                <Plane className="w-5 h-5 text-[#2C4A47] shrink-0" />
                <div>
                  <span className="text-xs font-semibold text-[#14262E] block">Skardu Airport</span>
                  <span className="text-[11px] text-gray-500">Approx. 20-30 minutes scenic mountain drive</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white shadow-sm border border-gray-100 flex items-center gap-3">
                <Mountain className="w-5 h-5 text-[#2C4A47] shrink-0" />
                <div>
                  <span className="text-xs font-semibold text-[#14262E] block">Katpana Cold Desert</span>
                  <span className="text-[11px] text-gray-500">15 minutes drive to sand dunes</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white shadow-sm border border-gray-100 flex items-center gap-3">
                <Navigation className="w-5 h-5 text-[#2C4A47] shrink-0" />
                <div>
                  <span className="text-xs font-semibold text-[#14262E] block">Shangrila & Kachura Lakes</span>
                  <span className="text-[11px] text-gray-500">35 minutes scenic drive along Indus River</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Map Card */}
          <div className="lg:col-span-7">
            <div className="rounded-[36px] overflow-hidden shadow-2xl border-4 border-white bg-white h-[420px] relative">
              <iframe
                title="Baltistan Resort Skardu Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d105284.9961633596!2d75.54131593922851!3d35.31165181792618!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38e4639a04a3bb27%3A0xb35e1694f4a30704!2sSkardu%2C%20Gilgit-Baltistan!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
                className="w-full h-full border-0"
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="absolute top-4 left-4 glass-panel px-4 py-2 rounded-2xl shadow-lg flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#2C4A47]" />
                <span className="text-xs font-semibold text-[#14262E]">Baltistan Resort, Skardu</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
