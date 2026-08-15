import React from 'react';
import { RESORT_INFO } from '../data/resortData';
import { Sparkles, Phone, Mail, MapPin, Heart, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0A1418] text-white pt-16 pb-12 px-4 sm:px-6 lg:px-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Col 1: Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-[#1A3835] text-amber-300 flex items-center justify-center border border-amber-300/30">
                <Sparkles className="w-4 h-4" />
              </div>
              <span className="font-serif-luxury text-2xl tracking-widest uppercase font-light">
                BALTISTAN RESORT
              </span>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed font-light">
              Elevated alpine retreat in Skardu, Gilgit-Baltistan. Offering serene residential suites, mountain gardens, and authentic northern hospitality.
            </p>
          </div>

          {/* Col 2: Navigation */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-amber-300">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-xs text-gray-400">
              <li><a href="#about" className="hover:text-white transition-colors">About the Resort</a></li>
              <li><a href="#rooms" className="hover:text-white transition-colors">Suites & Rooms</a></li>
              <li><a href="#experiences" className="hover:text-white transition-colors">Skardu Experiences</a></li>
              <li><a href="#dining" className="hover:text-white transition-colors">Dining & Terrace</a></li>
              <li><a href="#events" className="hover:text-white transition-colors">Weddings & Summits</a></li>
              <li><a href="#gallery" className="hover:text-white transition-colors">Photo Gallery</a></li>
            </ul>
          </div>

          {/* Col 3: Direct Contact */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-amber-300">
              Reservation Desk
            </h4>
            <div className="space-y-2 text-xs text-gray-400">
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-amber-300" />
                <span>{RESORT_INFO.phone}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-amber-300" />
                <span>{RESORT_INFO.additionalPhone}</span>
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-amber-300" />
                <span>{RESORT_INFO.address}</span>
              </p>
            </div>
          </div>

          {/* Col 4: Timings & Notes */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-amber-300">
              Guest Notice
            </h4>
            <p className="text-xs text-gray-400 leading-relaxed font-light">
              {RESORT_INFO.checkInNotice} <br />
              {RESORT_INFO.checkOutNotice}
            </p>
            <p className="text-[11px] text-gray-500 italic mt-2">
              Advance reservations recommended for peak summer & autumn foliage seasons in Skardu.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Baltistan Resort Skardu. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <button
              onClick={scrollToTop}
              className="p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors flex items-center gap-1.5 text-[11px] cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
