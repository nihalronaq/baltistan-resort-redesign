import React, { useState } from 'react';
import { Calendar, Users, Home, ArrowRight, ShieldCheck } from 'lucide-react';
import { ROOMS_DATA } from '../data/resortData';

interface BookingCardProps {
  onOpenBooking: (data?: any) => void;
}

export const BookingCard: React.FC<BookingCardProps> = ({ onOpenBooking }) => {
  const [checkInDate, setCheckInDate] = useState('');
  const [checkOutDate, setCheckOutDate] = useState('');
  const [guestsCount, setGuestsCount] = useState('2 Guests');
  const [roomType, setRoomType] = useState('Deluxe Room');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onOpenBooking({
      checkInDate,
      checkOutDate,
      guestsCount,
      roomType,
    });
  };

  return (
    <div className="w-full max-w-md glass-panel rounded-[32px] p-6 sm:p-7 shadow-2xl border border-white/60 relative overflow-hidden backdrop-blur-xl bg-white/80">
      <div className="flex items-center justify-between pb-4 border-b border-gray-200/60 mb-5">
        <div>
          <span className="text-[10px] tracking-widest text-[#2C4A47] font-semibold uppercase block">
            RESERVATION ENQUIRY
          </span>
          <h3 className="font-serif-luxury text-2xl font-light text-[#14262E]">Plan Your Stay</h3>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-[#1A3835]/10 text-[#1A3835] text-[10px] font-semibold uppercase tracking-wider">
          Best Rates Direct
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-[10px] font-semibold tracking-wider text-[#4A5568] uppercase flex items-center gap-1 mb-1">
              <Calendar className="w-3 h-3 text-[#2C4A47]" />
              Check-In
            </label>
            <input
              type="date"
              value={checkInDate}
              onChange={(e) => setCheckInDate(e.target.value)}
              className="w-full text-xs px-3 py-2.5 rounded-xl border border-gray-200 bg-white/90 focus:outline-none focus:ring-2 focus:ring-[#2C4A47]"
              required
            />
          </div>
          <div>
            <label className="text-[10px] font-semibold tracking-wider text-[#4A5568] uppercase flex items-center gap-1 mb-1">
              <Calendar className="w-3 h-3 text-[#2C4A47]" />
              Check-Out
            </label>
            <input
              type="date"
              value={checkOutDate}
              onChange={(e) => setCheckOutDate(e.target.value)}
              className="w-full text-xs px-3 py-2.5 rounded-xl border border-gray-200 bg-white/90 focus:outline-none focus:ring-2 focus:ring-[#2C4A47]"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-[10px] font-semibold tracking-wider text-[#4A5568] uppercase flex items-center gap-1 mb-1">
              <Users className="w-3 h-3 text-[#2C4A47]" />
              Guests
            </label>
            <select
              value={guestsCount}
              onChange={(e) => setGuestsCount(e.target.value)}
              className="w-full text-xs px-3 py-2.5 rounded-xl border border-gray-200 bg-white/90 focus:outline-none focus:ring-2 focus:ring-[#2C4A47]"
            >
              <option value="1 Guest">1 Guest</option>
              <option value="2 Guests">2 Guests</option>
              <option value="3 Guests">3 Guests</option>
              <option value="4+ Guests">4+ Family / Group</option>
            </select>
          </div>
          <div>
            <label className="text-[10px] font-semibold tracking-wider text-[#4A5568] uppercase flex items-center gap-1 mb-1">
              <Home className="w-3 h-3 text-[#2C4A47]" />
              Room Class
            </label>
            <select
              value={roomType}
              onChange={(e) => setRoomType(e.target.value)}
              className="w-full text-xs px-3 py-2.5 rounded-xl border border-gray-200 bg-white/90 focus:outline-none focus:ring-2 focus:ring-[#2C4A47]"
            >
              {ROOMS_DATA.map((r) => (
                <option key={r.id} value={r.name}>
                  {r.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <button
          type="submit"
          className="w-full mt-2 gold-gradient-btn text-white py-3.5 px-5 rounded-2xl text-xs font-semibold uppercase tracking-widest shadow-lg flex items-center justify-center gap-2 hover:scale-[1.01] transition-all cursor-pointer"
        >
          <span>CHECK AVAILABILITY</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </form>

      <div className="mt-4 pt-3 border-t border-gray-200/60 flex items-center justify-between text-[10px] text-gray-500">
        <span className="flex items-center gap-1">
          <ShieldCheck className="w-3 h-3 text-[#2C4A47]" />
          Instant Confirmation Support
        </span>
        <span>Skardu, GB</span>
      </div>
    </div>
  );
};
