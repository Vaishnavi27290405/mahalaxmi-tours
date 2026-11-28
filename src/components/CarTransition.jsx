import React, { useEffect } from 'react';

export default function CarTransition({ isActive, onComplete, destinationName }) {
  useEffect(() => {
    if (isActive) {
      const timer = setTimeout(() => {
        if (onComplete) onComplete();
      }, 1000); // 1s transition
      return () => clearTimeout(timer);
    }
  }, [isActive, onComplete]);

  if (!isActive) return null;

  return (
    <div className="fixed inset-0 z-50 pointer-events-none flex items-center justify-center overflow-hidden bg-brand-darker/60 backdrop-blur-sm transition-opacity duration-300">
      {/* Road strip across the screen */}
      <div className="absolute w-full h-1 bg-gradient-to-r from-transparent via-brand-blue to-transparent top-1/2 -translate-y-1/2 shadow-[0_0_15px_#2563eb]" />
      
      {/* Animated road dashes */}
      <div className="absolute w-full top-1/2 translate-y-3 flex justify-around opacity-40">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="w-12 h-1 bg-yellow-400 rounded-full" />
        ))}
      </div>

      {/* Horizontal Moving Car Container */}
      <div className="absolute left-0 w-full animate-drive-across flex items-center">
        <div className="relative transform -translate-y-6">
          {/* Car Speed Glow Trail */}
          <div className="absolute -left-28 top-5 w-32 h-6 bg-gradient-to-r from-transparent via-brand-red/60 to-brand-blue/80 rounded-full blur-md" />

          {/* Detailed Modern Car SVG */}
          <div className="relative bg-gradient-to-r from-slate-900 to-brand-card p-3 rounded-2xl border border-brand-blue/40 shadow-2xl shadow-blue-500/30 flex items-center gap-3">
            <svg
              className="w-20 h-10 text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.6)]"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              {/* Modern MPV / Ertiga Silhouette */}
              <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.22.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z" />
            </svg>
            
            <div className="pr-3">
              <div className="text-[10px] uppercase font-bold text-brand-red tracking-widest flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-red animate-ping" />
                Mahalaxmi Tours
              </div>
              <div className="text-xs font-bold text-white tracking-wide">
                {destinationName || 'प्रवास सुरू आहे...'}
              </div>
            </div>

            {/* Front Headlight Beam */}
            <div className="absolute -right-24 top-2 w-28 h-10 bg-gradient-to-r from-yellow-200/50 to-transparent clip-triangle blur-[1px] pointer-events-none" />
          </div>
        </div>
      </div>
    </div>
  );
}
