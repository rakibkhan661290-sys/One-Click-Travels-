import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Mail, Phone, MapPin, Send, MessageSquare, CheckCircle, 
  Clock, Award, HelpCircle, ShieldAlert 
} from 'lucide-react';

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'tours',
    message: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = 'Please provide your full name';
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) {
      errs.email = 'Please enter a valid email address';
    }
    if (!formData.phone.trim()) errs.phone = 'Please provide a contact phone number';
    if (!formData.message.trim()) errs.message = 'Please type your travel request message';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    // Simulate API callback
    setTimeout(() => {
      setSubmitting(false);
      setSuccess(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: 'tours',
        message: ''
      });
      setTimeout(() => setSuccess(false), 6000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-slate-50 text-slate-900 scroll-mt-10 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-amber-600 text-xs font-bold uppercase tracking-widest bg-amber-100/50 border border-amber-200/50 px-3.5 py-1.5 rounded-full inline-block">
            Support Desk
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-3 text-slate-950 font-sans">
            Initiate connection with our team
          </h2>
          <div className="h-1 w-20 bg-amber-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Contact Page Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Coordinates details & Map */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            <div className="bg-slate-950 text-white rounded-3xl p-6 sm:p-8 space-y-6 border border-white/5 shadow-xl relative overflow-hidden">
              {/* Luxury Gold Decoration element */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-amber-400/10 to-transparent rounded-bl-full" />

              <h3 className="text-xl font-bold tracking-tight text-amber-400">Headquarters Coordinates</h3>
              <p className="text-slate-400 text-xs sm:text-sm">We are localized inside the heart of Dhaka’s premium business hub. Step in for personalized visa and luxury travel planning.</p>
              
              <div className="space-y-4 pt-4 border-t border-white/5">
                <div className="flex items-start space-x-3.5">
                  <div className="w-10 h-10 rounded-xl bg-slate-900 border border-white/10 text-amber-400 flex items-center justify-center shrink-0">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400">Office Location</h4>
                    <p className="text-sm font-semibold mt-1 text-white leading-snug">Suite 402, Land View Center (4th Floor), Gulshan 1 Circle, Dhaka-1212, Bangladesh</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <div className="w-10 h-10 rounded-xl bg-slate-900 border border-white/10 text-amber-400 flex items-center justify-center shrink-0">
                    <Phone size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400">Support Hotlines</h4>
                    <p className="text-sm font-semibold mt-1 text-white">+880-1700-000000</p>
                    <p className="text-xs text-slate-400 leading-none mt-0.5">+880-2-9840000 (TEL)</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <div className="w-10 h-10 rounded-xl bg-slate-900 border border-white/10 text-amber-400 flex items-center justify-center shrink-0">
                    <Mail size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400">Electronic Mail Code</h4>
                    <p className="text-sm font-semibold mt-1 text-white">support@mrtours.com</p>
                    <p className="text-xs text-slate-400 leading-none mt-0.5">visadesk@mrtours.com</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <div className="w-10 h-10 rounded-xl bg-slate-900 border border-white/10 text-amber-400 flex items-center justify-center shrink-0">
                    <Clock size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400">Business Hours</h4>
                    <p className="text-sm font-semibold mt-1 text-white">Saturday - Thursday: 10:00 AM - 07:00 PM</p>
                    <p className="text-xs text-amber-400 leading-none mt-1">(Closed on Fridays & National Holidays)</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Google map iframe wrapper */}
            <div className="h-64 sm:h-72 rounded-3xl overflow-hidden border border-slate-100 shadow-md">
              <iframe
                title="MR Tours and Travels map spot"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.9024424301323!2d90.40064291536104!3d23.786523993318023!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c70bb231fcab%3A0xe541da1b8ef03719!2sGulshan%201%2C%20Dhaka!5e0!3m2!1sen!2sbd!4v1655113692336!5m2!1sen!2sbd"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                id="maps-iframe"
              ></iframe>
            </div>
          </div>

          {/* Right Column: Contact submission form */}
          <div className="lg:col-span-7 bg-white border border-slate-100 p-6 sm:p-8 rounded-3xl shadow-lg flex flex-col justify-between">
            <div className="mb-6">
              <h3 className="text-xl font-bold tracking-tight text-slate-950">Inquire Instantly</h3>
              <p className="text-slate-500 text-xs sm:text-sm mt-1">Please provide accurate contact parameters. Our travel coordinators will finalize solutions via call immediately.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <AnimatePresence>
                {success && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="p-4 bg-green-50 border border-green-200 text-green-800 rounded-xl flex items-start space-x-2 text-xs"
                    id="contact-form-success"
                  >
                    <CheckCircle size={18} className="text-green-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold">Inquiry Broadcasted Successfully!</p>
                      <p className="mt-1">Thanks for reaching out. A Senior Advisor has been allocated to review your visa profile / tour parameters. We will phone you shortly.</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Name field */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Full Legal Name</label>
                <input
                  type="text"
                  className={`w-full text-sm border ${errors.name ? 'border-red-500' : 'border-slate-200'} rounded-xl px-4 py-2.5 focus:outline-none focus:border-amber-500 bg-slate-50`}
                  placeholder="Your legal name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  id="contact-input-name"
                />
                {errors.name && <p className="text-red-500 text-[10px] mt-1 flex items-center space-x-1"><ShieldAlert size={10} /> <span>{errors.name}</span></p>}
              </div>

              {/* Dual row template for Email + Phone */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Email Address</label>
                  <input
                    type="email"
                    className={`w-full text-sm border ${errors.email ? 'border-red-500' : 'border-slate-200'} rounded-xl px-4 py-2.5 focus:outline-none focus:border-amber-500 bg-slate-50`}
                    placeholder="explorer@domain.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    id="contact-input-email"
                  />
                  {errors.email && <p className="text-red-500 text-[10px] mt-1 flex items-center space-x-1"><ShieldAlert size={10} /> <span>{errors.email}</span></p>}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Mobile Phone Number</label>
                  <input
                    type="tel"
                    className={`w-full text-sm border ${errors.phone ? 'border-red-500' : 'border-slate-200'} rounded-xl px-4 py-2.5 focus:outline-none focus:border-amber-500 bg-slate-50`}
                    placeholder="+880 17XXXXXXXX"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    id="contact-input-phone"
                  />
                  {errors.phone && <p className="text-red-500 text-[10px] mt-1 flex items-center space-x-1"><ShieldAlert size={10} /> <span>{errors.phone}</span></p>}
                </div>
              </div>

              {/* Subject dropdown selector */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Interest Subject Area</label>
                <select
                  className="w-full text-sm border border-slate-200 rounded-xl px-4 py-2.5 focus:outline-none focus:border-amber-500 bg-slate-50 cursor-pointer"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  id="contact-input-subject"
                >
                  <option value="tours">⛰️ Looking for Tour Package & Guide</option>
                  <option value="visa">✈️ Help applying for Foreign Visa / Embassy papers</option>
                  <option value="flights">🎫 Booking wholesale international air tickets</option>
                  <option value="umrah">🕋 Spiritual Premium Umrah services</option>
                  <option value="corporate">💼 Corporate retreat budget configuration</option>
                </select>
              </div>

              {/* Message field */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Detailed Travel Plans / Visa Queries</label>
                <textarea
                  rows={4}
                  className={`w-full text-sm border ${errors.message ? 'border-red-500' : 'border-slate-200'} rounded-xl px-4 py-2.5 focus:outline-none focus:border-amber-500 bg-slate-50 resize-none`}
                  placeholder="Tell us about passenger count, target dates, destination countries, historical spots you must see..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  id="contact-input-message"
                />
                {errors.message && <p className="text-red-500 text-[10px] mt-1 flex items-center space-x-1"><ShieldAlert size={10} /> <span>{errors.message}</span></p>}
              </div>

              {/* Submit trigger CTA button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full flex items-center justify-center space-x-2 bg-slate-950 hover:bg-slate-900 text-amber-400 hover:text-amber-300 font-extrabold uppercase tracking-widest text-xs py-4 rounded-xl shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  id="contact-submit-btn"
                >
                  {submitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-amber-400 border-t-transparent rounded-full animate-spin"></div>
                      <span>Simulating Connection...</span>
                    </>
                  ) : (
                    <>
                      <Send size={15} />
                      <span>Transmit Message Parameters</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
