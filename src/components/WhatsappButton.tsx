import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, Send, X, CheckCheck } from 'lucide-react';

export default function WhatsappButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [chatHistory, setChatHistory] = useState<Array<{ sender: 'user' | 'agent'; text: string; time: string }>>([
    {
      sender: 'agent',
      text: 'Greetings! 🌟 Thanks for reaching out to MR Tours & Travels. I am your dedicated travel consultant. How may I coordinate your luxury tour, visa request, or flight ticket today?',
      time: 'Just now'
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    // Show a pulsing preview badge after 4 seconds to catch the user's attention
    const timer = setTimeout(() => {
      if (!isOpen) {
        // Option to trigger notification alert sound or visually
      }
    }, 4000);
    return () => clearTimeout(timer);
  }, [isOpen]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    const userMsg = message;
    setChatHistory((prev) => [...prev, { sender: 'user', text: userMsg, time: 'Just now' }]);
    setMessage('');
    setIsTyping(true);

    // Simulate agent reply
    setTimeout(() => {
      let reply = 'Thank you for your request! One of our travel coordinators will contact you via WhatsApp (+880-1700-000000) or phone within 5 minutes to finalize your booking details. ✈️';
      
      const lower = userMsg.toLowerCase();
      if (lower.includes('visa')) {
        reply = 'Excellent choice! We have a high 98.7% success rate with UK, USA, Schengen, and Asian visas. I have queued your profile for our Senior Visa Strategist, Imran. Can we call you on this number in 5 minutes?';
      } else if (lower.includes('umrah')) {
        reply = 'MashaAllah! Our Spiritual Premium Gold Umrah packages are fully curated. We can provide customizable flights and hotels within 150m of Haram Sharif. Our coordinator Tanzil will message you details directly.';
      } else if (lower.includes('ticket') || lower.includes('flight')) {
        reply = 'Our GDS terminal offers direct wholesale rates. Please share your departure city, destination, and target dates. We will send you the best flight tickets layout immediately!';
      } else if (lower.includes('price') || lower.includes('cost') || lower.includes('discount')) {
        reply = 'We offer exciting direct rates on all properties and itineraries. Let me connect you directly to our sales lead desk to reserve your exclusive discount code.';
      }

      setChatHistory((prev) => [...prev, { sender: 'agent', text: reply, time: 'Just now' }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans" id="whatsapp-widget">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.9 }}
            className="mb-4 w-80 md:w-96 rounded-2xl bg-white shadow-2xl border border-amber-100 overflow-hidden flex flex-col"
          >
            {/* Custom Luxury Blue Card Header */}
            <div className="bg-slate-900 bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 p-4 text-white flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-yellow-600 flex items-center justify-center font-bold text-slate-900">
                    MR
                  </div>
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>
                </div>
                <div>
                  <h4 className="font-semibold text-sm tracking-wide text-amber-400">MR Live Concierge</h4>
                  <p className="text-xs text-slate-300">Typically replies within 2 mins</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-slate-300 hover:text-white transition-colors duration-150 p-1 hover:bg-white/10 rounded-full"
                aria-label="Close Whatsapp chat"
                id="close-whatsapp"
              >
                <X size={18} />
              </button>
            </div>

            {/* Chat Body */}
            <div className="flex-1 p-4 bg-slate-50 max-h-80 overflow-y-auto space-y-3 scrollbar-thin scrollbar-thumb-slate-200">
              {chatHistory.map((msg, idx) => (
                <div 
                  key={idx} 
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div 
                    className={`max-w-[85%] rounded-2xl p-3 text-sm shadow-sm ${
                      msg.sender === 'user' 
                        ? 'bg-blue-900 text-white rounded-tr-none' 
                        : 'bg-white text-slate-800 border border-slate-100 rounded-tl-none'
                    }`}
                  >
                    <p className="leading-relaxed">{msg.text}</p>
                    <div className="flex items-center justify-end space-x-1 mt-1 text-[10px] opacity-75">
                      <span>{msg.time}</span>
                      {msg.sender === 'user' && <CheckCheck size={12} className="text-amber-400" />}
                    </div>
                  </div>
                </div>
              ))}
              
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white border border-slate-100 rounded-2xl rounded-tl-none p-3 text-xs text-slate-500 flex space-x-1 items-center">
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></span>
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                  </div>
                </div>
              )}
            </div>

            {/* Input Form */}
            <form onSubmit={handleSendMessage} className="p-3 bg-white border-t border-slate-100 flex items-center space-x-2">
              <input
                type="text"
                placeholder="Ask about visas, flight rates, tours..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="flex-1 text-slate-800 text-sm border border-slate-200 rounded-xl px-4 py-2 focus:outline-none focus:border-amber-500 bg-slate-50"
                id="whatsapp-chat-input"
              />
              <button
                type="submit"
                className="p-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-900 transition-all duration-150"
                id="send-whatsapp-chat"
              >
                <Send size={16} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Pulse Floating Bubble */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white flex items-center justify-center shadow-2xl relative group hover:scale-105 transition-transform duration-200"
        aria-label="Contact via WhatsApp"
        id="whatsapp-bubble"
      >
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500 text-[9px] text-white flex items-center justify-center font-bold">1</span>
        </span>
        
        {/* Hover Tooltip card link code */}
        <span className="absolute right-16 bg-slate-900 text-amber-400 font-medium text-xs py-1.5 px-3 rounded-lg shadow-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none border border-amber-500/20">
          WhatsApp Agent Online
        </span>
        
        <MessageCircle size={28} className="animate-pulse" />
      </button>
    </div>
  );
}
