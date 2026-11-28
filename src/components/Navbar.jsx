import React, { useState } from 'react';
import { Phone, Shield, Menu, X, Car, Lock, Globe } from 'lucide-react';

export default function Navbar({ lang, setLang, t, activePage, setActivePage, onNavigate }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: t.nav.home },
    { id: 'fleet', label: t.nav.fleet },
    { id: 'services', label: t.nav.services },
    { id: 'whyUs', label: t.nav.whyUs },
    { id: 'booking', label: t.nav.booking },
  ];

  const handleNav = (id, label) => {
    setMobileMenuOpen(false);
    onNavigate(id, label);
  };

  return (
    <header className="sticky top-0 z-40 bg-brand-dark/90 backdrop-blur-md border-b border-brand-border">
      {/* Top Banner with Contact & Language Toggle */}
      <div className="bg-gradient-to-r from-brand-card via-brand-dark to-brand-card border-b border-slate-800/80 px-4 py-1.5 text-xs">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          {/* Left: Location & Contact */}
          <div className="flex items-center gap-4 text-slate-300">
            <span className="flex items-center gap-1.5 font-medium">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              {t.location}
            </span>
            <span className="hidden sm:inline text-slate-600">|</span>
            <a 
              href={`tel:${t.contactNo}`} 
              className="flex items-center gap-1 text-brand-blueLight hover:text-white font-semibold transition"
            >
              <Phone className="w-3.5 h-3.5 text-brand-red" />
              {t.contactDisplay}
            </a>
          </div>

          {/* Right: Dual-Sided Language Switcher Toggle */}
          <div className="flex items-center gap-2">
            <span className="text-[11px] text-slate-400 hidden xs:inline flex items-center gap-1">
              <Globe className="w-3 h-3 text-brand-blue" />
              भाषा / Lang:
            </span>
            {/* Dual button pill toggle */}
            <div className="inline-flex items-center p-0.5 rounded-full bg-brand-border border border-slate-700">
              <button
                type="button"
                onClick={() => setLang('mr')}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all duration-200 ${
                  lang === 'mr'
                    ? 'bg-gradient-to-r from-brand-red to-orange-500 text-white shadow-md shadow-red-500/30'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                मराठी
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all duration-200 ${
                  lang === 'en'
                    ? 'bg-gradient-to-r from-brand-blue to-indigo-600 text-white shadow-md shadow-blue-500/30'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                English
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo & Brand */}
          <div 
            onClick={() => handleNav('home', t.nav.home)}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-tr from-brand-blue via-brand-dark to-brand-red p-0.5 shadow-lg shadow-brand-blue/20 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-brand-dark rounded-[10px] flex items-center justify-center">
                <Car className="w-6 h-6 text-brand-red group-hover:text-brand-blueLight transition-colors" />
              </div>
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-black tracking-tight text-white flex items-center gap-1.5">
                <span>{t.brandName.split(' ')[0]}</span>
                <span className="text-brand-blueLight">{t.brandName.split(' ')[1] || ''}</span>
              </div>
              <p className="text-[10px] sm:text-xs text-slate-400 font-medium tracking-wide">
                {t.brandSubtitle}
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNav(item.id, item.label)}
                className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                  activePage === item.id
                    ? 'text-white bg-slate-800/80 border border-brand-blue/40 shadow-sm'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/40'
                }`}
              >
                {item.label}
              </button>
            ))}

            {/* Owner Protected Dashboard Tab */}
            <button
              onClick={() => handleNav('dashboard', t.nav.dashboard)}
              className={`ml-2 px-3.5 py-2 rounded-lg text-sm font-bold flex items-center gap-1.5 transition-all duration-200 ${
                activePage === 'dashboard'
                  ? 'bg-brand-red text-white shadow-lg shadow-red-500/30'
                  : 'text-amber-400 bg-amber-500/10 border border-amber-500/30 hover:bg-amber-500/20'
              }`}
            >
              <Lock className="w-3.5 h-3.5" />
              {t.nav.dashboard}
            </button>
          </nav>

          {/* Action Button: Call Now */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={`tel:${t.contactNo}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-brand-red to-brand-redHover text-white text-sm font-bold shadow-lg shadow-red-500/25 hover:shadow-red-500/40 hover:scale-[1.02] active:scale-95 transition-all"
            >
              <Phone className="w-4 h-4 animate-bounce" />
              <span>{t.hero.callNow}</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => handleNav('dashboard', t.nav.dashboard)}
              className="p-2 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/30"
              title={t.nav.dashboard}
            >
              <Lock className="w-4 h-4" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-slate-800 text-slate-300 hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-brand-card/95 border-b border-brand-border px-4 py-4 space-y-2 backdrop-blur-xl animate-in slide-in-from-top-4 duration-200">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNav(item.id, item.label)}
              className={`w-full text-left px-4 py-3 rounded-xl text-base font-semibold transition ${
                activePage === item.id
                  ? 'bg-brand-blue text-white shadow-md'
                  : 'text-slate-200 hover:bg-slate-800'
              }`}
            >
              {item.label}
            </button>
          ))}
          
          <button
            onClick={() => handleNav('dashboard', t.nav.dashboard)}
            className="w-full text-left px-4 py-3 rounded-xl text-base font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30 flex items-center justify-between"
          >
            <span className="flex items-center gap-2">
              <Lock className="w-4 h-4" />
              {t.nav.dashboard}
            </span>
            <span className="text-xs bg-amber-500/20 px-2 py-0.5 rounded text-amber-200">Password Locked</span>
          </button>

          <div className="pt-2 flex flex-col gap-2">
            <a
              href={`tel:${t.contactNo}`}
              className="w-full py-3 rounded-xl bg-brand-red text-white text-center font-bold flex items-center justify-center gap-2 shadow-lg shadow-red-500/30"
            >
              <Phone className="w-4 h-4" />
              {t.hero.callNow} ({t.contactDisplay})
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
