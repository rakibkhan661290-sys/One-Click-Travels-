import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Users, FileText, ChevronRight, Check, Send, Sparkles } from 'lucide-react';
import { TourPackage, BookingRequest } from '../types';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPackage?: TourPackage | null;
  onBookingSuccess: (booking: BookingRequest) => void;
}

export default function BookingModal({ isOpen, onClose, selectedPackage, onBookingSuccess }: BookingModalProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    travelDate: '',
    guestsCount: 1,
    serviceType: selectedPackage ? 'holiday' : 'visa',
    specialRequests: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validateStep1 = () => {
    const errs: Record<string, string> = {};
    if (!formData.fullName.trim()) errs.fullName = 'Full Name is required';
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) errs.email = 'Valid Email is required';
    if (!formData.phone.trim()) errs.phone = 'Phone number is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateStep2 = () => {
    const errs: Record<string, string> = {};
    if (!formData.travelDate) errs.travelDate = 'Target travel/processing date is required';
    if (formData.guestsCount < 1) errs.guestsCount = 'Must have at least 1 traveler';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => {
    if (step === 1) {
      if (validateStep1()) setStep(2);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 2) {
      if (!validateStep2()) return;
    }

    setIsSubmitting(true);
    // Simulate API request
    setTimeout(() => {
      const newBooking: BookingRequest = {
        id: 'BR' + Math.floor(1000 + Math.random() * 9000),
        packageName: selectedPackage ? selectedPackage.title : undefined,
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        travelDate: formData.travelDate,
        guestsCount: Number(formData.guestsCount),
        serviceType: selectedPackage ? selectedPackage.category : formData.serviceType,
        specialRequests: formData.specialRequests,
        status: 'pending'
      };

      setIsSubmitting(false);
      setIsSuccess(true);
      onBookingSuccess(newBooking);
    }, 1500);
  };

  const handleReset = () => {
    setStep(1);
    setIsSuccess(false);
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      travelDate: '',
      guestsCount: 1,
      serviceType: selectedPackage ? 'holiday' : 'visa',
      specialRequests: ''
    });
    setErrors({});
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm" id="booking-modal-overlay">
        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="bg-white rounded-3xl overflow-hidden shadow-2xl border border-amber-500/20 w-full max-w-2xl relative"
          id="booking-modal-container"
        >
          {/* Close button */}
          <button
            onClick={handleReset}
            className="absolute top-4 right-4 text-slate-400 hover:text-slate-800 p-2 hover:bg-slate-100 rounded-full transition-colors duration-150 z-10"
            id="close-booking-modal"
          >
            <X size={20} />
          </button>

          {/* Left Side Highlight Band */}
          <div className="bg-slate-950 bg-gradient-to-r from-slate-900 to-blue-950 px-6 py-8 text-white">
            <div className="flex items-center space-x-2 text-amber-400 text-xs font-bold uppercase tracking-widest mb-2">
              <Sparkles size={16} />
              <span>Premium Travel Service Portal</span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold font-sans">
              {selectedPackage ? `Book: ${selectedPackage.title}` : 'Custom Itinerary Coordinator'}
            </h3>
            <p className="text-sm text-slate-300 mt-1">
              {selectedPackage 
                ? `Destination: ${selectedPackage.destination} • Starting at $${selectedPackage.price}/person` 
                : 'Share your requirements and let our specialized team process visas, airfare & bookings.'}
            </p>
          </div>

          {/* Progress Indicators */}
          {!isSuccess && (
            <div className="flex border-b border-slate-100 text-xs font-semibold text-slate-400">
              <div className={`flex-1 py-3 text-center border-b-2 transition-colors duration-200 ${step === 1 ? 'border-amber-500 text-amber-500 bg-amber-50/20' : 'border-transparent text-slate-500'}`}>
                1. Explorer Details
              </div>
              <div className={`flex-1 py-3 text-center border-b-2 transition-colors duration-200 ${step === 2 ? 'border-amber-500 text-amber-500 bg-amber-50/20' : 'border-transparent text-slate-400'}`}>
                2. Travel Preferences
              </div>
            </div>
          )}

          {/* Form Content */}
          <div className="p-6 md:p-8">
            <AnimatePresence mode="wait">
              {isSuccess ? (
                <motion.div
                  key="success-form"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8"
                  id="booking-success-container"
                >
                  <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4 text-white shadow-lg">
                    <Check size={32} className="stroke-[3]" />
                  </div>
                  <h4 className="text-2xl font-bold text-slate-950">Grand Itinerary Requested!</h4>
                  <p className="text-sm text-slate-500 mt-2 max-w-md mx-auto">
                    Thank you, <span className="font-semibold text-slate-800">{formData.fullName}</span>. 
                    Our relationship officer has received your custom travel request. You have been assigned reservation ticket <span className="font-mono text-amber-600 font-bold">MR-{1000 + Math.floor(Math.random() * 9000)}</span>.
                  </p>
                  <div className="mt-6 p-4 rounded-2xl bg-amber-50 border border-amber-200 text-left text-xs text-slate-700 space-y-1.5 font-sans">
                    <p><strong>Service Type:</strong> {selectedPackage ? selectedPackage.category.toUpperCase() : formData.serviceType.toUpperCase()}</p>
                    {selectedPackage && <p><strong>Chosen Tour:</strong> {selectedPackage.title}</p>}
                    <p><strong>Primary Contact:</strong> {formData.phone} | {formData.email}</p>
                    <p><strong>Date Specified:</strong> {formData.travelDate} | {formData.guestsCount} Explorer(s)</p>
                  </div>
                  <button
                    onClick={handleReset}
                    className="mt-6 px-6 py-2.5 rounded-xl bg-slate-950 text-amber-400 font-medium text-sm hover:bg-slate-900 transition-colors duration-150"
                    id="finish-booking"
                  >
                    Return to Explorer Panel
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-slate-800">
                  {step === 1 && (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      className="space-y-4"
                    >
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Full Name</label>
                        <input
                          type="text"
                          className={`w-full text-sm border ${errors.fullName ? 'border-red-500' : 'border-slate-200'} rounded-xl px-4 py-2.5 focus:outline-none focus:border-amber-500 bg-slate-50`}
                          placeholder="Your official legal name"
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          id="booking-fullname"
                        />
                        {errors.fullName && <p className="text-red-500 text-[11px] mt-1">{errors.fullName}</p>}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Email Address</label>
                          <input
                            type="email"
                            className={`w-full text-sm border ${errors.email ? 'border-red-500' : 'border-slate-200'} rounded-xl px-4 py-2.5 focus:outline-none focus:border-amber-500 bg-slate-50`}
                            placeholder="mail@domain.com"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            id="booking-email"
                          />
                          {errors.email && <p className="text-red-500 text-[11px] mt-1">{errors.email}</p>}
                        </div>

                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Phone Number</label>
                          <input
                            type="tel"
                            className={`w-full text-sm border ${errors.phone ? 'border-red-500' : 'border-slate-200'} rounded-xl px-4 py-2.5 focus:outline-none focus:border-amber-500 bg-slate-50`}
                            placeholder="+880 17XX XXXXXX"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            id="booking-phone"
                          />
                          {errors.phone && <p className="text-red-500 text-[11px] mt-1">{errors.phone}</p>}
                        </div>
                      </div>

                      <div className="flex justify-end pt-4">
                        <button
                          type="button"
                          onClick={handleNext}
                          className="flex items-center space-x-2 bg-slate-950 text-amber-400 hover:bg-slate-900 transition-colors duration-150 px-6 py-2.5 rounded-xl text-sm font-semibold shadow-md"
                          id="booking-step1-next"
                        >
                          <span>Step 2: Preferences</span>
                          <ChevronRight size={16} />
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      className="space-y-4"
                    >
                      {!selectedPackage && (
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Select Service Required</label>
                          <select
                            className="w-full text-sm border border-slate-200 rounded-xl px-4 py-2.5 focus:outline-none focus:border-amber-500 bg-slate-50 cursor-pointer"
                            value={formData.serviceType}
                            onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                            id="booking-servicetype"
                          >
                            <option value="visa">Visa Processing (Schengen, UK, USA, Gulf, Asia)</option>
                            <option value="flights">Flight Ticket Booking</option>
                            <option value="hotels">Luxury Hotel Reservation</option>
                            <option value="umrah">Umrah Packages</option>
                            <option value="holiday">Holiday Packages</option>
                            <option value="corporate">Corporate Solutions</option>
                          </select>
                        </div>
                      )}

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                            <Calendar size={14} className="text-amber-500" />
                            <span>Preferred Travel Date</span>
                          </label>
                          <input
                            type="date"
                            className={`w-full text-sm border ${errors.travelDate ? 'border-red-500' : 'border-slate-200'} rounded-xl px-4 py-2.5 focus:outline-none focus:border-amber-500 bg-slate-50`}
                            value={formData.travelDate}
                            onChange={(e) => setFormData({ ...formData, travelDate: e.target.value })}
                            id="booking-traveldate"
                          />
                          {errors.travelDate && <p className="text-red-500 text-[11px] mt-1">{errors.travelDate}</p>}
                        </div>

                        <div>
                          <label className="flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                            <Users size={14} className="text-amber-500" />
                            <span>Total Guest Count</span>
                          </label>
                          <input
                            type="number"
                            min="1"
                            max="50"
                            className="w-full text-sm border border-slate-200 rounded-xl px-4 py-2.5 focus:outline-none focus:border-amber-500 bg-slate-50"
                            value={formData.guestsCount}
                            onChange={(e) => setFormData({ ...formData, guestsCount: Math.max(1, Number(e.target.value)) })}
                            id="booking-guests"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Special Requirements & Travel Ambitions</label>
                        <textarea
                          rows={3}
                          className="w-full text-sm border border-slate-200 rounded-xl px-4 py-2.5 focus:outline-none focus:border-amber-500 bg-slate-50 resize-none"
                          placeholder="E.g., Twin beds, dietary needs, customized budget parameters, historical sightseeing desires..."
                          value={formData.specialRequests}
                          onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                          id="booking-specialrequests"
                        />
                      </div>

                      <div className="flex justify-between pt-4 border-t border-slate-100">
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="text-slate-500 hover:text-slate-800 text-sm font-semibold px-4 py-2"
                          id="booking-step2-back"
                        >
                          Back to Step 1
                        </button>

                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="flex items-center space-x-2 bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 font-bold px-6 py-2.5 rounded-xl text-sm hover:from-amber-600 hover:to-yellow-600 transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
                          id="booking-submit"
                        >
                          {isSubmitting ? (
                            <>
                              <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></div>
                              <span>Coordinating...</span>
                            </>
                          ) : (
                            <>
                              <Send size={16} />
                              <span>Submit Booking Plan</span>
                            </>
                          )}
                        </button>
                      </div>
                    </motion.div>
                  )}
                </form>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
