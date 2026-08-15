import React, { useState } from 'react';
import { Room } from '../types';
import { X, Check, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';

interface RoomDetailModalProps {
  room: Room | null;
  onClose: () => void;
  onEnquire: (roomName: string) => void;
}

export const RoomDetailModal: React.FC<RoomDetailModalProps> = ({
  room,
  onClose,
  onEnquire,
}) => {
  if (!room) return null;

  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);
  const images = [room.image, room.secondaryImage].filter(Boolean) as string[];

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-white rounded-[36px] overflow-hidden shadow-2xl border border-gray-100 my-8">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Image Preview / Slider */}
        <div className="relative aspect-[16/9] w-full bg-gray-900">
          <img
            src={images[activeImageIndex] || room.image}
            alt={room.name}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

          {/* Thumbnail switcher if multiple images */}
          {images.length > 1 && (
            <div className="absolute bottom-4 left-4 flex gap-2 z-10">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`w-14 h-10 rounded-lg overflow-hidden border-2 transition-all ${
                    activeImageIndex === idx ? 'border-amber-300 scale-105' : 'border-white/50 opacity-70'
                  }`}
                >
                  <img src={img} alt="thumb" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}

          <div className="absolute bottom-4 right-4 text-white text-right">
            <span className="text-[10px] uppercase tracking-widest text-amber-300 font-semibold block">
              {room.category}
            </span>
          </div>
        </div>

        {/* Modal Content */}
        <div className="p-6 sm:p-8 space-y-6">
          <div className="space-y-1">
            <span className="text-[10px] uppercase tracking-widest text-[#8C6D23] font-semibold block">
              {room.status}
            </span>
            <h3 className="font-serif-luxury text-3xl font-light text-[#14262E]">
              {room.name}
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 font-light leading-relaxed">
              {room.description}
            </p>
          </div>

          {/* Detailed Features List */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#14262E]">
              Included Amenities & Specifications
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {room.features.map((feat, i) => (
                <div key={i} className="flex items-center gap-2 text-xs text-gray-700">
                  <div className="w-4 h-4 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                    <Check className="w-2.5 h-2.5" />
                  </div>
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Action Row */}
          <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-1.5 text-xs text-gray-500">
              <ShieldCheck className="w-4 h-4 text-[#2C4A47]" />
              <span>Direct reservation via front desk</span>
            </div>

            <button
              onClick={() => {
                onClose();
                onEnquire(room.name);
              }}
              className="w-full sm:w-auto gold-gradient-btn text-white py-3 px-8 rounded-full text-xs font-semibold uppercase tracking-widest shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Enquire For This Room</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
