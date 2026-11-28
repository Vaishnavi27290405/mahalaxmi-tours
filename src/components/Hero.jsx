import React, { useState } from 'react';
import { Phone, MessageCircle, ShieldCheck, Star, Award, CheckCircle2, ChevronRight, Navigation } from 'lucide-react';

export default function Hero({ t, onNavigate }) {
  const carImages = [
    { src: '/images/car1.jpg', label: 'Ertiga - Front Night Glow' },
    { src: '/images/car2.jpg', label: 'Ertiga - Ready for Trip' },
    { src: '/images/car3.jpg', label: 'Ertiga - Highway Ready' },
    { src: '/images/car4.jpg', label: 'Ertiga - Clean Front' },
    { src: '/images/car5.jpg', label: 'Ertiga - Premium Condition' },
  ];

  const [activeImgIndex, setActiveImgIndex] = useState(0);

  const whatsappMessage = encodeURIComponent(
    `नमस्कार! मला महालक्ष्मी टूर्सची कार भाड्याने हवी आहे. कृपया दर आणि उपलब्धतेची माहिती द्या.`
  );

  return (
    <section className="relative overflow-hidden pt-8 pb-16 lg:py-20 bg-gradient-to-b from-brand-dark via-brand-darker to-brand-dark">
      {/* Background Decorative Glow Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[350px] bg-brand-blue/15 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute -top-10 right-10 w-96 h-96 bg-brand-red/10 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Heading, Slogan, and CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Top Pill Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-800/80 border border-brand-blue/30 text-xs sm:text-sm font-semibold text-brand-blueLight shadow-sm">
              <span className="w-2 h-2 rounded-full bg-brand-red animate-ping" />
              <span>{t.hero.badge}</span>
            </div>

            {/* Main Catchy Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.15]">
              {t.hero.title.split('!')[0]}
              <span className="block mt-1 gradient-text-blue-red">
                {t.brandName}
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              {t.hero.subtitle}
            </p>

            {/* Rate & Trust Note */}
            <div className="p-3.5 rounded-xl bg-slate-900/90 border border-brand-border flex items-center gap-3 text-xs sm:text-sm text-slate-300">
              <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>{t.hero.rateNote}</span>
            </div>

            {/* Direct Action Buttons: Call Now & Book on WhatsApp */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              
              {/* Call Now Button */}
              <a
                href={`tel:${t.contactNo}`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-7 py-4 rounded-xl bg-gradient-to-r from-brand-red to-brand-redHover text-white text-base font-bold shadow-xl shadow-red-600/30 hover:shadow-red-600/50 hover:scale-[1.02] active:scale-95 transition-all"
              >
                <Phone className="w-5 h-5 animate-pulse" />
                <span>{t.hero.callNow}: {t.contactDisplay}</span>
              </a>

              {/* Book on WhatsApp Button */}
              <a
                href={`https://wa.me/91${t.contactNo}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-7 py-4 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-base font-bold shadow-xl shadow-emerald-600/30 hover:scale-[1.02] active:scale-95 transition-all"
              >
                <MessageCircle className="w-5 h-5" />
                <span>{t.hero.bookWhatsApp}</span>
              </a>
            </div>

            {/* Statistics / Trust Badges */}
            <div className="pt-6 grid grid-cols-3 gap-3 border-t border-slate-800/80">
              <div className="bg-brand-card/60 p-3 rounded-xl border border-slate-800 text-center">
                <div className="text-xl sm:text-2xl font-black text-white">{t.hero.expYears}</div>
                <div className="text-xs text-slate-400 font-medium">{t.hero.expLabel}</div>
              </div>
              <div className="bg-brand-card/60 p-3 rounded-xl border border-slate-800 text-center">
                <div className="text-xl sm:text-2xl font-black text-brand-blueLight">{t.hero.tripsDone}</div>
                <div className="text-xs text-slate-400 font-medium">{t.hero.tripsLabel}</div>
              </div>
              <div className="bg-brand-card/60 p-3 rounded-xl border border-slate-800 text-center">
                <div className="text-xl sm:text-2xl font-black text-brand-red">{t.hero.rating}</div>
                <div className="text-xs text-slate-400 font-medium">{t.hero.ratingLabel}</div>
              </div>
            </div>

          </div>

          {/* Right Column: Real Maruti Ertiga Car Photo Showcase */}
          <div className="lg:col-span-5 relative">
            
            {/* Glowing Backdrop Border */}
            <div className="relative rounded-2xl p-1 bg-gradient-to-tr from-brand-red via-brand-blue to-purple-600 shadow-2xl shadow-blue-900/40">
              
              <div className="relative rounded-[14px] overflow-hidden bg-brand-dark aspect-[4/3] sm:aspect-[16/11]">
                
                {/* Main Photo */}
                <img
                  src={carImages[activeImgIndex].src}
                  alt="Mahalaxmi Tours Ertiga"
                  className="w-full h-full object-cover transition-all duration-500 hover:scale-105"
                />

                {/* Number Plate & Model Badge Tag */}
                <div className="absolute top-3 left-3 bg-brand-dark/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-700/80 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span className="text-xs font-bold text-white tracking-wider">MH 11 DN 1077</span>
                  <span className="text-[10px] bg-brand-blue/30 text-blue-300 font-bold px-1.5 py-0.5 rounded">
                    Ertiga 6+1
                  </span>
                </div>

                {/* Floating "Available Now" Status */}
                <div className="absolute bottom-3 right-3 bg-brand-card/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-700 text-xs font-bold text-slate-200 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>सॅनिटाईझ्ड व सज्ज</span>
                </div>

              </div>

            </div>

            {/* Thumbnail Gallery Switcher */}
            <div className="mt-4 flex items-center justify-between gap-2 overflow-x-auto pb-1">
              {carImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImgIndex(idx)}
                  className={`relative flex-1 min-w-[55px] h-14 rounded-lg overflow-hidden border-2 transition-all ${
                    activeImgIndex === idx
                      ? 'border-brand-red scale-105 shadow-md shadow-red-500/30'
                      : 'border-slate-800 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img.src} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            {/* Quick Inquiry CTA Card Under Car */}
            <div className="mt-4 p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-400 font-medium">कोणत्याही वेळी कॉल करा</p>
                <p className="text-sm font-bold text-white">24/7 पिकअप व ड्रॉप उपलब्ध</p>
              </div>
              <button
                onClick={() => onNavigate('booking', t.nav.booking)}
                className="px-4 py-2 rounded-lg bg-brand-blue hover:bg-brand-blueHover text-white text-xs font-bold flex items-center gap-1 transition"
              >
                <span>{t.nav.booking}</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
