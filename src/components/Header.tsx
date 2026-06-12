import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Compass } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  onOpenBooking: () => void;
  activeSection: string;
}

export default function Header({ onOpenBooking, activeSection }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About Us', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Tour Packages', href: '#packages' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Blogs', href: '#blogs' },
    { label: 'Contact Us', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled 
            ? 'bg-slate-950/90 backdrop-blur-md border-b border-white/5 py-3 shadow-lg' 
            : 'bg-gradient-to-b from-slate-950/60 to-transparent py-5'
        }`}
        id="main-app-header"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Company Logo Crest */}
          <a 
            href="#home" 
            onClick={(e) => handleLinkClick(e, '#home')}
            className="flex items-center space-x-2.5 group"
            id="logo-link"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 via-yellow-500 to-amber-600 flex items-center justify-center shadow-lg shadow-yellow-500/10 group-hover:scale-105 transition-transform duration-200">
              <Compass className="text-slate-950 stroke-[2.5] w-6 h-6 animate-[spin_10s_linear_infinite]" />
            </div>
            <div>
              <div className="flex items-center">
                <span className="text-xl font-extrabold tracking-tight text-white font-sans mr-1">MR</span>
                <span className="text-amber-400 font-medium text-xs border border-amber-400/30 px-1 rounded uppercase tracking-wider scale-90">LUX</span>
              </div>
              <p className="text-[10px] text-slate-300 uppercase tracking-widest font-mono font-semibold">Tours & Travels</p>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-7" id="desktop-navigation">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`text-sm font-medium tracking-wide transition-colors relative py-1.5 ${
                    isActive 
                      ? 'text-amber-400' 
                      : 'text-slate-200 hover:text-white'
                  }`}
                  id={`nav-link-${link.href.slice(1)}`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span 
                      layoutId="nav-underline" 
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-400 rounded-full" 
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Desktop Call To Action Header Button */}
          <div className="hidden lg:flex items-center">
            <button
              onClick={onOpenBooking}
              className="flex items-center space-x-1.5 bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 text-slate-950 px-5 py-2 rounded-full text-xs font-extrabold uppercase tracking-widest hover:shadow-lg hover:shadow-yellow-500/20 active:scale-95 transition-all duration-150"
              id="header-cta"
            >
              <span>Book Journey</span>
              <ArrowUpRight size={14} className="stroke-[2.5]" />
            </button>
          </div>

          {/* Responsive Mobile Drawer toggler */}
          <div className="flex lg:hidden items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-white hover:text-amber-400 p-1.5 rounded-lg transition-colors duration-150"
              aria-label="Toggle navigation drawer"
              id="mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Drawer Drawer overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 top-[64px] z-30 lg:hidden bg-slate-950 flex flex-col justify-between py-8 px-6 border-t border-white/5 font-sans"
            id="mobile-navigation-overlay"
          >
            <div className="space-y-4">
              <p className="text-[10px] font-bold text-amber-500 uppercase tracking-widest font-mono mb-2">Navigation Deck</p>
              <div className="flex flex-col space-y-4">
                {navLinks.map((link, idx) => {
                  const isActive = activeSection === link.href.slice(1);
                  return (
                    <motion.a
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      key={link.href}
                      href={link.href}
                      onClick={(e) => handleLinkClick(e, link.href)}
                      className={`text-xl font-bold tracking-wide py-2 flex items-center justify-between border-b border-white/5 ${
                        isActive ? 'text-amber-400' : 'text-white hover:text-slate-300'
                      }`}
                      id={`mobile-link-${link.href.slice(1)}`}
                    >
                      <span>{link.label}</span>
                      {isActive && <div className="w-2 h-2 rounded-full bg-amber-400"></div>}
                    </motion.a>
                  );
                })}
              </div>
            </div>

            <div className="space-y-4 pt-6">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">24/7 Hotline Support</p>
              <div className="text-white text-sm font-semibold">
                <p>+880-1700-000000</p>
                <p className="text-slate-400 text-xs font-normal">support@mrtours.com</p>
              </div>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 py-3.5 rounded-xl font-bold uppercase tracking-wider text-sm shadow-xl shadow-yellow-500/10"
                id="mobile-header-cta"
              >
                <span>Book Custom Package</span>
                <ArrowUpRight size={18} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
