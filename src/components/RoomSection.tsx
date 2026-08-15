import React from 'react';
import { RoomCard } from './RoomCard';
import { ROOMS_DATA } from '../data/resortData';
import { Room } from '../types';
import { Sparkles, MessageSquare, ArrowRight, ShieldCheck } from 'lucide-react';

interface RoomSectionProps {
  onExploreRoom: (room: Room) => void;
  onEnquireRoom: (roomName: string) => void;
}

export const RoomSection: React.FC<RoomSectionProps> = ({ onExploreRoom, onEnquireRoom }) => {
  return (
    <section id="rooms" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-12 bg-[#F3EFE6] relative overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-12 sm:space-y-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-gray-300/60">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1A3835]/10 text-[#1A3835] text-xs font-semibold uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Resort Accommodations</span>
            </div>
            <h2 className="font-serif-luxury text-4xl sm:text-5xl lg:text-6xl font-light text-[#14262E] leading-tight">
              SPACES OF <span className="italic font-normal text-[#2C4A47]">REST & TRANQUILITY.</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#4A5568] max-w-md font-light">
            Each tier at Baltistan Resort combines mountain warmth, authentic touches, and essential amenities for high-altitude comfort.
          </p>
        </div>

        {/* 3 Tall Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ROOMS_DATA.map((room) => (
            <RoomCard
              key={room.id}
              room={room}
              onExplore={onExploreRoom}
              onEnquire={onEnquireRoom}
            />
          ))}
        </div>

        {/* Workflow Banner at bottom of Rooms */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#14262E] text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white/10 text-amber-300 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif-luxury text-xl sm:text-2xl font-light text-white">
                Personalized Reservation Concierge
              </h4>
              <p className="text-xs text-gray-300 mt-0.5 font-light">
                Direct booking coordination ensures availability, customized itineraries, and optimal seasonal room choices.
              </p>
            </div>
          </div>

          <button
            onClick={() => onEnquireRoom('General Accommodation')}
            className="gold-gradient-btn text-white py-3 px-6 rounded-full text-xs font-semibold uppercase tracking-widest shrink-0 shadow-md flex items-center gap-2 cursor-pointer"
          >
            <span>START RESERVATION ENQUIRY</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
};
