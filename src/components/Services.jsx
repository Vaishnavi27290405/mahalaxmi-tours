import React from 'react';
import { Compass, Plane, HeartHandshake, Repeat, Church, Mountain, ArrowUpRight } from 'lucide-react';

export default function Services({ t, onNavigate }) {
  const serviceIcons = [
    <Compass className="w-6 h-6 text-brand-blueLight" />,
    <Plane className="w-6 h-6 text-sky-400" />,
    <HeartHandshake className="w-6 h-6 text-brand-red" />,
    <Repeat className="w-6 h-6 text-emerald-400" />,
    <Church className="w-6 h-6 text-amber-400" />,
    <Mountain className="w-6 h-6 text-purple-400" />,
  ];

  return (
    <section id="services" className="py-16 sm:py-24 bg-brand-darker relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-red/15 border border-brand-red/30 text-brand-red text-xs font-bold uppercase tracking-wider mb-3">
            Our Offerings
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            {t.services.title}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-400">
            {t.services.subtitle}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.services.items.map((srv, idx) => (
            <div
              key={idx}
              className="group p-6 sm:p-8 rounded-2xl bg-brand-card/90 border border-slate-800/90 hover:border-brand-blue/50 hover:bg-slate-900 transition-all duration-300 relative overflow-hidden shadow-lg flex flex-col justify-between"
            >
              {/* Corner Glow Accent on Hover */}
              <div className="absolute -top-12 -right-12 w-28 h-28 bg-brand-blue/10 rounded-full blur-2xl group-hover:bg-brand-red/20 transition-colors" />

              <div>
                <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-700/80 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  {serviceIcons[idx % serviceIcons.length]}
                </div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-brand-blueLight transition-colors">
                  {srv.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {srv.desc}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-800/80 flex items-center justify-between text-xs font-semibold text-slate-400 group-hover:text-white transition-colors">
                <span>बुकिंग उपलब्ध</span>
                <button
                  onClick={() => onNavigate('booking', t.nav.booking)}
                  className="flex items-center gap-1 text-brand-blueLight group-hover:translate-x-1 transition-transform"
                >
                  <span>Book Ride</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
