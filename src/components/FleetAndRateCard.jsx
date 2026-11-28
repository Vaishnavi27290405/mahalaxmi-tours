import React from 'react';
import { Check, Shield, Users, Wind, Music, Package, Sparkles, AlertCircle, PhoneCall, MessageCircle } from 'lucide-react';

export default function FleetAndRateCard({ t, onNavigate }) {
  const whatsappRateQuery = encodeURIComponent(
    `नमस्कार! मला महालक्ष्मी टूर्सच्या अर्टिगा कारचे भाडे आणि दर जाणून घ्यायचे आहेत.`
  );

  return (
    <section id="fleet" className="py-16 sm:py-24 bg-brand-dark relative">
      {/* Decorative gradient lines */}
      <div className="absolute inset-0 bg-[radial-gradient(#1f2433_1px,transparent_1px)] [background-size:24px_24px] opacity-25" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-blue/15 border border-brand-blue/30 text-brand-blueLight text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Fleet & Rates</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            {t.fleet.title}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-300">
            {t.fleet.subtitle}
          </p>
        </div>

        {/* Main Vehicle Showcase Card */}
        <div className="glass-panel rounded-3xl border border-slate-800 p-6 sm:p-10 lg:p-12 shadow-2xl relative overflow-hidden">
          
          {/* Top glowing accent */}
          <div className="absolute -top-24 right-0 w-80 h-80 bg-brand-blue/20 rounded-full blur-[90px] pointer-events-none" />
          <div className="absolute -bottom-24 left-0 w-80 h-80 bg-brand-red/15 rounded-full blur-[90px] pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left: Car Imagery & Highlights */}
            <div className="lg:col-span-6 space-y-6">
              
              <div className="relative rounded-2xl overflow-hidden border border-slate-700/80 group">
                <img
                  src="/images/car3.jpg"
                  alt="Mahalaxmi Tours Maruti Ertiga"
                  className="w-full h-72 sm:h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-darker via-transparent to-transparent opacity-80" />
                
                {/* Overlay Car Name */}
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                  <div>
                    <span className="text-xs font-bold text-brand-red tracking-widest uppercase">
                      {t.fleet.carType}
                    </span>
                    <h3 className="text-2xl font-black text-white">
                      {t.fleet.carName}
                    </h3>
                  </div>
                  <div className="bg-brand-dark/90 border border-slate-700 px-3 py-1 rounded-lg text-xs font-bold text-emerald-400">
                    {t.fleet.carNo}
                  </div>
                </div>
              </div>

              {/* Quick Spec Pills */}
              <div className="grid grid-cols-3 gap-3">
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-center">
                  <Users className="w-5 h-5 text-brand-blueLight mx-auto mb-1" />
                  <span className="text-xs font-bold text-white block">६+१ सीटर</span>
                  <span className="text-[10px] text-slate-400">ऐसपैस जागा</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-center">
                  <Wind className="w-5 h-5 text-cyan-400 mx-auto mb-1" />
                  <span className="text-xs font-bold text-white block">Dual AC</span>
                  <span className="text-[10px] text-slate-400">पुढील व मागील</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-center">
                  <Package className="w-5 h-5 text-amber-400 mx-auto mb-1" />
                  <span className="text-xs font-bold text-white block">कॅरियर</span>
                  <span className="text-[10px] text-slate-400">छतावर कॅरियर</span>
                </div>
              </div>

            </div>

            {/* Right: Features List & Transparent Rate Terms */}
            <div className="lg:col-span-6 space-y-6">
              
              {/* Features List */}
              <div>
                <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-brand-blue" />
                  {t.fleet.featuresTitle}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {t.fleet.features.map((feature, idx) => (
                    <div 
                      key={idx}
                      className="p-3 rounded-xl bg-slate-900/60 border border-slate-800/80 flex items-start gap-2.5 text-xs sm:text-sm text-slate-200"
                    >
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Rate Card & Quote Box */}
              <div className="p-5 rounded-2xl bg-gradient-to-br from-slate-900 via-brand-card to-slate-900 border border-brand-blue/30 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold uppercase px-2.5 py-1 rounded bg-brand-blue/20 text-brand-blueLight border border-brand-blue/40">
                    {t.fleet.rateBadge}
                  </span>
                  <span className="text-xs font-semibold text-slate-400">
                    सुलभ व सोयीस्कर भाडे
                  </span>
                </div>
                
                <p className="text-sm text-slate-300">
                  {t.fleet.rateDesc}
                </p>

                {/* Direct buttons for Rate inquiry */}
                <div className="pt-2 flex flex-wrap gap-3">
                  <a
                    href={`https://wa.me/91${t.contactNo}?text=${whatsappRateQuery}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-w-[150px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-bold transition shadow-md shadow-emerald-700/20"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>व्हॉट्सॲपवर दर विचारा</span>
                  </a>
                  <a
                    href={`tel:${t.contactNo}`}
                    className="flex-1 min-w-[150px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-brand-red hover:bg-brand-redHover text-white text-xs font-bold transition shadow-md shadow-red-700/20"
                  >
                    <PhoneCall className="w-4 h-4" />
                    <span>कॉलवर कोटेशन घ्या</span>
                  </a>
                </div>
              </div>

              {/* Terms & Conditions (Customer Transparent Policy) */}
              <div className="p-4 rounded-xl bg-brand-darker/80 border border-slate-800 text-xs space-y-2">
                <div className="font-bold text-amber-400 flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4" />
                  <span>{t.fleet.termsTitle}</span>
                </div>
                <ul className="space-y-1.5 text-slate-400 list-disc list-inside">
                  {t.fleet.terms.map((term, index) => (
                    <li key={index} className="leading-relaxed">
                      {term}
                    </li>
                  ))}
                </ul>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
