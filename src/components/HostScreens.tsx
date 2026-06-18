import React, { useState } from 'react';
import { ParkingSpot, Booking } from '../types';
import { 
  Building2, Plus, TrendingUp, Star, Users, Calendar, 
  MapPin, Check, PlusCircle, ArrowRight, ArrowLeft, Trash2, 
  ToggleLeft, ToggleRight, DollarSign, CalendarRange, Clock, Lock, ShieldAlert
} from 'lucide-react';

// SCREEN 9: Host Listing Creation Wizard
export function HostListingWizard({ 
  onBack, 
  onPublish 
}: { 
  onBack: () => void; 
  onPublish: (newSpot: ParkingSpot) => void; 
}) {
  const [step, setStep] = useState(1);
  
  // State for Listing Fields
  const [address, setAddress] = useState('112 Market St, San Francisco, CA');
  const [title, setTitle] = useState('Financial District Secure Driveway');
  const [description, setDescription] = useState('A private fenced driveway in the heart of downtown. 2.5m clearance with remote smartphone entry.');
  const [spotType, setSpotType] = useState('Driveway');
  const [selectedSizes, setSelectedSizes] = useState<string[]>(['Compact', 'SUV']);
  const [photos, setPhotos] = useState<string[]>([
    'https://images.unsplash.com/photo-1506521788701-1e13a72be594?auto=format&fit=crop&w=400&q=80',
    'https://images.unsplash.com/photo-1573348722427-f1d6819fdf98?auto=format&fit=crop&w=400&q=80'
  ]);
  const [rateHour, setRateHour] = useState('15');
  const [rateDay, setRateDay] = useState('90');
  const [rateMonth, setRateMonth] = useState('1400');
  const [dynamicPricing, setDynamicPricing] = useState(true);
  const [weeklyAvailability, setWeeklyAvailability] = useState<{ [key: string]: { am: boolean; pm: boolean } }>({
    'Mon': { am: true, pm: true },
    'Tue': { am: true, pm: true },
    'Wed': { am: true, pm: true },
    'Thu': { am: true, pm: true },
    'Fri': { am: true, pm: false },
    'Sat': { am: false, pm: false },
    'Sun': { am: false, pm: false },
  });

  const sizesOptions = ['Compact', 'SUV', 'Van', 'Motorcycle'];

  function handleNext() {
    if (step < 5) {
      setStep(step + 1);
    } else {
      // Create new spot on final step publish
      const createdSpot: ParkingSpot = {
        id: `created-${Math.floor(Math.random() * 1000)}`,
        name: title,
        address: address,
        lat: 52, // centered
        lng: 48, // centered
        distance: 'Local',
        pricePerHour: parseFloat(rateHour) || 10,
        pricePerDay: parseFloat(rateDay) || 70,
        pricePerMonth: parseFloat(rateMonth) || 1200,
        rating: 5.0,
        reviewsCount: 0,
        isCovered: spotType === 'Garage' || spotType === 'Lot',
        hasEVCharging: true,
        hasAccess247: true,
        hasCCTV: true,
        hostName: 'Test Host',
        hostAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80',
        hostResponseRate: '100% response · 1 min',
        images: photos,
        availability: 'available'
      };
      onPublish(createdSpot);
    }
  }

  function toggleAMPM(day: string, slot: 'am' | 'pm') {
    setWeeklyAvailability(prev => ({
      ...prev,
      [day]: {
        ...prev[day],
        [slot]: !prev[day][slot]
      }
    }));
  }

  return (
    <div className="w-full h-full flex flex-col bg-brand-surface text-brand-navy">
      {/* Header */}
      <div className="px-4 pt-12 pb-4 bg-white border-b border-gray-100 flex items-center justify-between shadow-sm shrink-0">
        <button onClick={onBack} className="p-1 hover:bg-gray-100 rounded-lg transition-all text-brand-navy">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <span className="font-display font-bold text-base">Create Spot Listing</span>
        <div className="w-8" />
      </div>

      {/* Step Dots indicator bar top */}
      <div className="bg-white px-4 py-3 border-b border-gray-100 flex items-center justify-between shrink-0">
        <span className="text-[10px] uppercase font-black tracking-widest text-brand-muted font-mono">STEP {step} OF 5</span>
        <div className="flex gap-1.5">
          {[1, 2, 3, 4, 5].map((s) => (
            <div 
              key={s} 
              className={`h-2 rounded-full transition-all duration-300 ${
                s === step ? 'w-6 bg-brand-mint' : s < step ? 'w-2 bg-brand-navy' : 'w-2 bg-gray-200'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Wizard body block */}
      <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-4">
        {step === 1 && (
          <div className="space-y-4 animate-fade-in">
            <h3 className="font-display font-extrabold text-base">Step 1 — Where is your parking space?</h3>
            <div className="space-y-3 bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
              <label className="block text-xs font-bold text-brand-muted uppercase font-mono mb-1">Autocomplete Address Search</label>
              <div className="relative">
                <input 
                  type="text" 
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full bg-brand-surface border border-gray-200 rounded-xl px-3 py-2.5 text-xs font-medium text-brand-navy focus:outline-none focus:ring-1 focus:ring-brand-mint"
                />
                <MapPin className="absolute right-3 top-2.5 w-4 h-4 text-brand-muted" />
              </div>
            </div>

            {/* Mock layout geocode pin preview */}
            <div className="bg-white rounded-2xl p-3 border border-gray-100 shadow-sm space-y-2">
              <span className="text-[10px] font-bold text-brand-muted uppercase font-mono block">Geocoded Location coordinates</span>
              <div className="relative h-40 bg-brand-navy rounded-xl overflow-hidden shadow-inner flex items-center justify-center">
                {/* Micro SVG preview representing geocode location */}
                <svg className="absolute inset-0 w-full h-full opacity-30" xmlns="http://www.w3.org/2000/svg">
                  <path d="M 0 40 L 400 60 C 200 120 150 180 500 200" stroke="#FFF" strokeWidth="2" fill="none" />
                  <line x1="200" y1="0" x2="200" y2="200" stroke="#FFF" strokeWidth="1" strokeDasharray="3,3" />
                  <line x1="0" y1="100" x2="400" y2="100" stroke="#FFF" strokeWidth="1" strokeDasharray="3,3" />
                </svg>
                {/* Centered live pin indicator */}
                <div className="relative text-brand-mint flex flex-col items-center animate-bounce">
                  <MapPin className="w-8 h-8 fill-brand-mint/20 stroke-[2.5]" />
                  <span className="bg-brand-navy border border-brand-mint text-[9px] font-mono px-2 py-0.5 rounded-full text-white -mt-1 font-bold">
                    GPS LOCK
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4 animate-fade-in">
            <h3 className="font-display font-extrabold text-base">Step 2 — Tell us about the space</h3>
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 space-y-4">
              <div>
                <label className="block text-xs font-bold text-brand-muted uppercase font-mono mb-1">Listing Name</label>
                <input 
                  type="text" 
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-brand-surface border border-gray-200 rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-brand-mint text-brand-navy"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-brand-muted uppercase font-mono mb-1">Description</label>
                <textarea 
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-brand-surface border border-gray-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-brand-mint text-brand-navy resize-none"
                />
              </div>

              {/* Segmented type */}
              <div>
                <label className="block text-xs font-bold text-brand-muted uppercase font-mono mb-1">Parking Spot Type</label>
                <div className="grid grid-cols-4 gap-1.5 bg-brand-surface p-1 rounded-xl">
                  {['Driveway', 'Garage', 'Lot', 'Street'].map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setSpotType(t)}
                      className={`py-2 text-[10px] font-bold rounded-lg transition-all ${
                        spotType === t ? 'bg-brand-navy text-white shadow-sm' : 'text-brand-muted'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Multi vehicle chip select */}
              <div>
                <label className="block text-xs font-bold text-brand-muted uppercase font-mono mb-1">Vehicle Size Restrictions</label>
                <div className="flex flex-wrap gap-2">
                  {sizesOptions.map((sz) => {
                    const isSelected = selectedSizes.includes(sz);
                    return (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => {
                          if (isSelected) {
                            setSelectedSizes(selectedSizes.filter(s => s !== sz));
                          } else {
                            setSelectedSizes([...selectedSizes, sz]);
                          }
                        }}
                        className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                          isSelected 
                            ? 'bg-brand-mint text-brand-navy border-brand-mint border' 
                            : 'bg-brand-surface border border-gray-200 text-brand-muted'
                        }`}
                      >
                        {sz}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4 animate-fade-in">
            <h3 className="font-display font-extrabold text-base">Step 3 — Photos Grid</h3>
            <span className="text-xs text-brand-muted block mt-0.5">Upload photos of the entrance and clear clearance. Reorder as desired.</span>

            {/* 2x3 photogrid mockup */}
            <div className="grid grid-cols-3 gap-3">
              {photos.map((ph, idx) => (
                <div key={idx} className="relative aspect-square rounded-xl overflow-hidden bg-gray-150 border group">
                  <img src={ph} alt={`uploaded-${idx}`} className="w-full h-full object-cover" />
                  <button 
                    onClick={() => setPhotos(photos.filter((_, i) => i !== idx))}
                    className="absolute top-1 right-1 bg-brand-red p-1 rounded hover:scale-105 transition-all text-white"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                  <div className="absolute bottom-1 left-1 bg-brand-navy/80 text-white font-mono text-[8px] font-bold px-1.5 py-0.5 rounded">
                    {idx === 0 ? 'Primary' : `Image ${idx + 1}`}
                  </div>
                </div>
              ))}

              {/* Upload mock tile */}
              <button
                type="button"
                onClick={() => {
                  const urlPr = prompt("Enter a mock Unsplash image URL or use this default:", "https://images.unsplash.com/photo-1590674899484-d564fa15889a?auto=format&fit=crop&w=400&q=80");
                  if (urlPr) setPhotos([...photos, urlPr]);
                }}
                className="aspect-square rounded-xl bg-dashed border-2 border-dashed border-gray-200 hover:border-brand-mint text-brand-muted hover:text-brand-mint flex flex-col items-center justify-center text-xs gap-1 transition-all"
              >
                <Plus className="w-5 h-5" />
                <span className="font-bold">Add Photo</span>
              </button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-4 animate-fade-in">
            <h3 className="font-display font-extrabold text-base">Step 4 — Pricing & Dynamic Mode</h3>
            <div className="space-y-4 bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-brand-muted uppercase font-mono mb-1">Hourly ($)</label>
                  <input 
                    type="number" 
                    value={rateHour}
                    onChange={(e) => setRateHour(e.target.value)}
                    className="w-full bg-brand-surface border border-gray-200 rounded-xl px-3 py-2 text-xs text-center font-mono font-bold text-brand-navy"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-brand-muted uppercase font-mono mb-1">Daily ($)</label>
                  <input 
                    type="number" 
                    value={rateDay}
                    onChange={(e) => setRateDay(e.target.value)}
                    className="w-full bg-brand-surface border border-gray-200 rounded-xl px-3 py-2 text-xs text-center font-mono font-bold text-brand-navy"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-brand-muted uppercase font-mono mb-1">Monthly ($)</label>
                  <input 
                    type="number" 
                    value={rateMonth}
                    onChange={(e) => setRateMonth(e.target.value)}
                    className="w-full bg-brand-surface border border-gray-200 rounded-xl px-3 py-2 text-xs text-center font-mono font-bold text-brand-navy"
                  />
                </div>
              </div>

              <hr className="border-gray-100" />

              {/* Dynamic Pricing Toggle */}
              <div className="flex justify-between items-center bg-brand-surface p-3.5 rounded-xl border border-gray-100">
                <div className="min-w-0 pr-2">
                  <h4 className="font-bold text-xs text-brand-navy">Enable Dynamic Pricing</h4>
                  <p className="text-[10px] text-brand-muted mt-0.5">Optimizes hourly rates automatically based on game-days or peak morning commute times.</p>
                </div>

                <button
                  type="button"
                  onClick={() => setDynamicPricing(!dynamicPricing)}
                  className="shrink-0 text-brand-navy transition-all"
                >
                  {dynamicPricing ? (
                    <ToggleRight className="w-10 h-10 text-brand-mint" />
                  ) : (
                    <ToggleLeft className="w-10 h-10 text-gray-300" />
                  )}
                </button>
              </div>
            </div>
          </div>
        )}

        {step === 5 && (
          <div className="space-y-4 animate-fade-in">
            <h3 className="font-display font-extrabold text-base">Step 5 — Calendar Recurring Availability</h3>
            <span className="text-xs text-brand-muted block mt-1">Tap AM/PM blocks to control when drivers can book your driveway week-after-week.</span>

            <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 space-y-3">
              <div className="grid grid-cols-4 font-mono text-[9px] font-bold text-brand-muted text-center border-b pb-1">
                <span>DAY</span>
                <span>AM BLOCK</span>
                <span>PM BLOCK</span>
                <span>STATUS</span>
              </div>

              {Object.keys(weeklyAvailability).map((day) => {
                const config = weeklyAvailability[day];
                return (
                  <div key={day} className="grid grid-cols-4 items-center gap-2 text-xs font-mono font-bold py-1 border-b border-gray-50 last:border-0 text-center">
                    <span className="text-left font-sans font-bold text-brand-navy">{day}</span>
                    <button
                      type="button"
                      onClick={() => toggleAMPM(day, 'am')}
                      className={`py-1 rounded text-[10px] font-bold ${
                        config.am ? 'bg-brand-mint text-brand-navy' : 'bg-gray-100 text-gray-300'
                      }`}
                    >
                      {config.am ? 'Active' : 'Muted'}
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleAMPM(day, 'pm')}
                      className={`py-1 rounded text-[10px] font-bold ${
                        config.pm ? 'bg-brand-mint text-brand-navy' : 'bg-gray-100 text-gray-300'
                      }`}
                    >
                      {config.pm ? 'Active' : 'Muted'}
                    </button>

                    <span className={`text-[9px] ${config.am || config.pm ? 'text-brand-mint' : 'text-brand-red'}`}>
                      {config.am || config.pm ? 'Bookable' : 'Blocked'}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Wizard actions footer */}
      <div className="bg-white border-t border-gray-150 p-4 shadow-xl shrink-0 flex justify-between gap-3 z-10">
        <button
          onClick={() => {
            if (step > 1) {
              setStep(step - 1);
            } else {
              onBack();
            }
          }}
          className="bg-brand-surface text-brand-navy hover:bg-gray-200 border text-xs font-bold py-3.5 px-6 rounded-xl transition-all"
        >
          Back
        </button>

        <button
          onClick={handleNext}
          className="flex-1 bg-brand-navy text-white hover:bg-neutral-800 text-xs font-bold py-3.5 px-6 rounded-xl transition-all flex items-center justify-center gap-2"
        >
          <span>{step === 5 ? 'Publish & List Space' : 'Next Step'}</span>
          <ArrowRight className="w-4 h-4 text-brand-mint" />
        </button>
      </div>
    </div>
  );
}

// SCREEN 10: Host Dashboard
export function HostDashboard({ 
  spots, 
  bookings, 
  onToggleActive, 
  onAddListing, 
  onApproveBooking,
  onDeclineBooking,
  onNavigateTo 
}: {
  spots: ParkingSpot[];
  bookings: Booking[];
  onToggleActive: (id: string, state: boolean) => void;
  onAddListing: () => void;
  onApproveBooking: (id: string) => void;
  onDeclineBooking: (id: string) => void;
  onNavigateTo: (screen: string) => void;
}) {
  return (
    <div className="w-full h-full flex flex-col bg-brand-surface text-brand-navy">
      {/* Header */}
      <div className="px-4 pt-12 pb-3 bg-white border-b border-gray-100 flex items-center justify-between shadow-sm shrink-0">
        <div>
          <span className="text-[9px] uppercase font-bold tracking-widest text-[#00A776] font-mono leading-none">Host Mode</span>
          <h2 className="font-display font-black text-lg text-brand-navy leading-tight mt-0.5">Control Center</h2>
        </div>
        
        <button
          id="add-spot-shortcut-btn"
          onClick={onAddListing}
          className="bg-brand-mint text-brand-navy hover:bg-[#00B486] font-bold text-xs py-2 px-3.5 rounded-xl transition-all flex items-center gap-1.5 active:scale-95 shadow-sm"
        >
          <Plus className="w-4 h-4 text-brand-navy shrink-0" strokeWidth={3} />
          <span>New Spot</span>
        </button>
      </div>

      {/* Host Metrics Scroll Area */}
      <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-4">
        {/* Horizontal Scroll Metrics Row */}
        <div className="flex gap-3 overflow-x-auto no-scrollbar py-1">
          {/* Earnings card */}
          <div className="bg-brand-navy text-white rounded-2xl p-3.5 min-w-[130px] shrink-0 shadow-lg border border-white/5">
            <span className="text-[9px] uppercase font-bold text-brand-muted font-mono tracking-wider block">THIS MONTH</span>
            <span className="text-xl font-black font-mono block text-brand-mint mt-1">$4,820</span>
            <span className="text-[9px] text-[#00C896] block font-mono mt-1">↑ 14% vs May</span>
          </div>

          {/* Active lists */}
          <div className="bg-white text-brand-navy rounded-2xl p-3.5 min-w-[120px] shrink-0 shadow-sm border border-gray-150">
            <span className="text-[9px] uppercase font-bold text-brand-muted font-mono tracking-wider block">ACTIVE SPOTS</span>
            <span className="text-xl font-black font-mono block text-brand-navy mt-1">
              {spots.length}
            </span>
            <span className="text-[9px] text-brand-muted block font-mono mt-1">100% listings active</span>
          </div>

          {/* Reservations */}
          <div className="bg-white text-brand-navy rounded-2xl p-3.5 min-w-[120px] shrink-0 shadow-sm border border-gray-150">
            <span className="text-[9px] uppercase font-bold text-brand-muted font-mono tracking-wider block">RESERVATIONS</span>
            <span className="text-xl font-black font-mono block text-brand-navy mt-1">
              {bookings.length}
            </span>
            <span className="text-[9px] text-brand-mint block font-mono font-bold mt-1">2 upcoming today</span>
          </div>

          {/* Global Rating */}
          <div className="bg-white text-brand-navy rounded-2xl p-3.5 min-w-[125px] shrink-0 shadow-sm border border-gray-150">
            <span className="text-[9px] uppercase font-bold text-brand-muted font-mono tracking-wider block">AVG RATING</span>
            <span className="text-xl font-black font-mono block text-brand-navy mt-1 flex items-center">
              ★ 4.9
            </span>
            <span className="text-[9px] text-brand-muted block font-mono mt-1">Based on 142 reviews</span>
          </div>
        </div>

        {/* SECTION: YOUR MAIN LISTINGS */}
        <div>
          <div className="flex justify-between items-center mb-2.5">
            <h3 className="text-xs uppercase font-extrabold tracking-wider text-brand-muted font-mono">Your Parking Listings</h3>
            <span className="text-xs text-brand-muted font-mono font-medium">{spots.length} spaces registered</span>
          </div>

          <div className="space-y-3">
            {spots.map((spot) => (
              <div 
                key={spot.id} 
                className="bg-white rounded-2xl p-3.5 shadow-sm border border-gray-100 flex gap-3.5 justify-between items-center"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img 
                    src={spot.images[0]} 
                    alt={spot.name} 
                    className="w-12 h-12 object-cover rounded-xl border border-gray-150 shrink-0"
                    referrerPolicy="no-referrer"
                  />
                  <div className="min-w-0">
                    <h4 className="font-bold text-xs text-brand-navy truncate leading-snug">{spot.name}</h4>
                    <p className="text-[10px] text-brand-muted font-mono mt-0.5 truncate">{spot.address}</p>
                    <div className="flex font-mono text-[9px] gap-2 mt-1 text-brand-navy font-bold">
                      <span className="text-brand-mint font-extrabold">${spot.pricePerHour}/hr</span>
                      <span className="text-brand-muted">|</span>
                      <span>2 today bookings</span>
                    </div>
                  </div>
                </div>

                {/* Listing active toggles */}
                <button
                  onClick={() => onToggleActive(spot.id, true)}
                  className="p-1 hover:bg-gray-100 rounded-lg transition-all text-brand-navy shrink-0"
                >
                  <div className="flex flex-col items-center gap-0.5">
                    <ToggleRight className="w-8 h-8 text-brand-mint shrink-0" />
                    <span className="text-[7px] font-mono font-bold uppercase tracking-widest text-[#00C896] leading-none">ACTIVE</span>
                  </div>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION: INCOMING MANUAL APPROVAL FEED */}
        <div>
          <div className="flex justify-between items-center mb-2.5">
            <h3 className="text-xs uppercase font-extrabold tracking-wider text-brand-muted font-mono">Manual Approval requests</h3>
            <span className="text-[10px] bg-brand-amber/15 text-[#E68A00] font-mono px-2 py-0.5 rounded-full font-bold">Action Needed</span>
          </div>

          {/* Chronological card */}
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 space-y-3 text-xs leading-none relative">
            <div className="absolute top-3 right-3 bg-brand-amber text-brand-navy font-mono text-[8px] font-extrabold py-0.5 px-2 rounded-full uppercase">
              10 MINS LIMIT
            </div>

            <div className="flex gap-2.5 items-center">
              <img 
                src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&h=100&q=80" 
                alt="requester" 
                className="w-8 h-8 rounded-full border shrink-0 object-cover"
                referrerPolicy="no-referrer"
              />
              <div>
                <p className="font-bold text-brand-navy text-xs">James Peterson</p>
                <p className="text-[10px] text-brand-muted mt-1 font-medium font-sans">Registered vehicle: Tesla Model 3</p>
              </div>
            </div>

            <div className="bg-brand-surface p-2.5 rounded-xl space-y-1.5 font-mono text-[10px] text-brand-navy">
              <div className="flex justify-between font-medium">
                <span className="text-brand-muted">Target Spot</span>
                <span className="font-bold">Metro Gated Driveway</span>
              </div>
              <div className="flex justify-between font-medium">
                <span className="text-brand-muted">Booking block</span>
                <span className="font-bold">June 18 · 16:00 - 19:00</span>
              </div>
              <div className="flex justify-between font-medium">
                <span className="text-brand-muted">Expected revenue</span>
                <span className="font-bold text-[#00A274]">$36.00</span>
              </div>
            </div>

            {/* Quick Actions approvals */}
            <div className="grid grid-cols-2 gap-2 text-center pt-1">
              <button 
                onClick={() => onDeclineBooking('PK-9804')}
                className="bg-brand-surface hover:bg-brand-red hover:text-white border border-gray-200 hover:border-brand-red text-brand-muted font-bold text-xs py-2 rounded-xl transition-all active:scale-95"
              >
                Decline
              </button>

              <button 
                onClick={() => onApproveBooking('PK-9804')}
                className="bg-brand-mint text-brand-navy hover:bg-[#00B486] font-bold text-xs py-2 rounded-xl transition-all active:scale-95 shadow-sm"
              >
                Approve booking
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// SCREEN 11: Host Availability Calendar (with Slot blocking)
export function HostAvailabilityCalendar() {
  const [selectedDay, setSelectedDay] = useState(18); // Default to June 18
  const [showBottomSheet, setShowBottomSheet] = useState(true);
  const [blockedSlots, setBlockedSlots] = useState<string[]>(['14:00 - 15:00']);

  // June calendar layout grid for availability
  const calendarDays = [
    { num: 15, bookingsCount: 2 },
    { num: 16, bookingsCount: 0 },
    { num: 17, bookingsCount: 1 },
    { num: 18, bookingsCount: 3, isToday: true },
    { num: 19, bookingsCount: 1 },
    { num: 20, bookingsCount: 0 },
    { num: 21, bookingsCount: 2 },
    { num: 22, bookingsCount: 0 },
    { num: 23, bookingsCount: 1 },
    { num: 24, bookingsCount: 1 },
    { num: 25, bookingsCount: 0 },
    { num: 26, bookingsCount: 2 },
    { num: 27, bookingsCount: 0 },
    { num: 28, bookingsCount: 0 },
  ];

  const timeslots = [
    { label: '08:00 - 10:00', booked: true, driver: 'A. Adams' },
    { label: '10:00 - 12:00', booked: true, driver: 'S. Vance' },
    { label: '12:00 - 14:00', booked: false },
    { label: '14:00 - 15:00', booked: false },
    { label: '15:00 - 18:00', booked: true, driver: 'A. Rivera' },
    { label: '18:00 - 20:00', booked: false },
  ];

  function toggleBlockSlot(label: string) {
    if (blockedSlots.includes(label)) {
      setBlockedSlots(blockedSlots.filter(s => s !== label));
    } else {
      setBlockedSlots([...blockedSlots, label]);
    }
  }

  return (
    <div className="w-full h-full flex flex-col bg-brand-surface text-brand-navy relative">
      <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-4 pb-48">
        {/* Header */}
        <div>
          <span className="text-[10px] font-mono font-extrabold uppercase tracking-widest text-[#00A274] block leading-none">Schedule manager</span>
          <h2 className="font-display font-extrabold text-[#111] text-lg leading-tight mt-1">Calendar & Blocks</h2>
        </div>

        {/* Calendar months swipe carousel */}
        <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <button className="text-brand-navy font-bold font-mono text-sm">◀ June</button>
            <span className="font-bold text-sm">June 2026</span>
            <button className="text-brand-navy font-bold font-mono text-sm">July ▶</button>
          </div>

          <div className="grid grid-cols-7 gap-y-3 gap-x-2 text-center text-xs">
            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
              <span key={i} className="text-[10px] text-brand-muted font-black font-mono uppercase">{d}</span>
            ))}

            {calendarDays.map((v) => {
              const isSelected = selectedDay === v.num;
              return (
                <button
                  key={v.num}
                  onClick={() => {
                    setSelectedDay(v.num);
                    setShowBottomSheet(true);
                  }}
                  className={`p-1 rounded-xl font-bold py-2 transition-all relative flex flex-col items-center gap-1 ${
                    isSelected 
                      ? 'bg-brand-navy text-white ring-1 ring-brand-navy' 
                      : 'bg-brand-surface text-brand-navy hover:bg-gray-150'
                  }`}
                >
                  <span className="leading-none text-xs">{v.num}</span>
                  {/* Badge count dot */}
                  {v.bookingsCount > 0 && (
                    <div className="flex gap-0.5 justify-center mt-0.5">
                      {Array.from({ length: Math.min(v.bookingsCount, 3) }).map((_, i) => (
                        <span key={i} className="w-[3.5px] h-[3.5px] rounded-full bg-brand-mint" />
                      ))}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Small legend help box */}
        <div className="flex gap-3 justify-center text-[10px] font-mono font-bold text-brand-muted pt-1">
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-brand-mint" />
            <span>Reserved bookings</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-brand-navy" />
            <span>Active/Current day</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-brand-red" />
            <span>Host blocked times</span>
          </div>
        </div>
      </div>

      {/* Persistent Day Bottom sheet */}
      {showBottomSheet && (
        <div className="absolute bottom-16 inset-x-0 bg-white shadow-2xl border-t border-gray-150 p-4 rounded-t-3xl z-10 animate-slide-up flex flex-col max-h-[50%] overflow-hidden">
          {/* Bottom sheet handle */}
          <div className="w-12 h-1 bg-gray-250 rounded-full mx-auto mb-3 shrink-0" />

          {/* Bottom sheet heading */}
          <div className="flex justify-between items-center mb-3 shrink-0">
            <div>
              <p className="text-[9px] uppercase font-bold text-brand-muted font-mono tracking-widest leading-none">DAY VIEW SCHEDULE</p>
              <h3 className="font-display font-extrabold text-sm text-brand-navy mt-1">Thursday · June {selectedDay}</h3>
            </div>
            
            <button 
              onClick={() => setShowBottomSheet(false)}
              className="text-xs text-brand-muted font-mono px-2 py-1 bg-brand-surface hover:bg-gray-200 rounded-lg"
            >
              close
            </button>
          </div>

          {/* Time logs list scrollable */}
          <div className="flex-1 overflow-y-auto no-scrollbar space-y-2 pb-2">
            {timeslots.map((slot, idx) => {
              const isBlocked = blockedSlots.includes(slot.label);
              
              return (
                <div 
                  key={idx}
                  className={`p-2.5 rounded-xl border flex justify-between items-center text-xs transition-all ${
                    slot.booked 
                      ? 'bg-brand-mint/5 border-brand-mint text-[#00A274]' 
                      : isBlocked
                        ? 'bg-brand-red/5 border-brand-red text-brand-red'
                        : 'bg-brand-surface border-gray-150 text-brand-navy'
                  }`}
                >
                  <div className="flex gap-2.5 items-center font-semibold font-mono">
                    <Clock className="w-3.5 h-3.5 shrink-0" />
                    <span>{slot.label}</span>
                  </div>

                  {/* Status column */}
                  {slot.booked ? (
                    <div className="flex items-center gap-1 font-sans text-[10px] font-extrabold">
                      <span className="bg-brand-mint text-brand-navy text-[8px] uppercase font-extrabold tracking-wide px-1.5 py-0.5 rounded mr-1">Booked</span>
                      <span>{slot.driver}</span>
                    </div>
                  ) : (
                    <button
                      onClick={() => toggleBlockSlot(slot.label)}
                      className={`text-[10px] font-bold px-2 py-1 rounded-lg transition-all ${
                        isBlocked 
                          ? 'bg-brand-navy text-white hover:bg-opacity-90 shadow-sm' 
                          : 'bg-white hover:bg-gray-200 border text-brand-navy border-gray-200 shadow-sm'
                      }`}
                    >
                      {isBlocked ? 'Unlock Slot' : 'Block Time Slot'}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
