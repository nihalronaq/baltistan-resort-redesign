import React, { useState, useEffect } from 'react';
import { BookingCard } from './BookingCard';
import { RESORT_INFO } from '../data/resortData';
import { MapPin, Sparkles, Mountain, Compass, ShieldCheck } from 'lucide-react';
import heroBgImage from '../assets/images/exterior-01.jpg';

interface HeroProps {
  onOpenBooking: (data?: any) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking }) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 2;
      const y = (e.clientY / innerHeight - 0.5) * 2;
      setMousePos({ x, y });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section id="hero" className="relative min-h-[95vh] lg:min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-12 flex items-center justify-center overflow-hidden">
      {/* Outer Curved Container with 3D Depth */}
      <div className="relative w-full max-w-7xl mx-auto rounded-[40px] sm:rounded-[48px] overflow-hidden shadow-2xl min-h-[85vh] flex items-center">
        {/* Background Photograph with subtle parallax */}
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out scale-105"
          style={{
            backgroundImage: `url(${heroBgImage})`,
            transform: `translate3d(${mousePos.x * 12}px, ${mousePos.y * 12}px, 0) scale(1.05)`,
          }}
        >
          {/* Multi-layered cinematic gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0C1B20]/90 via-[#0C1B20]/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0C1B20]/95 via-transparent to-[#0C1B20]/40" />
        </div>

        {/* Content Container */}
        <div className="relative z-10 w-full p-6 sm:p-10 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Hero Editorial Text */}
          <div className="lg:col-span-7 space-y-6 text-white">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold uppercase tracking-widest text-amber-300">
              <Sparkles className="w-3.5 h-3.5" />
              <span>SKARDU, GILGIT-BALTISTAN</span>
            </div>

            <div className="space-y-2">
              <span className="text-xs sm:text-sm uppercase tracking-[0.3em] text-gray-300 block font-medium">
                THE ART OF MOUNTAIN ESCAPE
              </span>
              <h1 className="font-serif-luxury text-4xl sm:text-6xl lg:text-7xl font-light leading-[1.08] tracking-tight text-white">
                WHERE KARAKORAM <br />
                <span className="italic font-normal text-amber-200">MAJESTY MEETS</span> <br />
                ALPINE SERENITY.
              </h1>
            </div>

            <p className="text-sm sm:text-base text-gray-200 font-light max-w-xl leading-relaxed">
              Experience authentic mountain hospitality at Baltistan Resort. Comfortable residential suites, panoramic mountain horizons, pristine gardens, and tailored excursions in the heart of Skardu.
            </p>

            {/* Quick Badges */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs text-gray-200">
                <Mountain className="w-3.5 h-3.5 text-amber-300" />
                <span>Panoramic Peaks</span>
              </div>
              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs text-gray-200">
                <Compass className="w-3.5 h-3.5 text-amber-300" />
                <span>Cold Desert & Lakes Excursions</span>
              </div>
              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs text-gray-200">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-300" />
                <span>Verified Direct Booking</span>
              </div>
            </div>
          </div>

          {/* Right Floating Booking Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <BookingCard onOpenBooking={onOpenBooking} />
          </div>
        </div>
      </div>
    </section>
  );
};
