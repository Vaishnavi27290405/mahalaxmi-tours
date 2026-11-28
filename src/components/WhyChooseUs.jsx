import React from 'react';
import { Sparkles, UserCheck, Clock, Receipt, CheckCircle } from 'lucide-react';

export default function WhyChooseUs({ t }) {
  const icons = [
    <Sparkles className="w-8 h-8 text-cyan-400" />,
    <UserCheck className="w-8 h-8 text-brand-blueLight" />,
    <Clock className="w-8 h-8 text-brand-red" />,
    <Receipt className="w-8 h-8 text-emerald-400" />,
  ];

  return (
    <section id="why-us" className="py-16 sm:py-24 bg-brand-dark relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-3">
            Top Quality Guarantee
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            {t.whyUs.title}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-400">
            {t.whyUs.subtitle}
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.whyUs.reasons.map((reason, idx) => (
            <div
              key={idx}
              className="p-6 sm:p-7 rounded-2xl bg-gradient-to-b from-brand-card to-slate-900 border border-slate-800 hover:border-slate-700 hover:-translate-y-1 transition-all duration-300 shadow-xl flex flex-col justify-between"
            >
              <div>
                <div className="w-14 h-14 rounded-2xl bg-slate-950/80 border border-slate-800 flex items-center justify-center mb-6 shadow-inner">
                  {icons[idx]}
                </div>
                <h3 className="text-xl font-bold text-white mb-2.5">
                  {reason.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {reason.desc}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800/60 flex items-center gap-2 text-xs text-slate-400">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                <span>१००% खात्रीशीर सेवा</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
