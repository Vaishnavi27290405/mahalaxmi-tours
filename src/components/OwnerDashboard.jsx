import React, { useState, useEffect, useRef } from 'react';
import { 
  Lock, Unlock, KeyRound, ShieldAlert, DollarSign, Wrench, TrendingUp, 
  PlusCircle, Trash2, Edit3, Download, Send, CheckCircle, FileText, 
  Calendar, Phone, User, MapPin, Receipt, RefreshCw, Car, ChevronDown
} from 'lucide-react';
import html2canvas from 'html2canvas';

export default function OwnerDashboard({ t, onBackToHome }) {
  // Password State
  const MASTER_PASSWORD = "Avinash7711";
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passInput, setPassInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Tab State inside Dashboard
  const [activeTab, setActiveTab] = useState('summary'); // 'summary' | 'maintenance' | 'tours' | 'invoice'

  // Maintenance Records (Initial demo data + localStorage)
  const defaultMaintenance = [
    { id: 'M-101', date: '2026-11-10', category: 'सर्व्हिसिंग आणि ऑइल चेंज', amount: 3800, notes: 'Castrol 0W-20 Full Synthetic Oil + Filter replacement' },
    { id: 'M-102', date: '2026-10-25', category: 'गाडी वॉशिंग आणि क्लिनिंग', amount: 650, notes: 'Full Interior Foam Detailing & Underbody Wash' },
    { id: 'M-103', date: '2026-09-18', category: 'नवीन टायर / पंक्चर', amount: 8400, notes: 'Bridgestone Front Tyres x 2 + Wheel Alignment' },
    { id: 'M-104', date: '2026-08-05', category: 'इन्शुरन्स / पासिंग / कर', amount: 14500, notes: 'Annual Comprehensive Zero-Dep Insurance Renewal' },
  ];

  const [maintenanceList, setMaintenanceList] = useState(() => {
    const saved = localStorage.getItem('mahalaxmi_maintenance');
    return saved ? JSON.parse(saved) : defaultMaintenance;
  });

  // Tour Records
  const defaultTours = [
    { id: 'TR-101', date: '2026-11-20', route: 'Satara to Pune Airport Drop', customer: 'Suresh Patil', income: 4200, fuelExpense: 1400, toll: 180, notes: 'One-way drop' },
    { id: 'TR-102', date: '2026-11-15', route: 'Satara - Mahabaleshwar - Satara', customer: 'Deepak Shinde', income: 5500, fuelExpense: 1600, toll: 120, notes: 'Family sightseeing 1 day' },
    { id: 'TR-103', date: '2026-11-08', route: 'Satara - Shirdi - Shani Shingnapur', customer: 'Vijay Kadam', income: 14800, fuelExpense: 4800, toll: 650, notes: '2 days pilgrimage round trip' },
    { id: 'TR-104', date: '2026-10-30', route: 'Karad to Mumbai Dadar', customer: 'Amit Jadhav', income: 7800, fuelExpense: 2600, toll: 350, notes: 'One-way trip' },
  ];

  const [toursList, setToursList] = useState(() => {
    const saved = localStorage.getItem('mahalaxmi_tours_income');
    return saved ? JSON.parse(saved) : defaultTours;
  });

  // Customer Inquiries from Booking Form
  const [inquiries, setInquiries] = useState(() => {
    const saved = localStorage.getItem('mahalaxmi_bookings');
    return saved ? JSON.parse(saved) : [];
  });

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('mahalaxmi_maintenance', JSON.stringify(maintenanceList));
  }, [maintenanceList]);

  useEffect(() => {
    localStorage.setItem('mahalaxmi_tours_income', JSON.stringify(toursList));
  }, [toursList]);

  // Dynamic Financial Calculations
  const totalIncome = toursList.reduce((acc, t) => acc + Number(t.income || 0), 0);
  const totalTripExpenses = toursList.reduce((acc, t) => acc + Number(t.fuelExpense || 0) + Number(t.toll || 0), 0);
  const totalMaintenance = maintenanceList.reduce((acc, m) => acc + Number(m.amount || 0), 0);
  const overallTotalExpenses = totalMaintenance + totalTripExpenses;
  const netProfit = totalIncome - overallTotalExpenses;

  // New Maintenance Form State
  const [newMaint, setNewMaint] = useState({
    date: new Date().toISOString().split('T')[0],
    category: 'सर्व्हिसिंग आणि ऑइल चेंज',
    amount: '',
    notes: ''
  });

  // New Tour Form State
  const [newTour, setNewTour] = useState({
    date: new Date().toISOString().split('T')[0],
    route: '',
    customer: '',
    income: '',
    fuelExpense: '',
    toll: '',
    notes: ''
  });

  // Real-time Bill / Invoice Generator State
  const [billData, setBillData] = useState({
    billNo: 'MLT-' + Math.floor(1000 + Math.random() * 9000),
    custName: '',
    custPhone: '',
    tripRoute: 'सातारा ते पुणे विमानतळ',
    travelDate: new Date().toISOString().split('T')[0],
    startKm: '12400',
    endKm: '12680',
    ratePerKm: '14',
    fixedAmount: '',
    driverNight: '0',
    tollParking: '250',
    advancePaid: '1000',
    discount: '0'
  });

  const invoiceRef = useRef(null);
  const [isGeneratingImg, setIsGeneratingImg] = useState(false);

  // Derived Bill Calculation
  const totalKm = Math.max(0, (Number(billData.endKm) || 0) - (Number(billData.startKm) || 0));
  const kmCharges = (Number(billData.fixedAmount) > 0) 
    ? Number(billData.fixedAmount) 
    : (totalKm * (Number(billData.ratePerKm) || 0));
  const subTotal = kmCharges + (Number(billData.driverNight) || 0) + (Number(billData.tollParking) || 0);
  const grandTotal = Math.max(0, subTotal - (Number(billData.discount) || 0));
  const balanceDue = Math.max(0, grandTotal - (Number(billData.advancePaid) || 0));

  // Handle Login Check
  const handleLogin = (e) => {
    e.preventDefault();
    if (passInput.trim() === MASTER_PASSWORD) {
      setIsAuthenticated(true);
      setErrorMsg('');
      sessionStorage.setItem('owner_auth', 'true');
    } else {
      setErrorMsg(t.dashboard.wrongPass);
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setPassInput('');
    sessionStorage.removeItem('owner_auth');
  };

  // Add Maintenance Record
  const handleAddMaintenance = (e) => {
    e.preventDefault();
    if (!newMaint.amount || Number(newMaint.amount) <= 0) {
      alert('कृपया खर्चाची योग्य रक्कम प्रविष्ट करा.');
      return;
    }
    const record = {
      id: 'M-' + Date.now().toString().slice(-4),
      date: newMaint.date,
      category: newMaint.category,
      amount: Number(newMaint.amount),
      notes: newMaint.notes || 'गाडी दुरुस्ती'
    };
    setMaintenanceList([record, ...maintenanceList]);
    setNewMaint({
      date: new Date().toISOString().split('T')[0],
      category: 'सर्व्हिसिंग आणि ऑइल चेंज',
      amount: '',
      notes: ''
    });
  };

  const handleDeleteMaint = (id) => {
    if (window.confirm('हा खर्च रेकॉर्ड डिलीट करायचा आहे का?')) {
      setMaintenanceList(maintenanceList.filter(item => item.id !== id));
    }
  };

  // Add Tour Record
  const handleAddTour = (e) => {
    e.preventDefault();
    if (!newTour.income || Number(newTour.income) <= 0) {
      alert('कृपया ट्रिपचे भाडे (कमाई) प्रविष्ट करा.');
      return;
    }
    const record = {
      id: 'TR-' + Date.now().toString().slice(-4),
      date: newTour.date,
      route: newTour.route || 'Tour Trip',
      customer: newTour.customer || 'Customer',
      income: Number(newTour.income),
      fuelExpense: Number(newTour.fuelExpense || 0),
      toll: Number(newTour.toll || 0),
      notes: newTour.notes || ''
    };
    setToursList([record, ...toursList]);
    setNewTour({
      date: new Date().toISOString().split('T')[0],
      route: '',
      customer: '',
      income: '',
      fuelExpense: '',
      toll: '',
      notes: ''
    });
  };

  const handleDeleteTour = (id) => {
    if (window.confirm('ही ट्रिप डिलीट करायची आहे का?')) {
      setToursList(toursList.filter(item => item.id !== id));
    }
  };

  // Download Invoice as PNG Image
  const handleDownloadInvoiceImage = async () => {
    if (!invoiceRef.current) return;
    setIsGeneratingImg(true);
    try {
      const canvas = await html2canvas(invoiceRef.current, {
        scale: 2,
        backgroundColor: '#090a0f',
        useCORS: true
      });
      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `Mahalaxmi_Tours_Invoice_${billData.custName || 'Bill'}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Invoice image generation failed', err);
      alert('इमेज तयार करताना त्रुटी आली. कृपया पुन्हा प्रयत्न करा.');
    } finally {
      setIsGeneratingImg(false);
    }
  };

  // Send Invoice to Customer via WhatsApp
  const handleSendBillWhatsApp = () => {
    if (!billData.custPhone) {
      alert('कृपया ग्राहकाचा व्हॉट्सॲप नंबर टाका!');
      return;
    }

    const cleanPhone = billData.custPhone.replace(/[^0-9]/g, '');
    const phoneWithCountry = cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone;

    const message = 
`🧾 *महालक्ष्मी टूर्स आणि ट्रॅव्हल्स - प्रवास बिल (Invoice)* 🧾
----------------------------------------
📋 *बिल क्र:* ${billData.billNo}
👤 *ग्राहक:* ${billData.custName || 'सन्माननीय ग्राहक'}
📅 *तारीख:* ${billData.travelDate}
🚘 *गाडी:* मारुती अर्टिगा (MH 11 DN 1077)
🛣️ *मार्ग:* ${billData.tripRoute}
----------------------------------------
📏 *सुरुवात KM:* ${billData.startKm}
📏 *शेवट KM:* ${billData.endKm}
🏎️ *एकूण प्रवास:* ${totalKm} KM
💰 *दर:* ₹${billData.ratePerKm}/KM
💵 *गाडी भाडे:* ₹${kmCharges}
${Number(billData.driverNight) > 0 ? `🌙 *रात्रीचा चालक भत्ता:* ₹${billData.driverNight}\n` : ''}${Number(billData.tollParking) > 0 ? `🎫 *टोल आणि पार्किंग:* ₹${billData.tollParking}\n` : ''}----------------------------------------
💲 *एकूण रक्कम (Grand Total):* ₹${grandTotal}
✅ *जमा ॲडव्हान्स:* ₹${billData.advancePaid || 0}
🔴 *शिल्लक देय रक्कम (Balance Due):* ₹${balanceDue}
----------------------------------------
*Google Pay / PhonePe वर पेमेंट करू शकता.*
महालक्ष्मी टूर्स सोबत प्रवास केल्याबद्दल मनःपूर्वक धन्यवाद! 🙏
📞 संपर्क: 9822973859`;

    const url = `https://wa.me/${phoneWithCountry}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  // If Not Authenticated -> Show Password Screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4 py-16 bg-brand-dark">
        <div className="w-full max-w-md p-8 sm:p-10 rounded-3xl bg-brand-card border border-brand-border shadow-2xl relative overflow-hidden">
          
          <div className="absolute -top-20 -right-20 w-44 h-44 bg-brand-red/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 -left-20 w-44 h-44 bg-brand-blue/20 rounded-full blur-3xl pointer-events-none" />

          <div className="text-center space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-brand-red to-orange-500 mx-auto flex items-center justify-center text-white shadow-lg shadow-red-500/30">
              <KeyRound className="w-8 h-8" />
            </div>
            
            <h2 className="text-2xl font-black text-white">
              {t.dashboard.lockTitle}
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              {t.dashboard.lockSubtitle}
            </p>
          </div>

          <form onSubmit={handleLogin} className="mt-8 space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-300 block mb-1.5">
                मास्टर पासवर्ड (Security PIN)
              </label>
              <input
                type="password"
                value={passInput}
                onChange={(e) => setPassInput(e.target.value)}
                placeholder={t.dashboard.passPlaceholder}
                autoFocus
                className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red transition"
              />
            </div>

            {errorMsg && (
              <div className="p-3 rounded-lg bg-red-500/15 border border-red-500/30 text-xs text-red-300 flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 shrink-0 text-red-400" />
                <span>{errorMsg}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-brand-red to-brand-redHover hover:opacity-95 text-white font-bold text-sm shadow-lg shadow-red-500/30 flex items-center justify-center gap-2 transition"
            >
              <Unlock className="w-4 h-4" />
              <span>{t.dashboard.loginBtn}</span>
            </button>
          </form>

          <div className="mt-6 text-center">
            <button
              onClick={onBackToHome}
              className="text-xs text-slate-400 hover:text-white transition"
            >
              ← मुख्यपृष्ठावर परत जा
            </button>
          </div>

        </div>
      </div>
    );
  }

  // Authenticated Owner View
  return (
    <div className="min-h-screen bg-brand-darker text-slate-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Top Header Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 rounded-2xl bg-brand-card border border-brand-border">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs uppercase font-extrabold text-brand-red tracking-widest">
                Owner Access Granted
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white mt-1">
              {t.dashboard.welcome}
            </h1>
            <p className="text-xs text-slate-400 mt-0.5">
              गाडी क्र: MH 11 DN 1077 (मारुती अर्टिगा) • हिशोब आणि बिलिंग व्यवस्थापन
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onBackToHome}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white transition"
            >
              वेबसाईट पहा
            </button>
            <button
              onClick={handleLogout}
              className="px-4 py-2 rounded-xl bg-red-500/20 hover:bg-red-500/30 text-xs font-bold text-red-300 border border-red-500/30 transition flex items-center gap-1.5"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>{t.dashboard.logout}</span>
            </button>
          </div>
        </div>

        {/* Dashboard Navigation Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-slate-800 pb-3">
          {[
            { id: 'summary', label: '📊 एकूण ताळेबंद (Overview)' },
            { id: 'maintenance', label: '🔧 गाडी मेंटेनन्स खर्च (Maintenance)' },
            { id: 'tours', label: '🚗 ट्रिप व कमाई हिशोब (Tours)' },
            { id: 'invoice', label: '🧾 बिल बनवा (WhatsApp & Image Bill)' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
                activeTab === tab.id
                  ? 'bg-brand-blue text-white shadow-lg shadow-blue-500/20'
                  : 'bg-brand-card text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* TAB 1: OVERVIEW & FINANCIAL SUMMARY */}
        {activeTab === 'summary' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            
            {/* Top 4 Metric Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              
              {/* Total Income */}
              <div className="p-6 rounded-2xl bg-gradient-to-br from-emerald-950/40 via-brand-card to-slate-900 border border-emerald-500/30">
                <div className="flex items-center justify-between text-xs text-emerald-400 font-bold uppercase">
                  <span>{t.dashboard.stats.totalIncome}</span>
                  <DollarSign className="w-4 h-4" />
                </div>
                <div className="mt-3 text-3xl font-black text-white">
                  ₹{totalIncome.toLocaleString('en-IN')}
                </div>
                <div className="mt-2 text-[11px] text-slate-400">
                  {toursList.length} पूर्ण झालेल्या फेऱ्यांमधून
                </div>
              </div>

              {/* Total Maintenance Cost */}
              <div className="p-6 rounded-2xl bg-gradient-to-br from-amber-950/40 via-brand-card to-slate-900 border border-amber-500/30">
                <div className="flex items-center justify-between text-xs text-amber-400 font-bold uppercase">
                  <span>{t.dashboard.stats.totalMaint}</span>
                  <Wrench className="w-4 h-4" />
                </div>
                <div className="mt-3 text-3xl font-black text-amber-300">
                  ₹{totalMaintenance.toLocaleString('en-IN')}
                </div>
                <div className="mt-2 text-[11px] text-slate-400">
                  {maintenanceList.length} दुरुस्ती व सर्व्हिसिंग नोंदी
                </div>
              </div>

              {/* Trip Running Expenses */}
              <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 via-brand-card to-slate-900 border border-slate-700">
                <div className="flex items-center justify-between text-xs text-slate-300 font-bold uppercase">
                  <span>{t.dashboard.stats.totalExpenses}</span>
                  <Receipt className="w-4 h-4 text-brand-red" />
                </div>
                <div className="mt-3 text-3xl font-black text-rose-400">
                  ₹{overallTotalExpenses.toLocaleString('en-IN')}
                </div>
                <div className="mt-2 text-[11px] text-slate-400">
                  मेंटेनन्स (₹{totalMaintenance}) + इंधन/टोल (₹{totalTripExpenses})
                </div>
              </div>

              {/* Net Profit */}
              <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-950/50 via-brand-card to-slate-900 border border-brand-blue/50 shadow-xl shadow-blue-500/10">
                <div className="flex items-center justify-between text-xs text-brand-blueLight font-bold uppercase">
                  <span>{t.dashboard.stats.netProfit}</span>
                  <TrendingUp className="w-4 h-4 text-emerald-400" />
                </div>
                <div className={`mt-3 text-3xl font-black ${netProfit >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                  ₹{netProfit.toLocaleString('en-IN')}
                </div>
                <div className="mt-2 text-[11px] text-slate-400">
                  सर्व खर्च वजा जाता निव्वळ शिल्लक
                </div>
              </div>

            </div>

            {/* Recent Booking Inquiries Table */}
            <div className="p-6 rounded-2xl bg-brand-card border border-brand-border space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-white">
                    वेबसाईटवरून आलेल्या ताज्या चौकशी व बुकिंग (Website Inquiries)
                  </h3>
                  <p className="text-xs text-slate-400">
                    ग्राहकांनी फॉर्म भरून पाठवलेले संपर्क
                  </p>
                </div>
                <span className="text-xs bg-brand-blue/20 text-brand-blueLight px-2.5 py-1 rounded font-bold">
                  {inquiries.length} नोंदी
                </span>
              </div>

              {inquiries.length === 0 ? (
                <div className="text-center py-8 text-slate-400 text-xs">
                  अद्याप वेबसाईटवरून नवीन चौकशी आलेली नाही. चाचणीसाठी बुकिंग फॉर्म भरून पहा.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-slate-300">
                    <thead className="bg-slate-900/80 text-slate-400 uppercase text-[10px] font-bold">
                      <tr>
                        <th className="p-3">तारीख</th>
                        <th className="p-3">ग्राहकाचे नाव</th>
                        <th className="p-3">मोबाईल</th>
                        <th className="p-3">पिकअप → ड्रॉप</th>
                        <th className="p-3">प्रवासी</th>
                        <th className="p-3">कृती (Action)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                      {inquiries.map((inq, idx) => (
                        <tr key={idx} className="hover:bg-slate-900/40">
                          <td className="p-3 font-medium text-slate-400">{inq.date || inq.timestamp}</td>
                          <td className="p-3 font-bold text-white">{inq.name}</td>
                          <td className="p-3 text-brand-blueLight font-semibold">{inq.phone}</td>
                          <td className="p-3">{inq.pickup} → {inq.drop}</td>
                          <td className="p-3">{inq.passengers}</td>
                          <td className="p-3">
                            <a
                              href={`https://wa.me/91${inq.phone.replace(/[^0-9]/g, '')}`}
                              target="_blank"
                              rel="noreferrer"
                              className="px-2.5 py-1 rounded bg-[#25D366] text-white font-bold hover:opacity-90 inline-block"
                            >
                              WhatsApp
                            </a>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

          </div>
        )}

        {/* TAB 2: MAINTENANCE EXPENSES MANAGEMENT */}
        {activeTab === 'maintenance' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in fade-in duration-200">
            
            {/* Left: Add New Expense Form */}
            <div className="lg:col-span-5 p-6 rounded-2xl bg-brand-card border border-brand-border space-y-5">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <PlusCircle className="w-5 h-5 text-brand-red" />
                  {t.dashboard.addMaintTitle}
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  गाडीचा ऑइल, टायर, वॉशिंग किंवा दुरुस्ती खर्च येथे नोंदवा.
                </p>
              </div>

              <form onSubmit={handleAddMaintenance} className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1">
                    {t.dashboard.maintForm.date}
                  </label>
                  <input
                    type="date"
                    value={newMaint.date}
                    onChange={(e) => setNewMaint({ ...newMaint, date: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs [color-scheme:dark]"
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1">
                    {t.dashboard.maintForm.category}
                  </label>
                  <select
                    value={newMaint.category}
                    onChange={(e) => setNewMaint({ ...newMaint, category: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs"
                  >
                    {t.dashboard.maintForm.categories.map((c, i) => (
                      <option key={i} value={c} className="bg-slate-900 text-white">{c}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1">
                    {t.dashboard.maintForm.amount}
                  </label>
                  <input
                    type="number"
                    value={newMaint.amount}
                    onChange={(e) => setNewMaint({ ...newMaint, amount: e.target.value })}
                    placeholder="उदा. 3500"
                    required
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1">
                    {t.dashboard.maintForm.notes}
                  </label>
                  <textarea
                    rows="2"
                    value={newMaint.notes}
                    onChange={(e) => setNewMaint({ ...newMaint, notes: e.target.value })}
                    placeholder={t.dashboard.maintForm.notesPlaceholder}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-brand-red to-orange-600 text-white font-bold text-xs shadow-lg shadow-red-500/20 hover:opacity-95 transition"
                >
                  {t.dashboard.maintForm.addBtn}
                </button>
              </form>
            </div>

            {/* Right: Cumulative Maintenance List */}
            <div className="lg:col-span-7 p-6 rounded-2xl bg-brand-card border border-brand-border space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-white">
                    {t.dashboard.maintListTitle}
                  </h3>
                  <p className="text-xs text-amber-400 font-bold">
                    एकूण मेंटेनन्स खर्च: ₹{totalMaintenance.toLocaleString('en-IN')}
                  </p>
                </div>
                <span className="text-xs bg-slate-800 text-slate-300 px-3 py-1 rounded-full">
                  {maintenanceList.length} नोंदी
                </span>
              </div>

              {maintenanceList.length === 0 ? (
                <p className="text-center py-10 text-xs text-slate-400">{t.dashboard.noMaint}</p>
              ) : (
                <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
                  {maintenanceList.map((m) => (
                    <div
                      key={m.id}
                      className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 flex items-start justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-white">{m.category}</span>
                          <span className="text-[10px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded">
                            {m.date}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400">{m.notes}</p>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <span className="text-sm font-black text-amber-400">
                          ₹{Number(m.amount).toLocaleString('en-IN')}
                        </span>
                        <button
                          onClick={() => handleDeleteMaint(m.id)}
                          className="p-1.5 rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-500/10 transition"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        )}

        {/* TAB 3: TOURS & EARNINGS MANAGEMENT */}
        {activeTab === 'tours' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in fade-in duration-200">
            
            {/* Left: Add Tour */}
            <div className="lg:col-span-5 p-6 rounded-2xl bg-brand-card border border-brand-border space-y-5">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Car className="w-5 h-5 text-brand-blueLight" />
                  नवीन फेरीची कमाई आणि खर्च नोंदवा
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  प्रत्येक ट्रिपचे मिळालेले भाडे आणि झालेला डिझेल/टोल खर्च.
                </p>
              </div>

              <form onSubmit={handleAddTour} className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-slate-300 block mb-1">तारीख</label>
                    <input
                      type="date"
                      value={newTour.date}
                      onChange={(e) => setNewTour({ ...newTour, date: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs [color-scheme:dark]"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-300 block mb-1">ग्राहकाचे नाव</label>
                    <input
                      type="text"
                      value={newTour.customer}
                      onChange={(e) => setNewTour({ ...newTour, customer: e.target.value })}
                      placeholder="उदा. राहुल पवार"
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1">प्रवास मार्ग (Route)</label>
                  <input
                    type="text"
                    value={newTour.route}
                    onChange={(e) => setNewTour({ ...newTour, route: e.target.value })}
                    placeholder="उदा. सातारा - पुणे विमानतळ - सातारा"
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs"
                    required
                  />
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="text-xs font-bold text-emerald-400 block mb-1">भाडे कमाई (₹)</label>
                    <input
                      type="number"
                      value={newTour.income}
                      onChange={(e) => setNewTour({ ...newTour, income: e.target.value })}
                      placeholder="4500"
                      required
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-300 block mb-1">डिझेल खर्च (₹)</label>
                    <input
                      type="number"
                      value={newTour.fuelExpense}
                      onChange={(e) => setNewTour({ ...newTour, fuelExpense: e.target.value })}
                      placeholder="1500"
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-300 block mb-1">टोल खर्च (₹)</label>
                    <input
                      type="number"
                      value={newTour.toll}
                      onChange={(e) => setNewTour({ ...newTour, toll: e.target.value })}
                      placeholder="200"
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1">टिप्पणी / तपशील</label>
                  <input
                    type="text"
                    value={newTour.notes}
                    onChange={(e) => setNewTour({ ...newTour, notes: e.target.value })}
                    placeholder="उदा. राउंड ट्रिप, रात्री उशिरा आगमन"
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-brand-blue to-indigo-600 text-white font-bold text-xs shadow-lg shadow-blue-500/20 hover:opacity-95 transition"
                >
                  ट्रिप रेकॉर्ड जोडा
                </button>
              </form>
            </div>

            {/* Right: Tours List */}
            <div className="lg:col-span-7 p-6 rounded-2xl bg-brand-card border border-brand-border space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-white">पूर्ण झालेल्या फेऱ्यांची यादी</h3>
                  <p className="text-xs text-emerald-400 font-bold">
                    एकूण कमाई: ₹{totalIncome.toLocaleString('en-IN')} | इंधन/टोल खर्च: ₹{totalTripExpenses.toLocaleString('en-IN')}
                  </p>
                </div>
                <span className="text-xs bg-slate-800 text-slate-300 px-3 py-1 rounded-full">
                  {toursList.length} फेऱ्या
                </span>
              </div>

              <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
                {toursList.map((t) => (
                  <div
                    key={t.id}
                    className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 flex items-start justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-white">{t.route}</span>
                        <span className="text-[10px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded">
                          {t.date}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-1">
                        ग्राहक: <span className="text-slate-200 font-semibold">{t.customer}</span> {t.notes ? `• ${t.notes}` : ''}
                      </p>
                      <div className="text-[11px] text-slate-400 mt-1 flex gap-3">
                        <span>इंधन: ₹{t.fuelExpense}</span>
                        <span>टोल: ₹{t.toll}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <div className="text-right">
                        <span className="text-sm font-black text-emerald-400 block">
                          ₹{Number(t.income).toLocaleString('en-IN')}
                        </span>
                        <span className="text-[10px] text-slate-500">कमाई</span>
                      </div>
                      <button
                        onClick={() => handleDeleteTour(t.id)}
                        className="p-1.5 rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-500/10 transition"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* TAB 4: INSTANT BILL / INVOICE GENERATOR */}
        {activeTab === 'invoice' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-2xl font-black text-white">
                {t.dashboard.billGenTitle}
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                {t.dashboard.billGenSubtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Form to enter trip data */}
              <div className="lg:col-span-5 p-6 rounded-2xl bg-brand-card border border-brand-border space-y-4">
                <h3 className="text-sm font-bold text-white border-b border-slate-800 pb-2">
                  बिलाचा तपशील प्रविष्ट करा (Invoice Data)
                </h3>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-slate-300 block mb-1">{t.dashboard.bill.custName}</label>
                    <input
                      type="text"
                      value={billData.custName}
                      onChange={(e) => setBillData({ ...billData, custName: e.target.value })}
                      placeholder="उदा. राहुल पाटील"
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-300 block mb-1">{t.dashboard.bill.custPhone}</label>
                    <input
                      type="tel"
                      value={billData.custPhone}
                      onChange={(e) => setBillData({ ...billData, custPhone: e.target.value })}
                      placeholder="98XXXXXXXX"
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-slate-300 block mb-1">{t.dashboard.bill.tripRoute}</label>
                    <input
                      type="text"
                      value={billData.tripRoute}
                      onChange={(e) => setBillData({ ...billData, tripRoute: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-300 block mb-1">{t.dashboard.bill.travelDate}</label>
                    <input
                      type="date"
                      value={billData.travelDate}
                      onChange={(e) => setBillData({ ...billData, travelDate: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs [color-scheme:dark]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="text-xs font-bold text-slate-300 block mb-1">Start KM</label>
                    <input
                      type="number"
                      value={billData.startKm}
                      onChange={(e) => setBillData({ ...billData, startKm: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-300 block mb-1">End KM</label>
                    <input
                      type="number"
                      value={billData.endKm}
                      onChange={(e) => setBillData({ ...billData, endKm: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-300 block mb-1">दर (₹/KM)</label>
                    <input
                      type="number"
                      value={billData.ratePerKm}
                      onChange={(e) => setBillData({ ...billData, ratePerKm: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="text-xs font-bold text-slate-300 block mb-1">रात्री भत्ता (₹)</label>
                    <input
                      type="number"
                      value={billData.driverNight}
                      onChange={(e) => setBillData({ ...billData, driverNight: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-300 block mb-1">टोल / पार्किंग (₹)</label>
                    <input
                      type="number"
                      value={billData.tollParking}
                      onChange={(e) => setBillData({ ...billData, tollParking: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-emerald-400 block mb-1">ॲडव्हान्स जमा (₹)</label>
                    <input
                      type="number"
                      value={billData.advancePaid}
                      onChange={(e) => setBillData({ ...billData, advancePaid: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs"
                    />
                  </div>
                </div>

                {/* Action Buttons for Bill */}
                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={handleDownloadInvoiceImage}
                    disabled={isGeneratingImg}
                    className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-brand-blue to-indigo-600 hover:opacity-95 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20 transition disabled:opacity-50"
                  >
                    <Download className="w-4 h-4" />
                    <span>{isGeneratingImg ? 'इमेज डाऊनलोड होत आहे...' : t.dashboard.bill.downloadImage}</span>
                  </button>

                  <button
                    onClick={handleSendBillWhatsApp}
                    className="flex-1 py-3 px-4 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 transition"
                  >
                    <Send className="w-4 h-4" />
                    <span>{t.dashboard.bill.sendWhatsApp}</span>
                  </button>
                </div>
              </div>

              {/* Real-time Rendered Crisp Bill Preview (Used by html2canvas for PNG export!) */}
              <div className="lg:col-span-7 flex flex-col items-center">
                <div 
                  ref={invoiceRef}
                  className="w-full max-w-lg bg-[#0e111a] text-slate-100 p-6 sm:p-8 rounded-3xl border-2 border-slate-700 shadow-2xl space-y-6"
                >
                  {/* Bill Header */}
                  <div className="border-b border-slate-700 pb-5 flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg bg-brand-red flex items-center justify-center text-white font-black text-xs">
                          ML
                        </div>
                        <h2 className="text-xl font-black text-white">महालक्ष्मी टूर्स</h2>
                      </div>
                      <p className="text-[11px] text-slate-400 mt-1">कार रेंटल आणि ट्रॅव्हल्स सर्व्हिस, सातारा</p>
                      <p className="text-[11px] text-brand-blueLight font-semibold">मोबाईल: 9822973859</p>
                    </div>

                    <div className="text-right">
                      <span className="inline-block px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-extrabold text-[10px] uppercase tracking-wider">
                        Trip Invoice
                      </span>
                      <p className="text-xs font-mono font-bold text-white mt-1">{billData.billNo}</p>
                      <p className="text-[10px] text-slate-400">{billData.travelDate}</p>
                    </div>
                  </div>

                  {/* Customer & Vehicle Details Bar */}
                  <div className="grid grid-cols-2 gap-4 bg-slate-900/90 p-3.5 rounded-xl border border-slate-800 text-xs">
                    <div>
                      <span className="text-[10px] text-slate-500 uppercase block font-semibold">ग्राहक (Customer)</span>
                      <p className="font-bold text-white">{billData.custName || 'सन्माननीय ग्राहक'}</p>
                      <p className="text-slate-400 text-[11px]">{billData.custPhone || 'मोबाईल क्रमांक'}</p>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 uppercase block font-semibold">गाडी क्रमांक (Vehicle)</span>
                      <p className="font-bold text-white">मारुती अर्टिगा (६+१)</p>
                      <p className="text-emerald-400 text-[11px] font-mono">MH 11 DN 1077</p>
                    </div>
                  </div>

                  {/* Route & KM Breakdown Table */}
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between py-1 border-b border-slate-800 text-slate-400">
                      <span>प्रवास मार्ग (Route):</span>
                      <span className="font-bold text-white text-right">{billData.tripRoute}</span>
                    </div>

                    <div className="grid grid-cols-3 gap-2 py-2 bg-slate-900/50 px-3 rounded-lg text-center">
                      <div>
                        <span className="text-[10px] text-slate-500 block">Start KM</span>
                        <span className="font-mono font-bold text-slate-200">{billData.startKm}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-500 block">End KM</span>
                        <span className="font-mono font-bold text-slate-200">{billData.endKm}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-brand-blueLight block">एकूण प्रवास</span>
                        <span className="font-mono font-bold text-brand-blueLight">{totalKm} KM</span>
                      </div>
                    </div>

                    {/* Financial itemized rows */}
                    <div className="space-y-1.5 pt-2">
                      <div className="flex justify-between text-slate-300">
                        <span>गाडीचे भाडे ({totalKm} KM × ₹{billData.ratePerKm}/KM):</span>
                        <span className="font-mono font-bold">₹{kmCharges}</span>
                      </div>

                      {Number(billData.driverNight) > 0 && (
                        <div className="flex justify-between text-slate-300">
                          <span>रात्रीचा चालक भत्ता (Night Stay):</span>
                          <span className="font-mono font-bold">₹{billData.driverNight}</span>
                        </div>
                      )}

                      {Number(billData.tollParking) > 0 && (
                        <div className="flex justify-between text-slate-300">
                          <span>टोल आणि पार्किंग चार्जेस:</span>
                          <span className="font-mono font-bold">₹{billData.tollParking}</span>
                        </div>
                      )}

                      <div className="flex justify-between text-slate-200 pt-2 border-t border-slate-800 font-bold">
                        <span>एकूण बिल (Grand Total):</span>
                        <span className="font-mono text-emerald-400 text-sm">₹{grandTotal}</span>
                      </div>

                      <div className="flex justify-between text-slate-400 text-xs">
                        <span>जमा ॲडव्हान्स (Advance Paid):</span>
                        <span className="font-mono text-slate-200">- ₹{billData.advancePaid || 0}</span>
                      </div>

                      <div className="flex justify-between p-3 rounded-xl bg-gradient-to-r from-brand-red/20 to-brand-blue/20 border border-brand-red/40 text-sm font-black">
                        <span className="text-white">शिल्लक देय रक्कम (Balance Due):</span>
                        <span className="font-mono text-brand-redLight text-base">₹{balanceDue}</span>
                      </div>
                    </div>
                  </div>

                  {/* Bill Footer & Sign off */}
                  <div className="border-t border-slate-800 pt-4 flex items-center justify-between text-[11px] text-slate-400">
                    <div>
                      <p className="font-bold text-slate-300">महालक्ष्मी टूर्स आणि ट्रॅव्हल्स</p>
                      <p>सातारा - कराड • 9822973859</p>
                      <p className="text-[9px] text-slate-500 mt-0.5">Thank you for traveling with us!</p>
                    </div>

                    <div className="text-right">
                      <div className="w-16 h-16 border border-slate-700 rounded-lg p-1 bg-white/5 flex items-center justify-center mx-auto mb-1">
                        <span className="text-[8px] text-slate-400 text-center font-mono">GPay / PhonePe Accepted</span>
                      </div>
                      <span className="text-[10px] text-emerald-400 font-bold">Authorized Signature</span>
                    </div>
                  </div>

                </div>

                <p className="text-[11px] text-slate-500 mt-3 text-center">
                  💡 टीप: 'Download as PNG Image' वर क्लिक केल्यावर हे बिल इमेज स्वरूपात डाऊनलोड होते.
                </p>
              </div>

            </div>

          </div>
        )}

      </div>
    </div>
  );
}
