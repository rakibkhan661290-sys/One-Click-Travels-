import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FileText, Plane, Hotel, Compass, Map, ShieldCheck, Briefcase, 
  Check, ArrowRight, Sparkles, X, ChevronRight, HelpCircle 
} from 'lucide-react';
import { SERVICES_DATA } from '../data/travelData';
import { ServiceItem } from '../types';

interface ServicesProps {
  onInquireService: (serviceType: string) => void;
}

// Helper to map iconName string to Lucide React component
const iconMap: Record<string, React.ComponentType<{ size: number; className?: string }>> = {
  FileText: FileText,
  PlaneTakeoff: Plane,
  Hotel: Hotel,
  Compass: Compass,
  Map: Map,
  ShieldCheck: ShieldCheck,
  Briefcase: Briefcase,
};

export default function Services({ onInquireService }: ServicesProps) {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  return (
    <section id="services" className="py-20 md:py-28 bg-slate-950 text-white scroll-mt-10 font-sans relative overflow-hidden">
      
      {/* Decorative luxury vector blobs */}
      <div className="absolute top-1/4 -left-64 w-96 h-96 bg-blue-900/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-64 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <span className="text-amber-400 text-xs font-bold uppercase tracking-widest bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full inline-block">
            Our Expertise
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-3 font-sans">
            Tailored Solutions for Modern Travelers
          </h2>
          <div className="h-1 w-20 bg-amber-400 mx-auto mt-4 rounded-full" />
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {SERVICES_DATA.map((service, idx) => {
            const IconComponent = iconMap[service.iconName] || HelpCircle;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                viewport={{ once: true, margin: '-50px' }}
                className="bg-slate-900/60 backdrop-blur-md border border-white/5 rounded-3xl p-6 sm:p-8 hover:border-amber-400/30 hover:bg-slate-900/90 transition-all duration-300 flex flex-col justify-between group h-full relative"
                id={`service-card-${service.id}`}
              >
                {/* Visual Glow Accent */}
                <span className="absolute top-0 right-0 w-24 h-24 bg-amber-400/5 rounded-bl-full group-hover:bg-amber-400/10 transition-colors pointer-events-none" />

                <div>
                  {/* Icon & Title */}
                  <div className="w-14 h-14 rounded-2xl bg-slate-800 border border-white/10 text-amber-400 flex items-center justify-center mb-6 group-hover:scale-105 group-hover:bg-amber-400 group-hover:text-slate-950 transition-all duration-300">
                    <IconComponent size={26} className="stroke-[2]" />
                  </div>

                  <h3 className="text-xl font-bold tracking-tight text-white mb-3 group-hover:text-amber-300 transition-colors">
                    {service.title}
                  </h3>
                  
                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                <div className="space-y-4 pt-4 border-t border-white/5">
                  {/* Features Quick Tick list */}
                  <div className="space-y-2">
                    {service.details.slice(0, 3).map((item, keyIdx) => (
                      <div key={keyIdx} className="flex items-start space-x-2 text-xs text-slate-300">
                        <Check size={14} className="text-amber-400 mt-0.5 shrink-0" />
                        <span className="line-clamp-1">{item}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <button
                      onClick={() => setSelectedService(service)}
                      className="text-xs font-semibold text-slate-300 hover:text-amber-400 flex items-center space-x-1 hover:underline transition-colors cursor-pointer"
                      id={`view-service-details-${service.id}`}
                    >
                      <span>Full Checklist</span>
                      <ChevronRight size={14} />
                    </button>

                    <button
                      onClick={() => onInquireService(service.id)}
                      className="text-xs font-bold uppercase tracking-wider bg-amber-400 hover:bg-amber-500 text-slate-950 px-4 py-2 rounded-xl transition-all duration-150 cursor-pointer flex items-center space-x-1 shadow-md shadow-yellow-500/5 group"
                      id={`inquire-service-${service.id}`}
                    >
                      <span>Inquire</span>
                      <ArrowRight size={12} className="group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>

        {/* Dynamic Details Modal Backdrop */}
        <AnimatePresence>
          {selectedService && (
            <div 
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm"
              id="service-details-modal"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 10 }}
                className="bg-slate-900 border border-white/10 rounded-3xl max-w-xl w-full p-6 sm:p-8 text-white relative shadow-2xl"
              >
                <button
                  onClick={() => setSelectedService(null)}
                  className="absolute top-4 right-4 text-slate-400 hover:text-white p-2 hover:bg-slate-800 rounded-full transition-colors"
                  id="close-service-modal"
                >
                  <X size={18} />
                </button>

                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-amber-400 text-slate-950 flex items-center justify-center">
                    {React.createElement(iconMap[selectedService.iconName] || HelpCircle, { size: 28, className: "stroke-[2.5]" })}
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-amber-400 flex items-center space-x-1">
                      <Sparkles size={12} />
                      <span>Certified Agency Checklist</span>
                    </span>
                    <h3 className="text-2xl font-extrabold tracking-tight mt-0.5">{selectedService.title}</h3>
                  </div>
                </div>

                <p className="text-slate-300 text-sm leading-relaxed mb-6">
                  {selectedService.description}
                </p>

                <div className="space-y-3.5 mb-8">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-amber-300 border-b border-white/5 pb-2">Includes & Core Deliverables</h4>
                  <div className="grid grid-cols-1 gap-2.5">
                    {selectedService.details.map((detail, dIdx) => (
                      <div key={dIdx} className="flex items-start space-x-3 text-sm text-slate-200">
                        <span className="w-5 h-5 rounded-full bg-amber-400/10 border border-amber-400/20 text-amber-400 flex items-center justify-center shrink-0 text-xs font-bold">
                          {dIdx + 1}
                        </span>
                        <p className="leading-tight pt-0.5">{detail}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex space-x-4">
                  <button
                    onClick={() => {
                      const id = selectedService.id;
                      setSelectedService(null);
                      onInquireService(id);
                    }}
                    className="flex-1 bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 font-extrabold text-sm uppercase py-3.5 rounded-xl tracking-wider hover:from-amber-500 hover:to-yellow-600 transition-colors shadow-lg shadow-yellow-500/10 cursor-pointer text-center"
                    id="service-modal-apply"
                  >
                    Proceed with Inquire Inquiry
                  </button>
                  <button
                    onClick={() => setSelectedService(null)}
                    className="px-6 py-3.5 border border-white/10 rounded-xl hover:bg-slate-800 transition-colors font-medium text-sm text-slate-300"
                  >
                    Close
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
