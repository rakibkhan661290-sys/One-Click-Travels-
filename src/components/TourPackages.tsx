import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Star, Calendar, MapPin, ArrowRight, Check, X, Shield, 
  Sparkles, CheckCircle2, AlertCircle, Heart 
} from 'lucide-react';
import { TOUR_PACKAGES } from '../data/travelData';
import { TourPackage } from '../types';

interface TourPackagesProps {
  onOpenBookingWithPackage: (tourPkg: TourPackage) => void;
}

export default function TourPackages({ onOpenBookingWithPackage }: TourPackagesProps) {
  const [filter, setFilter] = useState<string>('all');
  const [selectedPack, setSelectedPack] = useState<TourPackage | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);

  const categories = [
    { value: 'all', label: 'All Packages' },
    { value: 'domestic', label: '⛰️ Domestic Expeditions' },
    { value: 'international', label: '✈️ International Luxury' },
    { value: 'umrah', label: '🕋 Umrah Spiritual' },
    { value: 'holiday', label: '🌴 Resort Holidays' }
  ];

  const filteredPackages = filter === 'all' 
    ? TOUR_PACKAGES 
    : TOUR_PACKAGES.filter((p) => p.category === filter);

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (favorites.includes(id)) {
      setFavorites(favorites.filter(favId => favId !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  };

  return (
    <section id="packages" className="py-20 md:py-28 bg-white text-slate-900 scroll-mt-10 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-amber-600 text-xs font-bold uppercase tracking-widest bg-amber-50 border border-amber-200/50 px-3.5 py-1.5 rounded-full inline-block">
            Tour Catalog
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-3 text-slate-950 font-sans">
            Curated Global Wonder Packages
          </h2>
          <div className="h-1 w-20 bg-amber-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Categories Tab Bar */}
        <div className="flex flex-wrap justify-center gap-2 mb-12" id="package-category-tabs">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setFilter(cat.value)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all duration-200 ${
                filter === cat.value
                  ? 'bg-slate-950 text-amber-400 shadow-md scale-102'
                  : 'bg-slate-50 border border-slate-100/80 text-slate-600 hover:bg-slate-100 hover:text-slate-800'
              } cursor-pointer`}
              id={`tab-category-${cat.value}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Packages Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredPackages.map((pkg, idx) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={pkg.id}
                className="bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
                id={`package-card-${pkg.id}`}
              >
                {/* Package Thumbnail Banner */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={pkg.image}
                    alt={pkg.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  
                  {/* Category Pill Tag */}
                  <span className="absolute top-4 left-4 bg-slate-950/85 backdrop-blur-md border border-white/10 text-amber-400 text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-lg">
                    {pkg.category}
                  </span>

                  {/* Favorite Wishlist Icon Button */}
                  <button 
                    onClick={(e) => toggleFavorite(pkg.id, e)}
                    className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/70 backdrop-blur-md flex items-center justify-center text-slate-800 hover:text-red-500 transition-colors duration-150"
                  >
                    <Heart 
                      size={18} 
                      className={favorites.includes(pkg.id) ? 'fill-red-500 text-red-500' : 'text-slate-800'} 
                    />
                  </button>

                  <div className="absolute bottom-4 left-4 text-white flex items-center space-x-1">
                    <MapPin size={14} className="text-amber-400 shrink-0" />
                    <span className="text-xs font-semibold drop-shadow-sm">{pkg.destination}</span>
                  </div>
                </div>

                {/* Package Content Card */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-1.5">
                        <Calendar size={14} className="text-amber-500 shrink-0" />
                        <span className="text-xs font-bold text-slate-500">{pkg.duration}</span>
                      </div>
                      
                      <div className="flex items-center space-x-1">
                        <Star size={14} className="text-amber-500 fill-amber-500 shrink-0" />
                        <span className="text-xs font-bold text-slate-800">{pkg.rating}</span>
                        <span className="text-[10px] text-slate-400">({pkg.reviewsCount})</span>
                      </div>
                    </div>

                    <h3 className="font-extrabold text-slate-950 text-lg mb-2 line-clamp-1 group-hover:text-amber-600 transition-colors">
                      {pkg.title}
                    </h3>
                    <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mb-6 line-clamp-2">
                      {pkg.description}
                    </p>
                  </div>

                  <div className="space-y-4 pt-4 border-t border-slate-100">
                    {/* Price and Action CTAs */}
                    <div className="flex items-end justify-between">
                      <div>
                        {pkg.originalPrice && (
                          <span className="text-xs text-slate-400 line-through block leading-none font-medium mb-1">
                            ${pkg.originalPrice}
                          </span>
                        )}
                        <p className="text-2xl font-black text-slate-950 leading-none">
                          ${pkg.price} <span className="text-[11px] text-slate-400 font-bold block mt-1 uppercase tracking-wider">/ adult twin share</span>
                        </p>
                      </div>

                      <div className="flex space-x-2">
                        <button
                          onClick={() => setSelectedPack(pkg)}
                          className="bg-slate-50 hover:bg-slate-100 text-slate-700 font-extrabold text-[11px] uppercase tracking-wider px-3 py-2 rounded-xl border border-slate-100 cursor-pointer"
                          id={`view-details-${pkg.id}`}
                        >
                          Details
                        </button>

                        <button
                          onClick={() => onOpenBookingWithPackage(pkg)}
                          className="bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 active:scale-95 text-slate-950 font-extrabold text-[11px] uppercase tracking-wider px-4 py-2 rounded-xl transition-all shadow-md"
                          id={`book-package-${pkg.id}`}
                        >
                          Book Now
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Pack Details Sub-Modal overlay */}
        <AnimatePresence>
          {selectedPack && (
            <div 
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm"
              id="package-details-modal-overlay"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                className="bg-white text-slate-900 rounded-3xl overflow-hidden max-w-2xl w-full relative shadow-2xl max-h-[90vh] flex flex-col font-sans"
              >
                {/* Close Button top */}
                <button
                  onClick={() => setSelectedPack(null)}
                  className="absolute top-4 right-4 bg-slate-950/40 text-white hover:bg-slate-950/80 p-2 rounded-full transition-colors z-10"
                  id="close-package-modal"
                >
                  <X size={18} />
                </button>

                {/* Cover Header */}
                <div className="relative h-56 overflow-hidden shrink-0">
                  <img
                    src={selectedPack.image}
                    alt={selectedPack.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-amber-400 bg-amber-400/10 border border-amber-400/20 px-2 py-0.5 rounded">
                      Ref: {selectedPack.id}
                    </span>
                    <h3 className="text-2xl font-extrabold tracking-tight mt-1">{selectedPack.title}</h3>
                    <p className="text-xs text-slate-300 mt-0.5 flex items-center space-x-1">
                      <MapPin size={12} className="text-amber-400" />
                      <span>{selectedPack.destination} • {selectedPack.duration}</span>
                    </p>
                  </div>
                </div>

                {/* Content body body */}
                <div className="flex-1 p-6 md:p-8 overflow-y-auto space-y-6">
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-2">Exotic Overview</h4>
                    <p className="text-slate-600 text-sm leading-relaxed">{selectedPack.description}</p>
                  </div>

                  {/* Highlights section */}
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400 flex items-center space-x-1 mb-2.5">
                      <Sparkles size={14} className="text-amber-500" />
                      <span>Signature Highlights</span>
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                      {selectedPack.highlights.map((item, hiIdx) => (
                        <div key={hiIdx} className="flex items-start space-x-2.5 text-xs text-slate-800 bg-amber-50/50 p-2.5 border border-amber-200/20 rounded-xl">
                          <CheckCircle2 size={16} className="text-amber-500 shrink-0 mt-0.5" />
                          <p className="leading-tight font-medium">{item}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Inclusions & Exclusions */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-slate-100">
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-widest text-emerald-600 mb-3 flex items-center space-x-1">
                        <Check size={16} className="text-emerald-500" />
                        <span>Inclusions</span>
                      </h4>
                      <ul className="space-y-1.5">
                        {selectedPack.included.map((inc, iIdx) => (
                          <li key={iIdx} className="text-xs text-slate-600 flex items-start space-x-1.5">
                            <span className="text-emerald-500 font-bold shrink-0">•</span>
                            <span className="leading-tight">{inc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-widest text-red-500 mb-3 flex items-center space-x-1">
                        <AlertCircle size={14} className="text-red-400" />
                        <span>Inclusions Excluded</span>
                      </h4>
                      <ul className="space-y-1.5">
                        {selectedPack.excluded.map((exc, eIdx) => (
                          <li key={eIdx} className="text-xs text-slate-500 flex items-start space-x-1.5">
                            <span className="text-red-400 font-bold shrink-0">•</span>
                            <span className="leading-tight">{exc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Footer Modal CTA bar */}
                <div className="p-6 border-t border-slate-100 bg-slate-50 flex items-center justify-between shrink-0">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wide">Twin Share Price</span>
                    <span className="text-2xl font-black text-slate-900">${selectedPack.price}</span>
                  </div>

                  <div className="flex space-x-4">
                    <button
                      onClick={() => setSelectedPack(null)}
                      className="px-6 py-3 border border-slate-200 hover:bg-slate-100 transition-colors font-semibold text-xs uppercase tracking-wider rounded-xl text-slate-700 cursor-pointer"
                    >
                      Close
                    </button>

                    <button
                      onClick={() => {
                        const pack = selectedPack;
                        setSelectedPack(null);
                        onOpenBookingWithPackage(pack);
                      }}
                      className="px-8 py-3 bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md flex items-center space-x-2"
                      id="package-details-book"
                    >
                      <span>Hold Booking</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
