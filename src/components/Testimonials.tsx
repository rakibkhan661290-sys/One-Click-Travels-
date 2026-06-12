import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ChevronLeft, ChevronRight, MessageSquare, Quote } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../data/travelData';

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const resetTimeout = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  };

  useEffect(() => {
    resetTimeout();
    timeoutRef.current = setTimeout(() => {
      setIndex((prevIndex) =>
        prevIndex === TESTIMONIALS_DATA.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);

    return () => {
      resetTimeout();
    };
  }, [index]);

  const handlePrev = () => {
    setIndex((prevIndex) =>
      prevIndex === 0 ? TESTIMONIALS_DATA.length - 1 : prevIndex - 1
    );
  };

  const handleNext = () => {
    setIndex((prevIndex) =>
      prevIndex === TESTIMONIALS_DATA.length - 1 ? 0 : prevIndex + 1
    );
  };

  const currentTestimonial = TESTIMONIALS_DATA[index];

  return (
    <section id="testimonials" className="py-20 md:py-28 bg-slate-50 text-slate-900 scroll-mt-10 font-sans relative overflow-hidden">
      {/* Decorative premium background gold grids */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/5 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-amber-600 text-xs font-bold uppercase tracking-widest bg-amber-100/50 border border-amber-200/50 px-3.5 py-1.5 rounded-full inline-block">
            Client Stories
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-3 text-slate-950 font-sans">
            Trust Reports From global Explorers
          </h2>
          <div className="h-1 w-20 bg-amber-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Carousel slide container */}
        <div className="relative bg-white border border-slate-100 rounded-3xl p-8 sm:p-12 shadow-xl shadow-slate-100/80">
          
          {/* Quote Icon Background ornament */}
          <div className="absolute top-6 right-8 text-amber-500/10 pointer-events-none">
            <Quote size={100} className="stroke-[1.5]" />
          </div>

          <div className="min-h-[220px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTestimonial.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35 }}
                className="space-y-6 flex flex-col md:flex-row items-center md:items-start md:space-x-8 text-center md:text-left"
                id={`testimonial-slide-${currentTestimonial.id}`}
              >
                
                {/* Profile Photo */}
                <div className="relative shrink-0">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border-2 border-amber-400 p-1 shadow-md">
                    <img
                      src={currentTestimonial.avatar}
                      alt={currentTestimonial.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover rounded-xl"
                    />
                  </div>
                  <div className="absolute -bottom-2 -right-2 bg-amber-400 p-1.5 rounded-lg text-slate-950 shadow">
                    <MessageSquare size={14} className="stroke-[2.5]" />
                  </div>
                </div>

                {/* Text Content */}
                <div className="space-y-3.5 flex-1">
                  
                  {/* Star Ratings */}
                  <div className="flex items-center justify-center md:justify-start space-x-1" id="star-rating">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        className={`stroke-[2.5] ${
                          i < currentTestimonial.rating
                            ? 'text-amber-500 fill-amber-500'
                            : 'text-slate-200'
                        }`}
                      />
                    ))}
                  </div>

                  {/* Testimonial Quote Quote block */}
                  <p className="text-slate-700 text-sm sm:text-base leading-relaxed italic">
                    "{currentTestimonial.text}"
                  </p>

                  {/* Profile Signature */}
                  <div className="pt-2 border-t border-slate-100">
                    <h4 className="font-extrabold text-slate-950 text-base leading-tight">
                      {currentTestimonial.name}
                    </h4>
                    <p className="text-xs text-amber-600 font-bold uppercase tracking-wider mt-0.5">
                      {currentTestimonial.role} — <span className="text-slate-400 font-medium lowercase italic">{currentTestimonial.location}</span>
                    </p>
                  </div>

                </div>

              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigational Arrow slide Buttons bottom bar */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-slate-100 flex-col sm:flex-row gap-4">
            <div className="flex space-x-1.5">
              {TESTIMONIALS_DATA.map((_, dotIdx) => (
                <button
                  key={dotIdx}
                  onClick={() => setIndex(dotIdx)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    dotIdx === index ? 'w-8 bg-amber-500' : 'w-2.5 bg-slate-200 hover:bg-slate-300'
                  }`}
                  aria-label={`Slide Index ${dotIdx + 1}`}
                />
              ))}
            </div>

            <div className="flex space-x-3">
              <button
                onClick={handlePrev}
                className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-100 flex items-center justify-center transition-colors shadow-sm cursor-pointer"
                id="testimonial-prev"
              >
                <ChevronLeft size={18} className="stroke-[2.5]" />
              </button>
              <button
                onClick={handleNext}
                className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-100 flex items-center justify-center transition-colors shadow-sm cursor-pointer"
                id="testimonial-next"
              >
                <ChevronRight size={18} className="stroke-[2.5]" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
