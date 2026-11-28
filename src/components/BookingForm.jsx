import React, { useState } from 'react';
import { Send, CheckCircle2, User, Phone, MapPin, Calendar, Users, MessageSquare, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function BookingForm({ t, onBookingSuccess }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    pickup: '',
    drop: '',
    date: '',
    passengers: '१ ते ४ प्रवासी',
    notes: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.phone || !formData.pickup || !formData.drop || !formData.date) {
      alert('कृपया सर्व आवश्यक माहिती भरा! (Please fill all required fields)');
      return;
    }

    // Trigger celebration confetti
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (err) {
      console.log('Confetti not available', err);
    }

    // Save to localStorage for owner dashboard visibility
    const newBooking = {
      id: 'BK-' + Date.now().toString().slice(-6),
      name: formData.name,
      phone: formData.phone,
      pickup: formData.pickup,
      drop: formData.drop,
      date: formData.date,
      passengers: formData.passengers,
      notes: formData.notes,
      timestamp: new Date().toLocaleString('en-IN'),
      status: 'New Inquiry'
    };

    const existing = JSON.parse(localStorage.getItem('mahalaxmi_bookings') || '[]');
    const updated = [newBooking, ...existing];
    localStorage.setItem('mahalaxmi_bookings', JSON.stringify(updated));

    if (onBookingSuccess) onBookingSuccess(newBooking);

    // Prepare WhatsApp Alert to Owner (Kaka's Number: 9822973859)
    const alertMessage = 
`🔔 *नवीन कार बुकिंग इन्क्वायरी - महालक्ष्मी टूर्स* 🔔
----------------------------------
👤 *ग्राहक:* ${formData.name}
📞 *मोबाईल:* ${formData.phone}
📍 *पिकअप:* ${formData.pickup}
🏁 *ड्रॉप:* ${formData.drop}
📅 *तारीख:* ${formData.date}
👥 *प्रवासी:* ${formData.passengers}
📝 *सूचना:* ${formData.notes || 'काही नाही'}
----------------------------------
*गाडी:* मारुती सुझुकी अर्टिगा (MH 11 DN 1077)`;

    const waUrl = `https://wa.me/919822973859?text=${encodeURIComponent(alertMessage)}`;

    setSubmitted(true);

    // Open WhatsApp in new tab for direct transmission to owner
    setTimeout(() => {
      window.open(waUrl, '_blank');
    }, 600);
  };

  return (
    <section id="booking" className="py-16 sm:py-24 bg-brand-dark relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-blue/15 border border-brand-blue/30 text-brand-blueLight text-xs font-bold uppercase tracking-wider mb-3">
            Easy Online Booking
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            {t.booking.title}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-300">
            {t.booking.subtitle}
          </p>
        </div>

        {/* Card Form */}
        <div className="glass-panel rounded-3xl p-6 sm:p-10 border border-slate-800 shadow-2xl relative overflow-hidden">
          
          <div className="absolute top-0 right-0 w-60 h-60 bg-brand-red/10 rounded-full blur-3xl pointer-events-none" />

          {submitted ? (
            <div className="text-center py-10 space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center border border-emerald-500/40">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold text-white">
                बुकिंग यशस्वीरित्या नोंदवली गेली आहे!
              </h3>
              <p className="text-slate-300 max-w-md mx-auto text-sm leading-relaxed">
                मालकांच्या व्हॉट्सॲपवर तुमच्या बुकिंगचा तपशील पाठवला गेला आहे. आम्ही तुम्हाला काही मिनिटांतच संपर्क करू.
              </p>
              <div className="pt-4 flex justify-center gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      name: '',
                      phone: '',
                      pickup: '',
                      drop: '',
                      date: '',
                      passengers: '१ ते ४ प्रवासी',
                      notes: '',
                    });
                  }}
                  className="px-6 py-2.5 rounded-xl bg-slate-800 text-white text-xs font-bold hover:bg-slate-700 transition"
                >
                  नवीन बुकिंग करा
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Alert notification banner */}
              <div className="p-3.5 rounded-xl bg-brand-blue/10 border border-brand-blue/30 flex items-center gap-2.5 text-xs text-brand-blueLight">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{t.booking.alertNote}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                
                {/* Full Name */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-brand-blueLight" />
                    {t.booking.fullName} *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={t.booking.namePlaceholder}
                    required
                    className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition"
                  />
                </div>

                {/* Mobile Number */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-brand-red" />
                    {t.booking.phone} *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder={t.booking.phonePlaceholder}
                    required
                    className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition"
                  />
                </div>

                {/* Pickup Location */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                    {t.booking.pickup} *
                  </label>
                  <input
                    type="text"
                    name="pickup"
                    value={formData.pickup}
                    onChange={handleChange}
                    placeholder={t.booking.pickupPlaceholder}
                    required
                    className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition"
                  />
                </div>

                {/* Drop Destination */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-amber-400" />
                    {t.booking.drop} *
                  </label>
                  <input
                    type="text"
                    name="drop"
                    value={formData.drop}
                    onChange={handleChange}
                    placeholder={t.booking.dropPlaceholder}
                    required
                    className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition"
                  />
                </div>

                {/* Date */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                    {t.booking.date} *
                  </label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition [color-scheme:dark]"
                  />
                </div>

                {/* Passengers */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-purple-400" />
                    {t.booking.passengers}
                  </label>
                  <select
                    name="passengers"
                    value={formData.passengers}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-700 text-white text-sm focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition"
                  >
                    {t.booking.passengersOpt.map((opt, i) => (
                      <option key={i} value={opt} className="bg-slate-900 text-white">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

              </div>

              {/* Special Notes / Message */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5 text-slate-400" />
                  {t.booking.notes}
                </label>
                <textarea
                  rows="2"
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder={t.booking.notesPlaceholder}
                  className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition"
                ></textarea>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-gradient-to-r from-brand-red via-brand-redHover to-brand-blue hover:opacity-95 text-white font-extrabold text-base shadow-xl shadow-red-600/25 flex items-center justify-center gap-2 transition hover:scale-[1.01] active:scale-95"
              >
                <Send className="w-5 h-5" />
                <span>{t.booking.submitBtn}</span>
              </button>

            </form>
          )}

        </div>

      </div>
    </section>
  );
}
