import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Plane, Shield, Trophy, Users, HeartHandshake } from 'lucide-react';

interface HeroProps {
  onOpenBooking: () => void;
  onExplorePackages: () => void;
  onContactUs: () => void;
}

export default function Hero({ onOpenBooking, onExplorePackages, onContactUs }: HeroProps) {
  
  const stats = [
    { value: '15,000+', label: 'Happy Clients', icon: Users, color: 'text-blue-400' },
    { value: '45+', label: 'Global Destinations', icon: Plane, color: 'text-amber-400' },
    { value: '98.7%', label: 'Visa Success Rate', icon: Trophy, color: 'text-emerald-400' },
    { value: '12+', label: 'Years of Trust', icon: HeartHandshake, color: 'text-purple-400' }
  ];

  return (
    <section 
      id="home" 
      className="relative min-h-[95vh] flex items-center justify-center overflow-hidden bg-slate-950 pt-20"
    >
      {/* Background Image with Dark Vignette Parallax Styling */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=1920&q=80"
          alt="MR Luxury Traveling Backdrop"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center opacity-45 scale-105 transition-all duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-slate-900/90 z-10" />
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-950 to-transparent z-15" />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 text-white flex flex-col items-center">
        
        {/* Short Premium Headline Tag */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center space-x-2 bg-white/5 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 mb-6"
          id="hero-tagline-badge"
        >
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping"></span>
          <span className="text-[11px] md:text-xs font-bold uppercase tracking-widest text-amber-400">Award Winning Premium Travel Agency</span>
        </motion.div>

        {/* Headline & Subheadline */}
        <div className="text-center max-w-4xl space-y-4">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight font-sans leading-tight text-white mb-2"
            id="hero-headline"
          >
            Explore the World with <br />
            <span className="bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 bg-clip-text text-transparent drop-shadow-sm">
              MR Tours & Travels
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-base sm:text-lg md:text-xl text-slate-300 max-w-2xl mx-auto font-sans font-light leading-relaxed"
            id="hero-subheadline"
          >
            Your Trusted Partner for Premium Visa Consulting, Exclusive Tour Curation, Airfare Sourcing, and Tailored Spiritual Umrah Packages.
          </motion.p>
        </div>

        {/* Premium CTA Buttons Group */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="flex flex-col sm:flex-row items-center gap-4 mt-10 w-full sm:w-auto"
          id="hero-actions"
        >
          <button
            onClick={onOpenBooking}
            className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 hover:from-amber-500 hover:to-yellow-600 active:scale-95 text-slate-950 px-8 py-4 rounded-xl text-sm font-extrabold uppercase tracking-wider transition-all duration-150 shadow-xl shadow-yellow-500/10 cursor-pointer"
            id="hero-book-now"
          >
            <span>Book Now</span>
            <ArrowRight size={16} className="stroke-[2.5]" />
          </button>
          
          <button
            onClick={onExplorePackages}
            className="w-full sm:w-auto flex items-center justify-center bg-white/10 hover:bg-white/20 active:scale-95 border border-white/20 px-8 py-4 rounded-xl text-sm font-bold uppercase tracking-wider backdrop-blur-md transition-all duration-150 cursor-pointer"
            id="hero-explore-packages"
          >
            Explore Packages
          </button>

          <button
            onClick={onContactUs}
            className="w-full sm:w-auto text-slate-300 hover:text-amber-400 transition-colors text-sm font-semibold tracking-wide py-2.5 px-4 cursor-pointer"
            id="hero-contact-us"
          >
            Contact Us &rarr;
          </button>
        </motion.div>

        {/* Bottom Banner Stats Achievements Panel */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-16 md:mt-24 w-full grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 bg-slate-900/50 backdrop-blur-md p-6 sm:p-8 rounded-3xl border border-white/5 shadow-2xl relative"
          id="hero-achievements"
        >
          {/* Subtle gold decoration lines */}
          <div className="absolute top-0 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-amber-400/30 to-transparent" />
          
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div 
                key={idx} 
                className="flex items-center space-x-3.5 p-2 rounded-2xl hover:bg-white/5 transition-colors duration-150 group"
              >
                <div className={`p-2.5 rounded-xl bg-slate-800 border border-white/10 group-hover:scale-110 transition-transform duration-200 ${stat.color}`}>
                  <Icon size={20} className="stroke-[2]" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white tracking-tight">
                    {stat.value}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-slate-400 font-medium uppercase tracking-wider">
                    {stat.label}
                  </p>
                </div>
              </div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
