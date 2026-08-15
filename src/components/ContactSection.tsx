import React, { useState } from 'react';
import { RESORT_INFO } from '../data/resortData';
import { Phone, Mail, MapPin, Send, MessageSquare, Sparkles, CheckCircle2 } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setName('');
      setEmail('');
      setMessage('');
      setSubmitted(false);
    }, 4000);
  };

  return (
    <section id="contact" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-12 bg-[#101E24] text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 text-amber-300 text-xs font-semibold uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Get In Touch</span>
            </div>

            <h2 className="font-serif-luxury text-4xl sm:text-5xl font-light text-white leading-tight">
              CONNECT WITH OUR <br />
              <span className="italic font-normal text-amber-200">SKARDU TEAM.</span>
            </h2>

            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-light">
              Have questions about room availability, group packages, wedding bookings, or Skardu weather? Reach out directly to our management.
            </p>

            <div className="space-y-4 pt-2">
              <a
                href={`tel:${RESORT_INFO.phoneClean}`}
                className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-amber-300/40 transition-colors flex items-center gap-4 block"
              >
                <div className="w-10 h-10 rounded-xl bg-amber-400/20 text-amber-300 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-gray-400 block">Direct Telephone</span>
                  <span className="text-sm font-semibold text-white">{RESORT_INFO.phone}</span>
                </div>
              </a>

              <a
                href={`https://wa.me/${RESORT_INFO.whatsappClean}`}
                target="_blank"
                rel="noreferrer"
                className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-amber-300/40 transition-colors flex items-center gap-4 block"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-gray-400 block">WhatsApp Desk</span>
                  <span className="text-sm font-semibold text-white">{RESORT_INFO.additionalPhone}</span>
                </div>
              </a>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-amber-400/20 text-amber-300 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-gray-400 block">Resort Location</span>
                  <span className="text-sm font-semibold text-white">{RESORT_INFO.address}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-[36px] bg-white/5 border border-white/10 backdrop-blur-xl">
              <h3 className="font-serif-luxury text-2xl font-light text-white mb-6">
                Send a Direct Message
              </h3>

              {submitted ? (
                <div className="p-6 rounded-2xl bg-emerald-900/40 border border-emerald-500/30 text-emerald-200 flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0" />
                  <div>
                    <h4 className="font-semibold text-sm">Message Sent Successfully!</h4>
                    <p className="text-xs text-emerald-300 mt-0.5">
                      Our front desk concierge will respond to your query shortly.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="text-[10px] uppercase tracking-wider text-gray-300 block mb-1.5 font-semibold">
                      Your Full Name
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Tariq Mehmood"
                      className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 text-xs focus:outline-none focus:ring-2 focus:ring-amber-300"
                      required
                    />
                  </div>

                  <div>
                    <label className="text-[10px] uppercase tracking-wider text-gray-300 block mb-1.5 font-semibold">
                      Email or Phone Number
                    </label>
                    <input
                      type="text"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. yourname@example.com or 03xx-xxxxxxx"
                      className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 text-xs focus:outline-none focus:ring-2 focus:ring-amber-300"
                      required
                    />
                  </div>

                  <div>
                    <label className="text-[10px] uppercase tracking-wider text-gray-300 block mb-1.5 font-semibold">
                      Message / Enquiries
                    </label>
                    <textarea
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your travel dates, room preference, or special arrangements..."
                      className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 text-xs focus:outline-none focus:ring-2 focus:ring-amber-300"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full gold-gradient-btn text-white py-3.5 px-6 rounded-xl text-xs font-semibold uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg cursor-pointer"
                  >
                    <span>SEND MESSAGE</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
