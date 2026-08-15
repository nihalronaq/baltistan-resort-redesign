import React from 'react';
import { EVENTS_DATA } from '../data/resortData';
import { Users, Calendar, Check, ArrowRight, Sparkles } from 'lucide-react';

interface EventsSectionProps {
  onEnquireEvent: (title?: string) => void;
}

export const EventsSection: React.FC<EventsSectionProps> = ({ onEnquireEvent }) => {
  return (
    <section id="events" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-12 bg-[#122228] text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/10">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 text-amber-300 text-xs font-semibold uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Mountain Gatherings</span>
            </div>
            <h2 className="font-serif-luxury text-4xl sm:text-5xl lg:text-6xl font-light text-white leading-tight">
              WEDDINGS, SUMMITS & <br />
              <span className="italic font-normal text-amber-200">CELEBRATIONS.</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-gray-300 max-w-md font-light">
            Host milestone occasions, corporate conferences, and destination weddings against the towering Karakoram backdrop in Skardu.
          </p>
        </div>

        {/* 3 Events Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {EVENTS_DATA.map((evt) => (
            <div
              key={evt.id}
              className="rounded-[36px] overflow-hidden bg-white/5 border border-white/10 hover:border-amber-300/40 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <img
                  src={evt.image}
                  alt={evt.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#122228] via-transparent to-transparent" />
                <div className="absolute top-3 right-3 px-3 py-1 rounded-full glass-panel-dark text-[10px] text-amber-300 font-semibold uppercase flex items-center gap-1">
                  <Users className="w-3 h-3" />
                  <span>{evt.capacity}</span>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-2">
                  <span className="text-[10px] uppercase tracking-widest text-amber-300 font-semibold block">
                    {evt.subtitle}
                  </span>
                  <h3 className="font-serif-luxury text-2xl font-light text-white">
                    {evt.title}
                  </h3>
                  <p className="text-xs text-gray-300 leading-relaxed font-light">
                    {evt.description}
                  </p>
                </div>

                <div className="space-y-2 pt-2 border-t border-white/10">
                  {evt.features.map((feat, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-gray-300">
                      <div className="w-4 h-4 rounded-full bg-amber-400/20 text-amber-300 flex items-center justify-center shrink-0">
                        <Check className="w-2.5 h-2.5" />
                      </div>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => onEnquireEvent(evt.title)}
                  className="w-full py-3 rounded-2xl bg-white/10 hover:bg-amber-300 hover:text-[#122228] text-white text-xs font-semibold uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Enquire For Event</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
