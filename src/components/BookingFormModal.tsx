import React, { useState, useEffect } from 'react';
import { X, Calendar, Users, Home, Phone, Mail, User, CheckCircle2, ShieldCheck, ArrowRight } from 'lucide-react';
import { ROOMS_DATA, RESORT_INFO } from '../data/resortData';
import { BookingFormData } from '../types';

interface BookingFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialData?: Partial<BookingFormData>;
}

export const BookingFormModal: React.FC<BookingFormModalProps> = ({
  isOpen,
  onClose,
  initialData,
}) => {
  const [formData, setFormData] = useState<BookingFormData>({
    fullName: '',
    phone: '',
    email: '',
    checkInDate: '',
    checkOutDate: '',
    guestsCount: '2 Guests',
    roomType: 'Deluxe Room',
    specialRequests: '',
  });

  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialData) {
      setFormData((prev) => ({
        ...prev,
        ...initialData,
      }));
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleWhatsAppDirect = () => {
    const text = encodeURIComponent(
      `Hello Baltistan Resort! I would like to enquire for a booking.\nName: ${formData.fullName}\nRoom: ${formData.roomType}\nDates: ${formData.checkInDate} to ${formData.checkOutDate}\nGuests: ${formData.guestsCount}\nSpecial requests: ${formData.specialRequests || 'None'}`
    );
    window.open(`https://wa.me/${RESORT_INFO.whatsappClean}?text=${text}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="relative w-full max-w-xl bg-white rounded-[36px] p-6 sm:p-8 shadow-2xl border border-gray-100 my-8">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-8 space-y-6">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <h3 className="font-serif-luxury text-3xl font-light text-[#14262E]">
                Enquiry Received
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 max-w-md mx-auto font-light">
                Thank you, <strong className="font-semibold text-[#14262E]">{formData.fullName}</strong>. Our front desk concierge team has received your details for the <strong className="font-semibold text-[#14262E]">{formData.roomType}</strong>.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#F8F5EE] text-left text-xs text-gray-700 space-y-2 border border-gray-200">
              <p><strong>Selected Dates:</strong> {formData.checkInDate || 'Not specified'} to {formData.checkOutDate || 'Not specified'}</p>
              <p><strong>Guests:</strong> {formData.guestsCount}</p>
              <p><strong>Direct Phone:</strong> {RESORT_INFO.phone}</p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleWhatsAppDirect}
                className="flex-1 py-3 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Confirm on WhatsApp</span>
              </button>
              <button
                onClick={onClose}
                className="flex-1 py-3 px-4 rounded-2xl border border-gray-300 text-gray-700 text-xs font-semibold uppercase tracking-wider hover:bg-gray-100 cursor-pointer"
              >
                Close Window
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="space-y-1">
              <span className="text-[10px] uppercase tracking-widest text-[#8C6D23] font-semibold block">
                BALTISTAN RESORT SKARDU
              </span>
              <h3 className="font-serif-luxury text-3xl font-light text-[#14262E]">
                Reservation Request
              </h3>
              <p className="text-xs text-gray-500 font-light">
                Submit your travel dates and requirements. Our reservations team will confirm availability promptly.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] uppercase tracking-wider font-semibold text-gray-700 flex items-center gap-1 mb-1">
                    <User className="w-3 h-3 text-[#2C4A47]" />
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="e.g. Tariq Mehmood"
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#2C4A47]"
                  />
                </div>

                <div>
                  <label className="text-[10px] uppercase tracking-wider font-semibold text-gray-700 flex items-center gap-1 mb-1">
                    <Phone className="w-3 h-3 text-[#2C4A47]" />
                    Contact Phone / WhatsApp
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="e.g. 0346-xxxxxxx"
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#2C4A47]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] uppercase tracking-wider font-semibold text-gray-700 flex items-center gap-1 mb-1">
                    <Calendar className="w-3 h-3 text-[#2C4A47]" />
                    Check-In Date
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.checkInDate}
                    onChange={(e) => setFormData({ ...formData, checkInDate: e.target.value })}
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#2C4A47]"
                  />
                </div>

                <div>
                  <label className="text-[10px] uppercase tracking-wider font-semibold text-gray-700 flex items-center gap-1 mb-1">
                    <Calendar className="w-3 h-3 text-[#2C4A47]" />
                    Check-Out Date
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.checkOutDate}
                    onChange={(e) => setFormData({ ...formData, checkOutDate: e.target.value })}
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#2C4A47]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] uppercase tracking-wider font-semibold text-gray-700 flex items-center gap-1 mb-1">
                    <Home className="w-3 h-3 text-[#2C4A47]" />
                    Accommodation Class
                  </label>
                  <select
                    value={formData.roomType}
                    onChange={(e) => setFormData({ ...formData, roomType: e.target.value })}
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#2C4A47]"
                  >
                    {ROOMS_DATA.map((r) => (
                      <option key={r.id} value={r.name}>{r.name}</option>
                    ))}
                    <option value="Multiple Rooms / Group">Multiple Rooms / Group</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] uppercase tracking-wider font-semibold text-gray-700 flex items-center gap-1 mb-1">
                    <Users className="w-3 h-3 text-[#2C4A47]" />
                    Guests Count
                  </label>
                  <select
                    value={formData.guestsCount}
                    onChange={(e) => setFormData({ ...formData, guestsCount: e.target.value })}
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#2C4A47]"
                  >
                    <option value="1 Guest">1 Guest</option>
                    <option value="2 Guests">2 Guests</option>
                    <option value="3 Guests">3 Guests</option>
                    <option value="4+ Family">4+ Family</option>
                    <option value="Tour Group">Tour Group (8+)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-wider font-semibold text-gray-700 block mb-1">
                  Special Notes or Excursion Requests (Optional)
                </label>
                <textarea
                  rows={3}
                  value={formData.specialRequests}
                  onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                  placeholder="Need airport pickup, extra bedding, or Deosai tour guidance?"
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#2C4A47]"
                />
              </div>

              <button
                type="submit"
                className="w-full gold-gradient-btn text-white py-3.5 px-6 rounded-2xl text-xs font-semibold uppercase tracking-widest shadow-lg flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>SUBMIT ENQUIRY</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>

            <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-[10px] text-gray-500">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#2C4A47]" />
                Direct Resort Front Desk Response
              </span>
              <span>Skardu, GB</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
