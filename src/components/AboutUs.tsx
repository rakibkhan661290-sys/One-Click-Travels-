import React from 'react';
import { motion } from 'motion/react';
import { Shield, Sparkles, Clock, Globe, Compass, Target, Eye } from 'lucide-react';
import { TEAM_MEMBERS } from '../data/travelData';

export default function AboutUs() {
  const benefits = [
    {
      icon: Shield,
      title: 'Certified Authority',
      description: 'Fully registered and compliance-certified travel agent. Your security and peace of mind are guaranteed.',
      color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25'
    },
    {
      icon: Sparkles,
      title: 'Bespoke Luxuries',
      description: 'We negotiate contracts directly with top hotels and tour guides. Enjoy exclusive star-level treatment.',
      color: 'bg-amber-500/10 text-amber-400 border-amber-500/25'
    },
    {
      icon: Clock,
      title: '24/7 Active Concierge',
      description: 'Never feel lost! Our representatives are active 24 hours daily on phone and WhatsApp to resolve requests.',
      color: 'bg-blue-500/10 text-blue-400 border-blue-500/25'
    },
    {
      icon: Globe,
      title: 'Multinational Reach',
      description: 'Connected directly to major global GDS flight terminals and local inbound travel networks on five continents.',
      color: 'bg-purple-500/10 text-purple-400 border-purple-500/25'
    }
  ];

  return (
    <section id="about" className="py-20 md:py-28 bg-white text-slate-900 scroll-mt-10 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <span className="text-amber-600 text-xs font-bold uppercase tracking-widest bg-amber-50 border border-amber-200/50 px-3.5 py-1.5 rounded-full inline-block">
            Who We Are
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-3 text-slate-950 font-sans">
            Crafting Legacy Travel Experiences
          </h2>
          <div className="h-1 w-20 bg-amber-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Introduction & Video/Image Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-slate-950">
              Your Complete Travel Coordinator Since 2014
            </h3>
            <p className="text-slate-600 leading-relaxed text-sm">
              At <strong>MR Tours & Travels</strong>, we believe traveling is not just visiting places but weaving unforgettable spiritual and sensory memories. Originally founded as a specialized ticketing agency, we have matured into a multi-divisional premium agency handling elite corporate logistics, visa strategies, and luxury tour packages.
            </p>
            <p className="text-slate-600 leading-relaxed text-sm">
              Our strong relationship networks with foreign embassies, global air terminals, and top five-star hotel alliances allow us to provide stress-free, seamless booking passages that digital aggregators simply cannot match. From individual wanderlust seekers to large corporate MICE groups and spiritual Umrah pilgrims, we cater to every travel preference.
            </p>

            <blockquote className="border-l-4 border-amber-500 pl-4 py-1 italic text-slate-700 bg-amber-50/50 rounded-r-xl pr-2 text-sm">
              "We don’t just book tickets; we hand-deliver premium global passages built on security, luxury, and absolute transparency."
              <cite className="block text-xs font-bold text-slate-800 uppercase not-italic mt-2">— Mustafizur Rahman, Founder</cite>
            </blockquote>
          </div>

          {/* Visual showcase card */}
          <div className="relative rounded-3xl overflow-hidden shadow-2xl h-[400px]" id="about-image-card">
            <img
              src="https://images.unsplash.com/photo-1488085061387-422e29b40080?auto=format&fit=crop&w=1000&q=80"
              alt="MR Tours Global Traveler"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <p className="text-xs font-bold uppercase tracking-wider text-amber-400">Pristine Destinations</p>
              <h4 className="text-lg font-bold mt-1">Explore custom trails curated by design experts</h4>
            </div>
          </div>
        </div>

        {/* Mission and Vision section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          <div className="bg-slate-50 border border-slate-100 p-8 rounded-3xl space-y-4 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center shadow-lg shadow-amber-500/10">
              <Target size={24} className="stroke-[2.5]" />
            </div>
            <h4 className="text-xl font-bold text-slate-950">Our Mission</h4>
            <p className="text-slate-600 text-sm leading-relaxed">
              To provide authentic, stress-free, and meticulously integrated premium travel and visa services that maximize customer ease and elevate traveling standard. We commit to transparency, exceptional customer hospitality, and outstanding service.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-100 p-8 rounded-3xl space-y-4 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-2xl bg-slate-950 text-amber-400 flex items-center justify-center shadow-lg shadow-slate-950/10">
              <Eye size={24} className="stroke-[2.5]" />
            </div>
            <h4 className="text-xl font-bold text-slate-950">Our Vision</h4>
            <p className="text-slate-600 text-sm leading-relaxed">
              To be globally recognized as the benchmark of premium quality, reliable counsel, and ethical tourism. We target expanding our service footprint to become the absolute top-tier luxury travel advisor for visa consulting and spiritual expeditions.
            </p>
          </div>
        </div>

        {/* Why Choose Us Cards */}
        <div className="mb-24">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-950">Why Travel With Us?</h3>
            <p className="text-slate-500 text-sm mt-2">Every detail of your travel itinerary is pre-screened and fortified for convenience.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((b, idx) => {
              const Icon = b.icon;
              return (
                <div
                  key={idx}
                  className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center border mb-5 ${b.color}`}>
                      <Icon size={22} className="stroke-[2.5]" />
                    </div>
                    <h5 className="font-extrabold text-slate-950 text-base mb-2">{b.title}</h5>
                    <p className="text-slate-500 text-xs leading-relaxed">{b.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Professional Team Showcase */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-950">Meet Our Travel Architects</h3>
            <p className="text-slate-500 text-sm mt-2">The certified specialists behind your smooth visa processing and luxury tours.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TEAM_MEMBERS.map((member) => (
              <div 
                key={member.id} 
                className="bg-slate-50 border border-slate-100/80 rounded-2xl overflow-hidden group hover:shadow-xl transition-all duration-300"
              >
                <div className="h-64 overflow-hidden relative">
                  <img
                    src={member.avatar}
                    alt={member.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-350"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
                </div>
                <div className="p-6">
                  <h4 className="text-lg font-bold text-slate-950">{member.name}</h4>
                  <p className="text-xs font-bold text-amber-600 uppercase tracking-widest mt-0.5">{member.role}</p>
                  <p className="text-slate-600 text-xs mt-3 leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
