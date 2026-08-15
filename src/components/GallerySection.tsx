import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../data/resortData';
import { Sparkles, Maximize2, X } from 'lucide-react';
import { GalleryItem } from '../types';

export const GallerySection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const categories = ['All', 'Resort', 'Rooms', 'Landscapes', 'Dining & Events'];

  const filtered = activeCategory === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="gallery" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-12 bg-[#F3EFE6] relative overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1A3835]/10 text-[#1A3835] text-xs font-semibold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Visual Journal</span>
          </div>
          <h2 className="font-serif-luxury text-4xl sm:text-5xl lg:text-6xl font-light text-[#14262E]">
            MOMENTS AT <span className="italic font-normal text-[#2C4A47]">BALTISTAN RESORT.</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#5A6872] font-light leading-relaxed">
            Glimpses of our alpine suites, vibrant rose gardens, sunny lawns, and the surrounding peaks of Skardu.
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium tracking-wider transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-[#14262E] text-white shadow-md'
                    : 'bg-white text-[#4A5568] hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry / Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filtered.map((item) => (
            <div
              key={item.id}
              onClick={() => setLightboxItem(item)}
              className="group relative rounded-[24px] overflow-hidden bg-gray-200 aspect-[4/3] sm:aspect-square cursor-pointer shadow-sm hover:shadow-xl transition-all"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-4" />

              <div className="absolute bottom-3 left-3 right-3 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-[9px] uppercase tracking-wider text-amber-300 font-semibold block">
                  {item.category}
                </span>
                <p className="text-xs font-light truncate">{item.title}</p>
              </div>

              <div className="absolute top-3 right-3 p-2 rounded-full glass-panel text-white opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-3.5 h-3.5 text-[#14262E]" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setLightboxItem(null)}
        >
          <div className="relative max-w-4xl max-h-[90vh] flex flex-col items-center">
            <button
              onClick={() => setLightboxItem(null)}
              className="absolute -top-12 right-0 p-2 text-white/80 hover:text-white"
            >
              <X className="w-6 h-6" />
            </button>
            <img
              src={lightboxItem.image}
              alt={lightboxItem.title}
              className="max-h-[80vh] max-w-full rounded-2xl object-contain shadow-2xl"
              referrerPolicy="no-referrer"
            />
            <div className="text-center text-white mt-3">
              <span className="text-xs uppercase tracking-widest text-amber-300 font-semibold">
                {lightboxItem.category}
              </span>
              <h4 className="font-serif-luxury text-xl font-light">{lightboxItem.title}</h4>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
