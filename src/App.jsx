import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FleetAndRateCard from './components/FleetAndRateCard';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import BookingForm from './components/BookingForm';
import OwnerDashboard from './components/OwnerDashboard';
import FloatingActions from './components/FloatingActions';
import Footer from './components/Footer';
import CarTransition from './components/CarTransition';
import { translations } from './translations';

export default function App() {
  const [lang, setLang] = useState('mr'); // Default Marathi
  const t = translations[lang];

  const [activePage, setActivePage] = useState('home');
  const [isCarTransitioning, setIsCarTransitioning] = useState(false);
  const [transitionTargetName, setTransitionTargetName] = useState('');

  // Handle Page Transition with Horizontal Driving Car Animation
  const handleNavigate = (pageId, label) => {
    if (pageId === activePage) {
      const el = document.getElementById(pageId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    setTransitionTargetName(label || pageId);
    setIsCarTransitioning(true);

    setTimeout(() => {
      setActivePage(pageId);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 450);
  };

  const handleTransitionComplete = () => {
    setIsCarTransitioning(false);
  };

  return (
    <div className="min-h-screen bg-brand-dark text-slate-100 flex flex-col font-sans selection:bg-brand-red selection:text-white">
      
      {/* Horizontal Car Page-Transition Animation Overlay */}
      <CarTransition
        isActive={isCarTransitioning}
        onComplete={handleTransitionComplete}
        destinationName={transitionTargetName}
      />

      {/* Top Header with Dual Language Switcher and Navigation */}
      <Navbar
        lang={lang}
        setLang={setLang}
        t={t}
        activePage={activePage}
        setActivePage={setActivePage}
        onNavigate={handleNavigate}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {activePage === 'dashboard' ? (
          <OwnerDashboard 
            t={t} 
            onBackToHome={() => handleNavigate('home', t.nav.home)} 
          />
        ) : (
          <>
            {/* Hero Section with White Ertiga showcase */}
            <Hero t={t} onNavigate={handleNavigate} />

            {/* Fleet & Rates Section */}
            <FleetAndRateCard t={t} onNavigate={handleNavigate} />

            {/* Services Offered */}
            <Services t={t} onNavigate={handleNavigate} />

            {/* Why Choose Us */}
            <WhyChooseUs t={t} />

            {/* Quick Booking Form */}
            <BookingForm t={t} />
          </>
        )}
      </main>

      {/* Floating Call & WhatsApp Buttons */}
      <FloatingActions contactNo={t.contactNo} />

      {/* Footer */}
      <Footer t={t} onNavigate={handleNavigate} />

    </div>
  );
}
