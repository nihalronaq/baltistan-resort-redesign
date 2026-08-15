import React, { useState, useEffect } from 'react';
import { RESORT_INFO } from '../data/resortData';
import { Menu, X, Phone, Calendar, Sparkles } from 'lucide-react';

interface NavbarProps {
  onOpenBooking: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#hero' },
    { label: 'About', href: '#about' },
    { label: 'Rooms', href: '#rooms' },
    { label: 'Experiences', href: '#experiences' },
    { label: 'Dining', href: '#dining' },
    { label: 'Events', href: '#events' },
    { label: 'Services', href: '#services' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Location', href: '#location' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-3 bg-[#11232A]/90 backdrop-blur-md shadow-lg' : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#hero" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-full bg-[#1A3835] text-amber-300 flex items-center justify-center border border-amber-300/30 group-hover:scale-105 transition-transform">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <span className="font-serif-luxury text-xl sm:text-2xl tracking-widest uppercase text-white font-medium block leading-none">
              BALTISTAN
            </span>
            <span className="text-[9px] tracking-[0.25em] text-amber-200/80 uppercase font-light">
              RESORT SKARDU
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-6 text-xs uppercase tracking-wider text-white/90 font-medium">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="hover:text-amber-200 transition-colors py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-amber-200 hover:after:w-full after:transition-all"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <a
            href={`tel:${RESORT_INFO.phoneClean}`}
            className="hidden sm:flex items-center gap-1.5 text-xs text-white/90 hover:text-amber-200 px-3 py-2 rounded-full border border-white/20 hover:border-amber-200/50 transition-all"
          >
            <Phone className="w-3.5 h-3.5 text-amber-300" />
            <span>{RESORT_INFO.phone}</span>
          </a>

          <button
            onClick={onOpenBooking}
            className="gold-gradient-btn text-white px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider shadow-md flex items-center gap-1.5 cursor-pointer"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>ENQUIRE</span>
          </button>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#11232A]/95 backdrop-blur-xl border-b border-white/10 px-6 py-6 space-y-3">
          <nav className="flex flex-col space-y-2.5">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium text-white/90 hover:text-amber-200 transition-colors py-1.5 border-b border-white/5"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="pt-4 flex flex-col gap-2">
            <a
              href={`tel:${RESORT_INFO.phoneClean}`}
              className="flex items-center justify-center gap-2 py-2.5 text-xs text-white bg-white/10 rounded-xl"
            >
              <Phone className="w-4 h-4 text-amber-300" />
              <span>Call: {RESORT_INFO.phone}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
