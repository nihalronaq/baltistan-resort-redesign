import React, { useState } from 'react';
import { Room } from '../types';
import { Sparkles, Check, ArrowRight } from 'lucide-react';

interface RoomCardProps {
  room: Room;
  onExplore: (room: Room) => void;
  onEnquire: (roomName: string) => void;
}

export const RoomCard: React.FC<RoomCardProps> = ({ room, onExplore, onEnquire }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="group relative rounded-[36px] overflow-hidden bg-white shadow-xl border border-gray-100/80 flex flex-col transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Tall Portrait Image Container */}
      <div className="relative aspect-[3/4] w-full overflow-hidden">
        <img
          src={room.image}
          alt={room.name}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        {/* Layered cinematic gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#101D24] via-black/20 to-transparent" />

        {/* Top Category Badge */}
        <div className="absolute top-4 left-4 z-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-panel text-[10px] font-semibold uppercase tracking-widest text-[#14262E] shadow-sm">
            <Sparkles className="w-3 h-3 text-[#2C4A47]" />
            <span>{room.category}</span>
          </span>
        </div>

        {/* Floating Bottom Card Text */}
        <div className="absolute bottom-5 left-5 right-5 text-white z-10">
          <span className="text-[10px] uppercase tracking-widest text-amber-300 font-semibold block mb-1">
            {room.status}
          </span>
          <h3 className="font-serif-luxury text-3xl font-light tracking-wide text-white leading-tight">
            {room.name.toUpperCase()}
          </h3>
          <p className="text-xs text-gray-200 line-clamp-2 mt-1 font-light">
            {room.tagline}
          </p>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-4 bg-white">
        <div className="space-y-2">
          <h4 className="text-[11px] uppercase tracking-wider font-semibold text-[#14262E]">
            Key Amenities
          </h4>
          <ul className="space-y-1.5">
            {room.features.slice(0, 3).map((feat, i) => (
              <li key={i} className="flex items-center gap-2 text-xs text-[#5A6872]">
                <div className="w-4 h-4 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <Check className="w-2.5 h-2.5" />
                </div>
                <span className="truncate">{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Buttons */}
        <div className="pt-2 flex items-center gap-2">
          <button
            onClick={() => onExplore(room)}
            className="flex-1 py-2.5 px-3 rounded-xl border border-gray-200 text-xs font-semibold uppercase tracking-wider text-[#14262E] hover:bg-gray-50 transition-colors text-center cursor-pointer"
          >
            Explore
          </button>
          <button
            onClick={() => onEnquire(room.name)}
            className="flex-1 gold-gradient-btn text-white py-2.5 px-3 rounded-xl text-xs font-semibold uppercase tracking-wider shadow-sm flex items-center justify-center gap-1 cursor-pointer"
          >
            <span>Enquire</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );
};
