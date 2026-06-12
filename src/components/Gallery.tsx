import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, Eye, ArrowLeft, ArrowRight, MapPin, Grid, Camera 
} from 'lucide-react';
import { GALLERY_DATA } from '../data/travelData';
import { GalleryItem } from '../types';

export default function Gallery() {
  const [filter, setFilter] = useState<string>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = [
    { value: 'all', label: 'All Sights' },
    { value: 'beaches', label: '🏖️ Sun & Beaches' },
    { value: 'mountains', label: '⛰️ Alpine Peak Woods' },
    { value: 'heritage', label: '🕌 Spiritual Heritage' },
    { value: 'cities', label: '🏙️ Futuristic Cities' }
  ];

  const filteredGallery = filter === 'all'
    ? GALLERY_DATA
    : GALLERY_DATA.filter((item) => item.category === filter);

  const handlePrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => 
      prev === 0 ? filteredGallery.length - 1 : (prev as number) - 1
    );
  };

  const handleNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => 
      prev === filteredGallery.length - 1 ? 0 : (prev as number) + 1
    );
  };

  return (
    <section id="gallery" className="py-20 md:py-28 bg-slate-950 text-white scroll-mt-10 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-amber-400 text-xs font-bold uppercase tracking-widest bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full inline-block">
            Global Capture
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-3 font-sans">
            Wanderlust Inspiration Feed
          </h2>
          <div className="h-1 w-20 bg-amber-400 mx-auto mt-4 rounded-full" />
        </div>

        {/* Categories Tab Bar */}
        <div className="flex flex-wrap justify-center gap-2 mb-12" id="gallery-category-tabs">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setFilter(cat.value)}
              className={`px-4 py-2.5 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer ${
                filter === cat.value
                  ? 'bg-amber-400 text-slate-950 shadow-lg scale-102 font-extrabold'
                  : 'bg-slate-900 border border-white/5 text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
              id={`gallery-tab-${cat.value}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Gallery Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" id="gallery-grid">
          <AnimatePresence mode="popLayout">
            {filteredGallery.map((item, index) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={item.id}
                onClick={() => setLightboxIndex(index)}
                className="relative overflow-hidden rounded-3xl group shadow-sm bg-slate-900 cursor-pointer aspect-square"
                id={`gallery-item-${item.id}`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />

                {/* Dark Vignette Overlay */}
                <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-6 z-10" />

                {/* Top Quick Camera Icon */}
                <div className="absolute top-4 right-4 bg-slate-950/85 backdrop-blur-md p-2 rounded-xl text-amber-400 scale-90 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-[-10px] group-hover:translate-y-0">
                  <Camera size={16} />
                </div>

                {/* Bottom Title Coordinates */}
                <div className="absolute bottom-0 left-0 right-0 p-6 z-20 text-white transform translate-y-[20px] group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <span className="text-[9px] font-bold uppercase tracking-widest text-amber-400 block mb-1">
                    {item.category.toUpperCase()}
                  </span>
                  <h4 className="text-base font-extrabold leading-tight">{item.title}</h4>
                  <p className="text-slate-300 text-xs mt-1 flex items-center space-x-1 font-medium">
                    <MapPin size={12} className="text-amber-400 shrink-0" />
                    <span>{item.location}</span>
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Lightbox Preview Modal */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <div 
              className="fixed inset-0 z-50 bg-slate-950 flex flex-col items-center justify-center p-4 select-none"
              id="gallery-lightbox-overlay"
            >
              {/* Top Controls Bar */}
              <div className="absolute top-4 left-4 right-4 flex justify-between items-center text-white z-55">
                <div className="flex items-center space-x-2">
                  <Grid size={16} className="text-amber-400" />
                  <span className="text-xs font-mono font-medium tracking-widest">
                    CAPTION {lightboxIndex + 1} OF {filteredGallery.length}
                  </span>
                </div>

                <button
                  onClick={() => setLightboxIndex(null)}
                  className="p-2.5 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors cursor-pointer"
                  aria-label="Close Lightbox"
                  id="close-lightbox"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Side Indicators / Navigation Arrow Buttons */}
              <div className="flex items-center justify-between w-full max-w-5xl relative">
                <button
                  onClick={handlePrev}
                  className="absolute left-2 md:-left-16 z-10 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all hover:scale-105 cursor-pointer"
                  aria-label="Previous Slide"
                  id="lightbox-prev"
                >
                  <ArrowLeft size={18} />
                </button>

                <div className="mx-auto max-h-[70vh] max-w-full overflow-hidden flex flex-col items-center justify-center">
                  <motion.img
                    key={lightboxIndex}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    src={filteredGallery[lightboxIndex].image}
                    alt={filteredGallery[lightboxIndex].title}
                    referrerPolicy="no-referrer"
                    className="max-h-[65vh] max-w-full rounded-2xl object-contain shadow-2xl"
                    id="lightbox-main-img"
                  />

                  {/* Information Caption Bottom card */}
                  <div className="text-center text-white mt-6 max-w-md">
                    <h3 className="text-xl font-bold tracking-tight text-amber-400">
                      {filteredGallery[lightboxIndex].title}
                    </h3>
                    <p className="text-slate-300 text-sm mt-1 flex items-center justify-center space-x-1 font-medium">
                      <MapPin size={14} className="text-amber-400 shrink-0" />
                      <span>{filteredGallery[lightboxIndex].location}</span>
                    </p>
                  </div>
                </div>

                <button
                  onClick={handleNext}
                  className="absolute right-2 md:-right-16 z-10 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all hover:scale-105 cursor-pointer"
                  aria-label="Next Slide"
                  id="lightbox-next"
                >
                  <ArrowRight size={18} />
                </button>
              </div>

            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
