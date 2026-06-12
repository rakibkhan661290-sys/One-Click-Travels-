import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ClipboardList, Sparkles, Check, Flame, X, Ticket, HelpCircle } from 'lucide-react';

// Reusable Custom UI Components
import Header from './components/Header';
import Hero from './components/Hero';
import AboutUs from './components/AboutUs';
import Services from './components/Services';
import TourPackages from './components/TourPackages';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import BlogSection from './components/BlogSection';
import ContactUs from './components/ContactUs';
import Footer from './components/Footer';
import WhatsappButton from './components/WhatsappButton';
import BookingModal from './components/BookingModal';

// Type references
import { TourPackage, BookingRequest } from './types';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedTour, setSelectedTour] = useState<TourPackage | null>(null);
  const [activeSection, setActiveSection] = useState('home');
  const [sessionBookings, setSessionBookings] = useState<BookingRequest[]>([]);
  const [showReservationsCenter, setShowReservationsCenter] = useState(false);
  const [alertToast, setAlertToast] = useState<string | null>(null);

  // Intersection Observer for highlighting active section in Header navbar
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'services', 'packages', 'gallery', 'blogs', 'contact'];
      const scrollPosition = window.scrollY + 120; // offset for sticky header

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleOpenBooking = () => {
    setSelectedTour(null);
    setIsBookingOpen(true);
  };

  const handleOpenBookingWithPackage = (pkg: TourPackage) => {
    setSelectedTour(pkg);
    setIsBookingOpen(true);
  };

  const handleInquireService = (serviceId: string) => {
    setSelectedTour(null);
    setIsBookingOpen(true);
    // In standard form we preset preferences
  };

  const handleBookingSuccess = (newBooking: BookingRequest) => {
    setSessionBookings((prev) => [newBooking, ...prev]);
    setIsBookingOpen(false);
    
    // Alert Toast notice
    setAlertToast(`Your itinerary ticket MR-${newBooking.id} has been registered!`);
    setTimeout(() => {
      setAlertToast(null);
    }, 6000);

    // Open active session tracker panel to showcase booking lists
    setTimeout(() => {
      setShowReservationsCenter(true);
    }, 1200);
  };

  const handleScrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-800 antialiased selection:bg-amber-400 selection:text-slate-950 overflow-x-hidden font-sans">
      
      {/* 24/7 Sticky Luxury Ribbon (Subtle, non-disturbing header bar) */}
      <div className="bg-slate-950 border-b border-white/5 py-2 text-center text-[11px] font-mono tracking-widest text-slate-300 font-semibold z-45 relative">
        <span className="text-amber-400">⚡ COMPLIMENTARY TRAVEL ADVICE Desk:</span> Call +880-1700-000000 or WhatsApp 
        <span className="ml-2 px-1.5 py-0.5 rounded bg-amber-400 text-slate-950 font-bold ml-1.5 uppercase tracking-normal">98.7% Approved</span>
      </div>

      {/* Main Glass Header */}
      <Header 
        onOpenBooking={handleOpenBooking} 
        activeSection={activeSection} 
      />

      {/* Hero Landing */}
      <Hero 
        onOpenBooking={handleOpenBooking}
        onExplorePackages={() => handleScrollToSection('packages')}
        onContactUs={() => handleScrollToSection('contact')}
      />

      {/* Interactive Floating Reservation Notification Toast */}
      <AnimatePresence>
        {alertToast && (
          <motion.div
            initial={{ opacity: 0, x: 100, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 80, scale: 0.95 }}
            className="fixed top-20 right-6 z-50 bg-slate-900 border border-amber-400/40 text-white rounded-2xl p-4 shadow-2xl flex items-start space-x-3 max-w-sm"
          >
            <div className="w-8 h-8 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center shrink-0">
              <Check size={18} className="stroke-[2.5]" />
            </div>
            <div>
              <p className="text-xs font-bold text-amber-400 uppercase tracking-widest">Reservation Live Status</p>
              <p className="text-slate-200 text-xs mt-1 font-medium leading-relaxed">{alertToast}</p>
            </div>
            <button 
              onClick={() => setAlertToast(null)} 
              className="text-slate-400 hover:text-white p-0.5"
            >
              <X size={14} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Single-Page Layout Sections Continuous Flow */}
      <main id="app-content-body">
        
        {/* Services Showcase Section */}
        <Services onInquireService={handleInquireService} />

        {/* Tour Catalog Packages Section */}
        <TourPackages onOpenBookingWithPackage={handleOpenBookingWithPackage} />

        {/* About Corporate & Team Section */}
        <AboutUs />

        {/* Image Capture Inspiration Gallery */}
        <Gallery />

        {/* Trust Reports Client Stories Section */}
        <Testimonials />

        {/* Expert Advice Blog Journal */}
        <BlogSection />

        {/* Contact Us Hub with Form & Virtual Map */}
        <ContactUs />

      </main>

      {/* Copyright, srv & newsletters Footer */}
      <Footer />

      {/* Live WhatsApp Floating Agent Bubble */}
      <WhatsappButton />

      {/* Booking Master Wizard Modal overlay */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        selectedPackage={selectedTour}
        onBookingSuccess={handleBookingSuccess}
      />

      {/* Client Active Reservation Center Panel Drawer (Reveals only after submitting at least 1 booking) */}
      <AnimatePresence>
        {sessionBookings.length > 0 && (
          <div className="fixed bottom-24 left-6 z-50">
            {/* Quick Badge */}
            <motion.button
              onClick={() => setShowReservationsCenter(!showReservationsCenter)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center space-x-2 bg-slate-950 border border-amber-400 text-amber-400 px-4 py-3 rounded-full shadow-2xl font-bold text-xs uppercase tracking-wider relative group cursor-pointer"
              id="active-reservations-center-badge"
            >
              <ClipboardList size={16} className="text-amber-400 group-hover:rotate-12 transition-transform" />
              <span>Track Reservations ({sessionBookings.length})</span>
              <span className="w-2.5 h-2.5 rounded-full bg-green-500 absolute -top-0.5 -right-0.5 border border-white"></span>
            </motion.button>

            {/* Slider Drawer Sheet */}
            <AnimatePresence>
              {showReservationsCenter && (
                <motion.div
                  initial={{ opacity: 0, y: 30, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 20, scale: 0.95 }}
                  className="absolute bottom-16 left-0 bg-slate-900 border border-white/10 text-white rounded-3xl p-5 shadow-2xl w-80 md:w-96 overflow-hidden flex flex-col font-sans"
                  id="active-reservations-center-sheet"
                >
                  <div className="flex items-center justify-between border-b border-white/5 pb-3">
                    <div className="flex items-center space-x-2">
                      <Ticket size={16} className="text-amber-400 shrink-0" />
                      <h4 className="font-extrabold text-sm uppercase tracking-wider text-amber-400">My Booking Hub</h4>
                    </div>
                    <button 
                      onClick={() => setShowReservationsCenter(false)}
                      className="text-slate-400 hover:text-white p-1"
                    >
                      <X size={16} />
                    </button>
                  </div>

                  <div className="py-2.5 max-h-60 overflow-y-auto space-y-3 mt-3 scrollbar-thin scrollbar-thumb-slate-800">
                    {sessionBookings.map((booking) => (
                      <div 
                        key={booking.id} 
                        className="p-3 rounded-2xl bg-slate-950/80 border border-white/5 space-y-1.5 hover:border-amber-400/20 transition-all text-xs"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono font-bold text-amber-500 bg-amber-400/5 px-2 py-0.5 rounded border border-amber-400/10">
                            MR-{booking.id}
                          </span>
                          <span className="inline-flex items-center space-x-1.5 px-2 py-0.5 rounded-full bg-amber-400/10 text-amber-400 text-[10px] font-bold uppercase tracking-wide">
                            <span className="w-1.5 h-1.5 bg-yellow-400 rounded-full animate-pulse" />
                            <span>Queued</span>
                          </span>
                        </div>

                        <p className="font-extrabold text-slate-200 mt-1 line-clamp-1">
                          {booking.packageName ? `Tour: ${booking.packageName}` : `${booking.serviceType.toUpperCase()} Consultation`}
                        </p>
                        
                        <div className="text-slate-400 text-[11px] grid grid-cols-2 gap-1 pt-1.5 border-t border-white/5">
                          <p><strong>Explorer:</strong> {booking.fullName}</p>
                          <p><strong>Guests:</strong> {booking.guestsCount} Pax</p>
                          <p className="col-span-2"><strong>Target Date:</strong> {booking.travelDate}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/5 flex flex-col gap-2">
                    <p className="text-[10px] text-slate-500 leading-snug">Our Relations lead is actively cross-verifying visa eligibility and hotlines deals for these submissions. We will phone you immediately.</p>
                    <button
                      onClick={() => {
                        setShowReservationsCenter(false);
                        handleScrollToSection('contact');
                      }}
                      className="w-full text-center bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold text-xs py-2 rounded-xl uppercase tracking-wider"
                    >
                      Call Advisor desk
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
