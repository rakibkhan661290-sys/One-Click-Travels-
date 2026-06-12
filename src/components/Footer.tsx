import React, { useState } from 'react';
import { 
  Facebook, Instagram, Twitter, Linkedin, Send, Mail, Phone, 
  MapPin, Compass, ArrowUp, ArrowRight, ShieldCheck, Check 
} from 'lucide-react';
import { SERVICES_DATA } from '../data/travelData';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !/\S+@\S+\.\S+/.test(email)) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => {
      setSubscribed(false);
    }, 5000);
  };

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="bg-slate-950 text-white pt-20 pb-8 font-sans border-t border-white/5 relative overflow-hidden" id="main-footer">
      
      {/* Decorative vectors */}
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-900/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Upper Footer section layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 pb-16 border-b border-white/5">
          
          {/* Col 1: Brand presentation (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center space-x-2.5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-yellow-500 flex items-center justify-center shadow-lg shadow-yellow-500/15">
                <Compass className="text-slate-950 stroke-[2.5] w-6 h-6" />
              </div>
              <div>
                <h4 className="text-xl font-extrabold text-white tracking-tight mr-1">MR Tours & Travels</h4>
                <p className="text-[9px] text-slate-400 uppercase tracking-widest font-mono">Pristine Global Journeys</p>
              </div>
            </div>

            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
              Your award-winning, certified premier travel consultant. Specializing in high-approval visa consultation, luxurious holiday bookings, and holistic spiritual Umrah tours globally.
            </p>

            {/* Social Icons group */}
            <div className="flex items-center space-x-3.5 pt-2">
              {[
                { icon: Facebook, label: 'Facebook Link', href: 'https://facebook.com' },
                { icon: Instagram, label: 'Instagram Link', href: 'https://instagram.com' },
                { icon: Twitter, label: 'Twitter Link', href: 'https://twitter.com' },
                { icon: Linkedin, label: 'Linkedin Link', href: 'https://linkedin.com' }
              ].map((soc, idx) => {
                const IconComp = soc.icon;
                return (
                  <a
                    key={idx}
                    href={soc.href}
                    target="_blank"
                    rel="noreferrer"
                    className="w-10 h-10 rounded-xl bg-slate-900 border border-white/5 hover:border-amber-400/40 text-slate-300 hover:text-amber-400 flex items-center justify-center transition-all duration-150 shadow"
                    aria-label={soc.label}
                  >
                    <IconComp size={16} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Col 2: Services Quick list links (2.5 cols) */}
          <div className="lg:col-span-2.5 space-y-4">
            <h5 className="text-xs font-bold uppercase tracking-widest text-amber-400 pb-1.5 border-b border-white/5">Core Services</h5>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-400">
              {SERVICES_DATA.slice(0, 6).map((srv) => (
                <li key={srv.id}>
                  <a href="#services" className="hover:text-white hover:translate-x-0.5 transition-all inline-block">
                    {srv.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Quick Navigation links (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h5 className="text-xs font-bold uppercase tracking-widest text-amber-400 pb-1.5 border-b border-white/5">Navigation</h5>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-400">
              {[
                { name: 'Home Deck', href: '#home' },
                { name: 'About Agency', href: '#about' },
                { name: 'Tours Catalog', href: '#packages' },
                { name: 'Wanderlust Feed', href: '#gallery' },
                { name: 'Travel Journals', href: '#blogs' },
                { name: 'Contact desk', href: '#contact' }
              ].map((nav, idx) => (
                <li key={idx}>
                  <a href={nav.href} className="hover:text-white hover:translate-x-0.5 transition-all inline-block">
                    {nav.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Newsletter Box (3.5 cols) */}
          <div className="lg:col-span-3.5 space-y-4 bg-slate-900/40 p-6 rounded-2xl border border-white/5">
            <h5 className="text-xs font-bold uppercase tracking-widest text-amber-400">Join Travel Club</h5>
            <p className="text-slate-400 text-xs leading-relaxed">
              Unlock exclusive members-only airline discounts, flash resort slots, and urgent Schengen visa checklist changes directly to email.
            </p>

            {subscribed ? (
              <div className="p-3.5 bg-amber-500/10 border border-amber-400/20 text-amber-400 rounded-xl text-xs flex items-start space-x-2">
                <Check size={16} className="shrink-0 mt-0.5 animate-bounce" />
                <p><strong>Subscribed!</strong> Check your terminal for welcoming custom packages shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex space-x-2 pt-1">
                <div className="relative flex-1">
                  <span className="absolute left-3.5 top-3 text-slate-500">
                    <Mail size={14} />
                  </span>
                  <input
                    type="email"
                    placeholder="mail@domain.com"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full text-slate-900 placeholder:text-slate-400 text-xs bg-white rounded-xl pl-9 pr-3 py-3 focus:outline-none focus:ring-1 focus:ring-amber-500"
                    id="newsletter-email"
                  />
                </div>
                <button
                  type="submit"
                  className="px-3.5 py-3 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold transition-transform active:scale-95 flex items-center justify-center shrink-0 cursor-pointer"
                  id="newsletter-subscribe"
                  aria-label="Subscribe to newsletter"
                >
                  <Send size={14} />
                </button>
              </form>
            )}

            <div className="flex items-center space-x-1.5 pt-1 text-[11px] text-slate-500">
              <ShieldCheck size={12} className="text-emerald-500" />
              <span>Zero clutter. Cancel subscription instantly.</span>
            </div>
          </div>

        </div>

        {/* Lower copyright bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-slate-500 text-xs gap-4">
          <p>© {new Date().getFullYear()} MR Tours & Travels. All Rights Reserved. Crafted with absolute design precision.</p>
          
          <div className="flex items-center space-x-6">
            <a href="#about" className="hover:text-slate-300">Privacy Charter</a>
            <a href="#about" className="hover:text-slate-300">Booking Terms</a>
            
            {/* Scroll-to-top button */}
            <button
              onClick={handleScrollToTop}
              className="w-10 h-10 rounded-xl bg-slate-900 border border-white/5 hover:border-amber-400/30 text-slate-400 hover:text-amber-400 flex items-center justify-center transition-all cursor-pointer shadow-md"
              id="footer-scroll-top"
              aria-label="Scroll back to top"
            >
              <ArrowUp size={16} className="stroke-[2.5]" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
