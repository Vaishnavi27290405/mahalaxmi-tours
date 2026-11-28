import React, { useState } from 'react';
import { MessageCircle, Phone, ArrowUp } from 'lucide-react';

export default function FloatingActions({ contactNo }) {
  const [showTooltip, setShowTooltip] = useState(true);

  const whatsappMessage = encodeURIComponent(
    `नमस्कार! मला महालक्ष्मी टूर्सच्या गाडीची चौकशी करायची आहे.`
  );

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 pointer-events-auto">
      
      {/* Scroll to Top button */}
      <button
        onClick={scrollToTop}
        className="w-10 h-10 rounded-full bg-slate-800/80 border border-slate-700 text-slate-300 hover:text-white flex items-center justify-center shadow-lg transition hover:scale-105"
        title="Scroll to Top"
      >
        <ArrowUp className="w-5 h-5" />
      </button>

      {/* Floating Call Button */}
      <a
        href={`tel:${contactNo}`}
        className="w-12 h-12 rounded-full bg-gradient-to-r from-brand-red to-brand-redHover text-white flex items-center justify-center shadow-xl shadow-red-600/40 hover:scale-110 active:scale-95 transition-all"
        title="Call Directly"
      >
        <Phone className="w-6 h-6 animate-pulse" />
      </a>

      {/* Floating WhatsApp Button */}
      <div className="relative group flex items-center">
        {/* Tooltip */}
        {showTooltip && (
          <div className="hidden sm:flex absolute right-16 px-3.5 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs font-bold text-white shadow-xl whitespace-nowrap items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#25D366] animate-ping" />
            <span>काकांशी WhatsApp वर बोला</span>
            <button 
              onClick={() => setShowTooltip(false)}
              className="text-slate-500 hover:text-slate-300 ml-1 text-sm font-normal"
            >
              ×
            </button>
          </div>
        )}

        <a
          href={`https://wa.me/91${contactNo}?text=${whatsappMessage}`}
          target="_blank"
          rel="noopener noreferrer"
          className="relative w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white flex items-center justify-center shadow-2xl shadow-emerald-500/50 hover:scale-110 active:scale-95 transition-all"
          title="Chat on WhatsApp"
        >
          {/* Pulsing ring */}
          <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" />
          <MessageCircle className="w-7 h-7 relative z-10" />
        </a>
      </div>

    </div>
  );
}
