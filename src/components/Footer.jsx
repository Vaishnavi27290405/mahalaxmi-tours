import React from 'react';
import { Phone, MapPin, Mail, Shield, Car, Heart, Lock } from 'lucide-react';

export default function Footer({ t, onNavigate }) {
  return (
    <footer className="bg-brand-darker border-t border-slate-800 text-slate-400 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          
          {/* Col 1: Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-red to-brand-blue flex items-center justify-center text-white">
                <Car className="w-6 h-6" />
              </div>
              <span className="text-xl font-black text-white">{t.brandName}</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              सातारा, कराड आणि संपूर्ण महाराष्ट्रात सुरक्षित, आरामदायी आणि विश्वासार्ह कार रेंटल सेवा. तुमची प्रत्येक फेरी आमच्यासाठी महत्त्वाची आहे.
            </p>
            <div className="text-xs text-slate-300 font-semibold flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>गाडी: मारुती अर्टिगा (MH 11 DN 1077)</span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">
              महत्त्वाच्या लिंक्स
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onNavigate('home', t.nav.home)} className="hover:text-white transition">
                  {t.nav.home}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('fleet', t.nav.fleet)} className="hover:text-white transition">
                  {t.nav.fleet}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('services', t.nav.services)} className="hover:text-white transition">
                  {t.nav.services}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('booking', t.nav.booking)} className="hover:text-white transition">
                  {t.nav.booking}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('dashboard', t.nav.dashboard)} className="hover:text-amber-400 text-amber-400/80 flex items-center gap-1 transition">
                  <Lock className="w-3 h-3" />
                  {t.nav.dashboard}
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Popular Routes */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">
              लोकप्रिय फेऱ्या (Popular Trips)
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-400">
              <li>• सातारा ↔ पुणे विमानतळ पिकअप / ड्रॉप</li>
              <li>• सातारा ↔ मुंबई विमानतळ / दादर</li>
              <li>• महाबळेश्वर, पाचगणी व कास पठार दर्शन</li>
              <li>• अष्टविनायक, शिर्डी व पंढरपूर दर्शन यात्रा</li>
              <li>• कराड ↔ कोल्हापूर महालक्ष्मी दर्शन</li>
            </ul>
          </div>

          {/* Col 4: Contact & Location */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">
              संपर्क माहिती
            </h4>
            <div className="space-y-2.5 text-xs">
              <a 
                href={`tel:${t.contactNo}`}
                className="flex items-center gap-2.5 text-slate-200 hover:text-white font-bold transition"
              >
                <Phone className="w-4 h-4 text-brand-red shrink-0" />
                <span>+91 98229 73859</span>
              </a>
              <div className="flex items-start gap-2.5 text-slate-300">
                <MapPin className="w-4 h-4 text-brand-blueLight shrink-0 mt-0.5" />
                <span>सातारा, कराड व परिसर, महाराष्ट्र - 415001</span>
              </div>
              <div className="pt-2">
                <span className="inline-block px-3 py-1 rounded-full bg-slate-800 text-[10px] text-slate-400 border border-slate-700">
                  24x7 सेवा उपलब्ध • आठवड्याचे सर्व ७ दिवस
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p className="text-slate-500">
            {t.footer.copyright}
          </p>
          <div className="flex items-center gap-2 text-slate-500">
            <span>Designed for Kaka's Mahalaxmi Tours</span>
            <span>•</span>
            <span className="text-brand-blueLight">Vercel Ready</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
