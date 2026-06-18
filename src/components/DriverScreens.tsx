import React, { useState } from 'react';
import { ParkingSpot, Booking } from '../types';
import MapLayout from './MapLayout';
import { 
  Search, SlidersHorizontal, List, Star, Calendar, 
  MapPin, Clock, ArrowLeft, Shield, Check, Ticket,
  QrCode, ExternalLink, CalendarDays, Compass, HelpCircle, AlertTriangle
} from 'lucide-react';
import { MOCK_REVIEWS } from '../mockData';

// SCREEN 2: Driver Home (Map view)
export function DriverHome({ 
  spots, 
  selectedSpot, 
  onSelectSpot,
  onViewSpot, 
  onToggleListView,
  onNavigateTo 
}: {
  spots: ParkingSpot[];
  selectedSpot: ParkingSpot | null;
  onSelectSpot: (spot: ParkingSpot) => void;
  onViewSpot: (spot: ParkingSpot) => void;
  onToggleListView: () => void;
  onNavigateTo: (screen: string) => void;
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeChip, setActiveChip] = useState('Distance');

  const chips = ['Today', 'Price ↑', 'Distance', 'Space Type', 'EV Charging'];

  return (
    <div className="relative w-full h-full flex flex-col bg-brand-navy overflow-hidden">
      {/* Persistent Map Layer */}
      <div className="absolute inset-x-0 top-0 bottom-16">
        <MapLayout 
          spots={spots} 
          selectedSpot={selectedSpot} 
          onSelectSpot={onSelectSpot}
          onViewSpotDetail={onViewSpot}
        />
      </div>

      {/* FLOATING TOP RESEARCH HEADER */}
      <div className="absolute top-12 inset-x-0 px-4 z-20 flex flex-col gap-2 pointer-events-none">
        {/* Main Search Pill */}
        <div className="w-full bg-brand-navy shadow-2xl rounded-2xl p-1.5 border border-white/10 flex items-center gap-2 pointer-events-auto">
          <div className="bg-brand-mint/15 p-2 rounded-xl text-brand-mint">
            <MapPin className="w-4 h-4" />
          </div>
          <input 
            type="text" 
            placeholder="Where are you parking?" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent flex-1 text-sm font-medium text-white placeholder-brand-muted focus:outline-none"
          />
          <button 
            onClick={onToggleListView}
            className="p-2 text-brand-muted hover:text-white transition-all bg-white/5 rounded-xl border border-white/10"
          >
            <SlidersHorizontal className="w-4 h-4" />
          </button>
        </div>

        {/* Horizontal Chips Scroll */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pointer-events-auto py-1">
          {chips.map((chip) => (
            <button
              key={chip}
              onClick={() => setActiveChip(chip)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all border duration-200 active:scale-95 ${
                activeChip === chip 
                  ? 'bg-brand-mint text-brand-navy border-brand-mint shadow-md' 
                  : 'bg-brand-navy/90 text-brand-muted border-white/10 hover:border-white/20'
              }`}
            >
              {chip}
            </button>
          ))}
        </div>
      </div>

      {/* Floating FAB on bottom right */}
      {!selectedSpot && (
        <button
          onClick={onToggleListView}
          className="absolute bottom-20 right-4 bg-brand-mint text-brand-navy hover:bg-brand-mint/90 p-4 rounded-2xl shadow-xl z-20 flex items-center justify-center gap-2 font-bold text-xs transition-transform active:scale-95 border border-white/10 group"
        >
          <List className="w-5 h-5 group-hover:rotate-12 transition-transform" />
          <span>List View</span>
        </button>
      )}
    </div>
  );
}

// SCREEN 3: Search Results List View
export function SearchResultsList({ 
  spots, 
  onSelectSpot,
  onBack 
}: {
  spots: ParkingSpot[];
  onSelectSpot: (spot: ParkingSpot) => void;
  onBack: () => void;
}) {
  const [activeSort, setActiveSort] = useState('Distance');

  // Filter spots with distance zoning:
  const spotsUnder500 = spots.filter(s => parseFloat(s.distance) < 500 || s.distance.includes('m') && parseFloat(s.distance) <= 500);
  const spotsOver500 = spots.filter(s => s.distance.includes('km') || (s.distance.includes('m') && parseFloat(s.distance) > 500));

  return (
    <div className="w-full h-full flex flex-col bg-brand-surface text-brand-navy">
      {/* Top Bar Navigation */}
      <div className="px-4 pt-12 pb-4 bg-white border-b border-gray-100 flex items-center justify-between shadow-sm shrink-0">
        <button onClick={onBack} className="p-1 hover:bg-gray-100 rounded-lg transition-all text-brand-navy">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <span className="font-display font-bold text-base">Available Spaces</span>
        <div className="w-8" /> {/* Balance */}
      </div>

      {/* Sticky Sort Bar */}
      <div className="px-4 py-3 bg-white border-b border-gray-100 flex items-center justify-between text-xs shrink-0">
        <span className="font-medium text-brand-muted font-mono">{spots.length} spaces matched</span>
        <div className="flex gap-1.5">
          {['Distance', 'Price', 'Popularity'].map((opt) => (
            <button
              key={opt}
              onClick={() => setActiveSort(opt)}
              className={`px-2.5 py-1 rounded-md font-semibold transition-all ${
                activeSort === opt 
                  ? 'bg-brand-navy text-white' 
                  : 'text-brand-muted hover:text-brand-navy bg-gray-50'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      {/* List Container */}
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-4 no-scrollbar">
        {/* UNDER 500M ZONE */}
        {spotsUnder500.length > 0 && (
          <div>
            <h4 className="text-xs uppercase font-extrabold tracking-wider text-brand-muted font-mono mb-2">
              Under 500m Zone
            </h4>
            <div className="space-y-3">
              {spotsUnder500.map((spot) => (
                <SpotCard key={spot.id} spot={spot} onClick={() => onSelectSpot(spot)} />
              ))}
            </div>
          </div>
        )}

        {/* 500M - 1KM+ ZONE */}
        {spotsOver500.length > 0 && (
          <div className="mt-4">
            <h4 className="text-xs uppercase font-extrabold tracking-wider text-brand-muted font-mono mb-2">
              500m – 1.5km Zone
            </h4>
            <div className="space-y-3">
              {spotsOver500.map((spot) => (
                <SpotCard key={spot.id} spot={spot} onClick={() => onSelectSpot(spot)} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Subordinate card component for listing
function SpotCard({ spot, onClick }: { spot: ParkingSpot; onClick: () => void; key?: string }) {
  return (
    <div 
      onClick={onClick}
      className="bg-white rounded-2xl p-3 flex gap-3 shadow-[0_2px_12px_rgba(0,0,0,0.06)] border border-gray-100 hover:border-brand-mint/30 hover:shadow-md transition-all cursor-pointer active:scale-98"
    >
      {/* Thumbnail */}
      <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0 bg-gray-100">
        <img 
          src={spot.images[0]} 
          alt={spot.name} 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute bottom-1 left-1 bg-brand-navy/80 backdrop-blur-[2px] px-1.5 py-0.5 rounded text-[8px] font-mono text-white flex items-center">
          {spot.distance}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0 flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-start">
            <h4 className="font-display font-extrabold text-brand-navy text-sm truncate leading-snug">{spot.name}</h4>
            <span className="flex items-center text-brand-amber text-xs font-mono font-semibold shrink-0 ml-1">
              ★ {spot.rating}
            </span>
          </div>
          <p className="text-[11px] text-brand-muted truncate mt-0.5">{spot.address}</p>
        </div>

        {/* Specifications Row */}
        <div className="flex justify-between items-end mt-1.5">
          <div className="flex flex-wrap gap-1">
            {spot.isCovered && (
              <span className="bg-gray-100 text-brand-navy text-[9px] font-mono font-medium px-1.5 py-0.5 rounded">Covered</span>
            )}
            {spot.hasEVCharging && (
              <span className="bg-brand-mint/15 text-[#00A776] text-[9px] font-mono font-bold px-1.5 py-0.5 rounded">⚡ EV charging</span>
            )}
          </div>

          <div className="text-right shrink-0">
            <span className="text-neutral-500 text-[10px] block font-mono leading-[1.1]">hourly rate</span>
            <span className="text-base font-black font-mono text-brand-navy leading-none">${spot.pricePerHour}</span>
          </div>
        </div>

        {/* Status indicator pill */}
        <div className="mt-1 flex items-center">
          {spot.availability === 'available' ? (
            <span className="text-[10px] font-bold text-brand-mint bg-brand-mint/10 px-2 py-0.5 rounded-full">Available Now</span>
          ) : spot.availability === 'limited' ? (
            <span className="text-[10px] font-bold text-brand-amber bg-brand-amber/10 px-2 py-0.5 rounded-full">Only {spot.spotsLeft} spaces left</span>
          ) : (
            <span className="text-[10px] font-bold text-brand-red bg-brand-red/10 px-2 py-0.5 rounded-full">Fully Occupied</span>
          )}
        </div>
      </div>
    </div>
  );
}

// SCREEN 4: Listing Detail Screen
export function ListingDetail({ 
  spot, 
  onBack, 
  onBookNow,
  onMessageHost 
}: {
  spot: ParkingSpot;
  onBack: () => void;
  onBookNow: () => void;
  onMessageHost: () => void;
}) {
  const [activeImage, setActiveImage] = useState(0);

  return (
    <div className="w-full h-full flex flex-col bg-brand-surface text-brand-navy relative">
      {/* Scrollable body */}
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24">
        {/* Hero image carousel / Header */}
        <div className="relative w-full h-[220px] bg-gray-900 group shrink-0">
          <img 
            src={spot.images[activeImage] || spot.images[0]} 
            alt={spot.name} 
            className="w-full h-full object-cover transition-all duration-300"
            referrerPolicy="no-referrer"
          />
          {/* Top navigation overlay */}
          <div className="absolute top-10 inset-x-0 px-4 flex justify-between items-center">
            <button 
              onClick={onBack} 
              className="p-1.5 bg-brand-navy/85 backdrop-blur-md text-white rounded-xl border border-white/10 hover:bg-brand-navy transition-all"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <span className="text-[11px] font-mono font-bold bg-brand-navy/85 backdrop-blur-md text-white px-2.5 py-1 rounded-full border border-white/10">
              {activeImage + 1} / {spot.images.length} photos
            </span>
          </div>

          {/* Dots Indicators */}
          {spot.images.length > 1 && (
            <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 flex gap-1.5">
              {spot.images.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    activeImage === idx ? 'bg-brand-mint scale-125' : 'bg-white/50'
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Listing Primary Info */}
        <div className="p-4 bg-white space-y-4">
          <div>
            <div className="flex justify-between items-start gap-2">
              <h1 className="font-display font-extrabold text-[#111625] text-xl leading-tight">{spot.name}</h1>
              <div className="flex items-center text-brand-amber font-mono text-sm bg-yellow-50 px-2 py-0.5 rounded-lg border border-yellow-100">
                <span>★</span>
                <span className="ml-1 font-bold">{spot.rating}</span>
                <span className="text-[10px] text-brand-muted ml-0.5">({spot.reviewsCount})</span>
              </div>
            </div>
            <div className="flex items-center gap-1 text-xs text-brand-muted mt-2 font-medium">
              <MapPin className="w-3.5 h-3.5 text-brand-muted shrink-0" />
              <p className="truncate shrink-0">{spot.address}</p>
              <span className="text-[10px] bg-gray-100 text-brand-navy px-1.5 py-0.5 rounded shrink-0 ml-1 font-mono">{spot.distance} away</span>
            </div>
          </div>

          <hr className="border-gray-100" />

          {/* Amenities features */}
          <div>
            <h3 className="text-xs uppercase font-extrabold tracking-wider text-brand-muted font-mono mb-2">Amenities</h3>
            <div className="flex flex-wrap gap-2">
              {spot.isCovered && (
                <span className="bg-brand-surface text-brand-navy text-xs font-medium px-3 py-1.5 rounded-xl flex items-center gap-1.5 border border-gray-100">
                  🛡️ Covered Spot
                </span>
              )}
              {spot.hasEVCharging && (
                <span className="bg-[#00C896]/10 text-[#00A274] text-xs font-bold px-3 py-1.5 rounded-xl flex items-center gap-1.5 border border-[#00C896]/20">
                  ⚡ EV Charger Available
                </span>
              )}
              {spot.hasAccess247 && (
                <span className="bg-brand-surface text-brand-navy text-xs font-medium px-3 py-1.5 rounded-xl flex items-center gap-1.5 border border-gray-100">
                  🕒 24/7 Access
                </span>
              )}
              {spot.hasCCTV && (
                <span className="bg-brand-surface text-brand-navy text-xs font-medium px-3 py-1.5 rounded-xl flex items-center gap-1.5 border border-gray-100">
                  📹 CCTV Monitored
                </span>
              )}
            </div>
          </div>

          <hr className="border-gray-100" />

          {/* Pricing Grid */}
          <div>
            <h3 className="text-xs uppercase font-extrabold tracking-wider text-brand-muted font-mono mb-2">Flexible Rates</h3>
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-brand-surface rounded-2xl p-2.5 border border-gray-100 text-center">
                <span className="text-[10px] font-bold text-brand-muted block uppercase tracking-wider">Hourly</span>
                <span className="text-lg font-black font-mono text-brand-navy">${spot.pricePerHour}</span>
                <span className="text-[9px] text-brand-muted block mt-0.5">Short Term</span>
              </div>
              <div className="bg-brand-surface rounded-2xl p-2.5 border border-gray-100 text-center relative overflow-hidden ring-1 ring-brand-mint/20">
                <div className="absolute top-0 right-0 bg-brand-mint text-brand-navy font-extrabold text-[8px] uppercase px-1.5 py-[1px] rounded-bl-lg">Save</div>
                <span className="text-[10px] font-bold text-brand-muted block uppercase tracking-wider">Daily</span>
                <span className="text-lg font-black font-mono text-brand-navy">${spot.pricePerDay}</span>
                <span className="text-[9px] text-brand-muted block mt-0.5">24 Hours max</span>
              </div>
              <div className="bg-brand-surface rounded-2xl p-2.5 border border-gray-100 text-center">
                <span className="text-[10px] font-bold text-brand-muted block uppercase tracking-wider">Monthly</span>
                <span className="text-lg font-black font-mono text-brand-navy">${spot.pricePerMonth}</span>
                <span className="text-[9px] text-brand-muted block mt-0.5">Contract-free</span>
              </div>
            </div>
          </div>

          <hr className="border-gray-100" />

          {/* Host Info Row */}
          <div>
            <h3 className="text-xs uppercase font-extrabold tracking-wider text-brand-muted font-mono mb-2">Your Host</h3>
            <div className="bg-brand-surface rounded-2xl p-3 flex items-center gap-3 border border-gray-100 justify-between">
              <div className="flex items-center gap-3 min-w-0">
                <img 
                  src={spot.hostAvatar} 
                  alt={spot.hostName} 
                  className="w-12 h-12 rounded-full object-cover border-2 border-brand-mint/30 shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div className="min-w-0">
                  <h4 className="font-bold text-sm text-brand-navy truncate">{spot.hostName}</h4>
                  <p className="text-[11px] text-brand-muted mt-0.5 font-medium">{spot.hostResponseRate}</p>
                </div>
              </div>

              <button 
                id="message-host-btn"
                onClick={onMessageHost}
                className="bg-white hover:bg-gray-100 text-brand-navy border border-gray-200 font-bold text-xs py-2 px-3 rounded-xl transition-all shadow-sm active:scale-95 shrink-0"
              >
                Message Host
              </button>
            </div>
          </div>

          <hr className="border-gray-100" />

          {/* Review distribution and list */}
          <div>
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-xs uppercase font-extrabold tracking-wider text-brand-muted font-mono">Reviews</h3>
              <span className="text-xs text-brand-muted font-medium">Showing top 3</span>
            </div>

            {/* Distribution chart bar */}
            <div className="bg-brand-surface rounded-2xl p-3.5 border border-gray-150 mb-3 space-y-2">
              <div className="flex items-center gap-3">
                <span className="text-2xl font-black font-mono text-brand-navy leading-none">{spot.rating}</span>
                <div>
                  <div className="flex text-brand-amber text-xs">★★★★★</div>
                  <span className="text-[10px] text-brand-muted block mt-0.5 font-medium">Average across {spot.reviewsCount} users</span>
                </div>
              </div>
              <div className="space-y-1 mt-2 text-[10px] text-brand-navy font-mono">
                <div className="flex items-center gap-2">
                  <span className="w-10">5 star</span>
                  <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                    <div className="bg-brand-mint h-full rounded-full" style={{ width: '85%' }} />
                  </div>
                  <span className="w-5 text-right">85%</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-10">4 star</span>
                  <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                    <div className="bg-brand-mint h-full rounded-full" style={{ width: '12%' }} />
                  </div>
                  <span className="w-5 text-right">12%</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-10">3 star</span>
                  <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                    <div className="bg-brand-mint h-full rounded-full" style={{ width: '3%' }} />
                  </div>
                  <span className="w-5 text-right">3%</span>
                </div>
              </div>
            </div>

            {/* Reviews comments */}
            <div className="space-y-3">
              {MOCK_REVIEWS.map((review) => (
                <div key={review.id} className="p-3 bg-brand-surface rounded-2xl border border-gray-100 text-xs">
                  <div className="flex justify-between items-center mb-1.5">
                    <div className="flex items-center gap-2">
                      <img 
                        src={review.userAvatar} 
                        alt={review.userName} 
                        className="w-6 h-6 rounded-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <span className="font-bold text-brand-navy">{review.userName}</span>
                    </div>
                    <span className="text-brand-muted font-mono">{review.date}</span>
                  </div>
                  <div className="text-brand-amber font-mono mb-1">
                    {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                  </div>
                  <p className="text-brand-muted leading-relaxed italic">"{review.comment}"</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Bottom Bar */}
      <div className="absolute bottom-16 inset-x-0 bg-white border-t border-gray-150 p-4 shadow-xl flex items-center justify-between gap-4 z-10 shrink-0">
        <div>
          <span className="text-[10px] text-brand-muted uppercase block font-mono font-bold leading-none mb-1">Total Pricing</span>
          <div className="flex items-baseline">
            <span className="text-xl font-black font-mono text-brand-navy">${spot.pricePerHour}</span>
            <span className="text-brand-muted text-xs ml-0.5">/hr</span>
          </div>
        </div>

        <button
          id="book-now-btn"
          onClick={onBookNow}
          className="flex-1 bg-brand-mint text-brand-navy hover:bg-[#00B486] font-display font-bold text-sm py-3 px-4 rounded-xl shadow-[0_4px_12px_rgba(0,200,150,0.25)] text-center transition-all active:scale-95 flex items-center justify-center gap-1.5"
        >
          <span>Book Space Now</span>
          <Check className="w-4 h-4 shrink-0" />
        </button>
      </div>
    </div>
  );
}

// SCREEN 5: Booking Date & Time Picker
export function BookingDateTimePicker({ 
  spot, 
  onBack, 
  onNext 
}: {
  spot: ParkingSpot;
  onBack: () => void;
  onNext: (selectedDate: Date, startHour: number, duration: number, totalPrice: number) => void;
}) {
  const [selectedDay, setSelectedDay] = useState(18); // Default to June 18
  const [startHour, setStartHour] = useState(10); // Standard arrival: 10 AM
  const [duration, setDuration] = useState(3); // Default 3 hours

  // Large custom calendar layout
  const juneDays = [
    { num: 15, day: 'Mon', available: true },
    { num: 16, day: 'Tue', available: false },
    { num: 17, day: 'Wed', available: true },
    { num: 18, day: 'Thu', available: true, isToday: true },
    { num: 19, day: 'Fri', available: true },
    { num: 20, day: 'Sat', available: true },
    { num: 21, day: 'Sun', available: false },
    { num: 22, day: 'Mon', available: true },
    { num: 23, day: 'Tue', available: true },
    { num: 24, day: 'Wed', available: false },
    { num: 25, day: 'Thu', available: true },
    { num: 26, day: 'Fri', available: true },
    { num: 27, day: 'Sat', available: true },
    { num: 28, day: 'Sun', available: true },
  ];

  const totalCost = duration * spot.pricePerHour;

  function handleNext() {
    const d = new Date(2026, 5, selectedDay);
    onNext(d, startHour, duration, totalCost);
  }

  return (
    <div className="w-full h-full flex flex-col bg-brand-surface text-brand-navy">
      {/* Header */}
      <div className="px-4 pt-12 pb-4 bg-white border-b border-gray-100 flex items-center justify-between shadow-sm shrink-0">
        <button onClick={onBack} className="p-1 hover:bg-gray-100 rounded-lg transition-all text-brand-navy">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <span className="font-display font-bold text-base">Choose Schedule</span>
        <div className="w-8" />
      </div>

      {/* Step Indicator */}
      <div className="px-4 py-3 bg-white border-b border-gray-100 flex justify-between items-center text-xs shrink-0 font-semibold text-brand-muted">
        <div className="flex gap-2 items-center">
          <span className="bg-brand-mint text-brand-navy w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black">1</span>
          <span className="text-brand-navy">Schedule</span>
        </div>
        <div className="w-6 h-px bg-gray-200" />
        <div className="flex gap-2 items-center">
          <span className="bg-gray-100 text-brand-muted w-5 h-5 rounded-full flex items-center justify-center text-[10px]">2</span>
          <span>Payment</span>
        </div>
        <div className="w-6 h-px bg-gray-200" />
        <div className="flex gap-2 items-center">
          <span className="bg-gray-100 text-brand-muted w-5 h-5 rounded-full flex items-center justify-center text-[10px]">3</span>
          <span>Review</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-4">
        {/* Calendar Box */}
        <div className="bg-white rounded-2xl p-3.5 shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-3">
            <span className="text-xs font-black uppercase tracking-wider text-brand-muted font-mono">June 2026</span>
            <span className="text-[11px] font-mono font-bold bg-brand-surface text-brand-navy px-2 py-0.5 rounded">Summer High</span>
          </div>

          <div className="grid grid-cols-7 gap-y-3 gap-x-1.5 text-center">
            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
              <span key={i} className="text-[10px] text-brand-muted font-bold uppercase">{d}</span>
            ))}

            {juneDays.map((item) => {
              const isSelected = selectedDay === item.num;
              const isToday = item.isToday;
              
              if (!item.available) {
                return (
                  <div key={item.num} className="p-1 rounded-xl bg-gray-50 text-gray-300 pointer-events-none line-through text-xs font-bold py-1.5">
                    {item.num}
                  </div>
                );
              }

              return (
                <button
                  key={item.num}
                  disabled={!item.available}
                  onClick={() => setSelectedDay(item.num)}
                  className={`p-1 rounded-xl text-xs font-bold py-1.5 transition-all text-center focus:outline-none relative ${
                    isSelected 
                      ? 'bg-brand-mint text-brand-navy shadow-md ring-1 ring-brand-mint'
                      : isToday
                        ? 'bg-brand-navy text-white'
                        : 'bg-brand-surface text-brand-navy hover:bg-gray-200'
                  }`}
                >
                  {isToday && !isSelected && <span className="absolute top-0.5 right-0.5 w-1 h-1 bg-brand-mint rounded-full" />}
                  {item.num}
                </button>
              );
            })}
          </div>
        </div>

        {/* Start Time Selectors (Large input chips) */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 space-y-3">
          <span className="text-xs font-black uppercase tracking-wider text-brand-muted font-mono block">Arrival Time</span>
          <div className="grid grid-cols-4 gap-2">
            {[8, 10, 12, 14, 16, 18, 20, 22].map((hour) => {
              const displayVal = hour > 12 ? `${hour - 12} PM` : hour === 12 ? '12 PM' : `${hour} AM`;
              const isSelected = startHour === hour;
              return (
                <button
                  key={hour}
                  onClick={() => setStartHour(hour)}
                  className={`py-2 px-1 text-[11px] font-bold font-mono rounded-xl border text-center transition-all ${
                    isSelected 
                      ? 'bg-brand-navy text-white border-brand-navy shadow-sm'
                      : 'border-gray-200 hover:border-brand-navy/30 text-brand-navy bg-brand-surface'
                  }`}
                >
                  {displayVal}
                </button>
              );
            })}
          </div>
        </div>

        {/* Duration Segmented wheels/Chips */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-xs font-black uppercase tracking-wider text-brand-muted font-mono">Parking Duration</span>
            <span className="text-xs font-mono font-extrabold text-brand-mint bg-brand-mint/10 px-2 py-0.5 rounded-full">
              Rate: ${spot.pricePerHour}/hr
            </span>
          </div>
          
          <div className="flex gap-2">
            {[1, 2, 3, 5, 8, 12, 24].map((hours) => {
              const isSelected = duration === hours;
              return (
                <button
                  key={hours}
                  onClick={() => setDuration(hours)}
                  className={`flex-1 py-3 rounded-xl border font-bold text-xs font-mono transition-transform active:scale-95 ${
                    isSelected
                      ? 'bg-brand-mint text-brand-navy border-brand-mint shadow-md'
                      : 'bg-brand-surface border-gray-200 hover:border-gray-350 text-brand-navy'
                  }`}
                >
                  {hours}h
                </button>
              );
            })}
          </div>

          <div className="bg-brand-surface rounded-xl p-3 flex justify-between items-center text-xs font-medium text-brand-navy mt-2">
            <div className="flex gap-1.5 items-center">
              <Clock className="w-4 h-4 text-brand-muted" />
              <span>Interval Calculated:</span>
            </div>
            <span className="font-mono font-bold bg-brand-navy text-white px-2 py-0.5 rounded">
              {startHour}:00 to {startHour + duration > 24 ? startHour + duration - 24 + ':00 (+1d)' : (startHour + duration) + ':00'}
            </span>
          </div>
        </div>

        {/* Duration Summary Pill */}
        <div className="bg-brand-navy text-white rounded-xl p-3.5 flex justify-between items-center shadow-lg border border-white/5 font-mono">
          <div className="flex items-center gap-2">
            <CalendarDays className="w-4 h-4 text-brand-mint" />
            <span className="text-xs">Duration Summary</span>
          </div>
          <span className="text-sm font-bold text-brand-mint">
            {duration} hours · ${totalCost}
          </span>
        </div>
      </div>

      {/* Sticky Bottom Bar */}
      <div className="bg-white border-t border-gray-150 p-4 shadow-xl z-10 shrink-0">
        <button
          id="confirm-booking-time-btn"
          onClick={handleNext}
          className="w-full bg-brand-navy text-white hover:bg-[#1f2540] font-display font-bold text-sm py-3.5 px-4 rounded-xl shadow-lg text-center transition-all active:scale-95 flex items-center justify-center gap-2"
        >
          <span>Continue to Checkout</span>
          <Check className="w-4 h-4 text-brand-mint shrink-0" />
        </button>
      </div>
    </div>
  );
}

// SCREEN 6: Payment Screen
export function PaymentCheckout({ 
  spot, 
  bookingDetail, 
  onBack, 
  onConfirm 
}: {
  spot: ParkingSpot;
  bookingDetail: { date: Date; startHour: number; duration: number; totalPrice: number };
  onBack: () => void;
  onConfirm: (bookingProps: Booking) => void;
}) {
  const [paymentMethod, setPaymentMethod] = useState<'card-1' | 'google-pay'>('card-1');
  const [promoCollapsible, setPromoCollapsible] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const [isApplied, setIsApplied] = useState(false);

  // Derive final values
  const dateStr = bookingDetail.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  const platFee = 2.50;
  const subtotal = bookingDetail.totalPrice;
  const discount = isApplied ? Math.round(subtotal * 0.15) : 0; // 15% discount
  const grandTotal = subtotal + platFee - discount;

  function runConfirm() {
    // Generate a beautiful new booking context object
    const newBook: Booking = {
      id: `PK-${Math.floor(1000 + Math.random() * 9000)}`,
      spot: spot,
      startTime: `2026-06-${bookingDetail.date.getDate()}T${bookingDetail.startHour}:00:00.000Z`,
      endTime: `2026-06-${bookingDetail.date.getDate()}T${bookingDetail.startHour + bookingDetail.duration}:00:00.000Z`,
      dateString: `June ${bookingDetail.date.getDate()}, 2026`,
      durationText: `${bookingDetail.duration} hours`,
      totalPrice: grandTotal,
      status: 'upcoming',
      qrCode: `QR_${Math.floor(1000 + Math.random() * 9000)}_CONF`,
      pin: `${Math.floor(1000 + Math.random() * 9000)}`
    };
    onConfirm(newBook);
  }

  return (
    <div className="w-full h-full flex flex-col bg-brand-surface text-brand-navy">
      {/* Header */}
      <div className="px-4 pt-12 pb-4 bg-white border-b border-gray-100 flex items-center justify-between shadow-sm shrink-0">
        <button onClick={onBack} className="p-1 hover:bg-gray-100 rounded-lg transition-all text-brand-navy">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <span className="font-display font-bold text-base">Make Payment</span>
        <div className="w-8" />
      </div>

      {/* Step Indicator */}
      <div className="px-4 py-3 bg-white border-b border-gray-100 flex justify-between items-center text-xs shrink-0 font-semibold text-brand-muted">
        <div className="flex gap-2 items-center text-brand-muted">
          <span className="bg-brand-navy/10 text-brand-navy w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold">✓</span>
          <span>Schedule</span>
        </div>
        <div className="w-6 h-px bg-brand-navy/20" />
        <div className="flex gap-2 items-center">
          <span className="bg-brand-mint text-brand-navy w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black">2</span>
          <span className="text-brand-navy">Payment</span>
        </div>
        <div className="w-6 h-px bg-gray-200" />
        <div className="flex gap-2 items-center">
          <span className="bg-gray-100 text-brand-muted w-5 h-5 rounded-full flex items-center justify-center text-[10px]">3</span>
          <span>Review</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-4">
        {/* Order Summary Card */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 space-y-3">
          <h3 className="text-xs uppercase font-extrabold tracking-wider text-brand-muted font-mono">Invoice Summary</h3>
          <div className="flex gap-3 pb-3 border-b border-gray-100">
            <img 
              src={spot.images[0]} 
              alt={spot.name} 
              className="w-12 h-12 object-cover rounded-xl"
              referrerPolicy="no-referrer"
            />
            <div className="min-w-0">
              <h4 className="font-bold text-xs text-brand-navy truncate">{spot.name}</h4>
              <p className="text-[10px] text-brand-muted font-mono truncate">{spot.address}</p>
            </div>
          </div>

          <div className="space-y-1.5 text-xs font-medium text-brand-navy font-mono pb-2">
            <div className="flex justify-between">
              <span className="text-brand-muted">Booking Interval</span>
              <span>June {bookingDetail.date.getDate()}, {bookingDetail.duration} Hours</span>
            </div>
            <div className="flex justify-between">
              <span className="text-brand-muted">Parking Fee (${spot.pricePerHour}/hr)</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-brand-muted">Platform Fee</span>
              <span>${platFee.toFixed(2)}</span>
            </div>
            {isApplied && (
              <div className="flex justify-between text-brand-mint text-[11px] font-bold">
                <span>Promo Discount (15%)</span>
                <span>-${discount.toFixed(2)}</span>
              </div>
            )}
          </div>

          <div className="pt-2 border-t border-gray-100 flex justify-between items-baseline">
            <span className="text-xs font-bold text-brand-navy">Total Pay amount</span>
            <span className="text-lg font-black font-mono text-brand-navy">${grandTotal.toFixed(2)}</span>
          </div>
        </div>

        {/* Payment selector */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 space-y-3">
          <h3 className="text-xs uppercase font-extrabold tracking-wider text-brand-muted font-mono">Select Payment Method</h3>
          <div className="space-y-2">
            {/* Saved Card */}
            <label 
              onClick={() => setPaymentMethod('card-1')}
              className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                paymentMethod === 'card-1' 
                  ? 'border-brand-mint bg-brand-mint/5' 
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="bg-brand-navy text-white font-mono text-[9px] font-bold px-2 py-1 rounded">VISA</div>
                <div>
                  <p className="text-xs font-bold text-brand-navy">Visa Ending in •••• 4022</p>
                  <p className="text-[10px] text-brand-muted">Expires 11/29</p>
                </div>
              </div>
              <input 
                type="radio" 
                name="pay" 
                checked={paymentMethod === 'card-1'} 
                onChange={() => {}}
                className="accent-brand-mint"
              />
            </label>

            {/* Google Pay */}
            <label 
              onClick={() => setPaymentMethod('google-pay')}
              className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                paymentMethod === 'google-pay' 
                  ? 'border-brand-mint bg-brand-mint/5' 
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="bg-neutral-100 text-neutral-800 font-bold px-2 py-0.5 rounded text-[10px] border border-neutral-200">G Pay</div>
                <div>
                  <p className="text-xs font-bold text-brand-navy">Google Pay</p>
                  <p className="text-[10px] text-brand-muted">Instant safe wallet</p>
                </div>
              </div>
              <input 
                type="radio" 
                name="pay" 
                checked={paymentMethod === 'google-pay'} 
                onChange={() => {}}
                className="accent-brand-mint" 
              />
            </label>
          </div>

          <button className="text-xs text-[#00A776] hover:underline font-bold block pt-1 font-sans">+ Add new payment card</button>
        </div>

        {/* Promo code collisional */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <button 
            type="button"
            onClick={() => setPromoCollapsible(!promoCollapsible)}
            className="w-full flex justify-between items-center text-xs font-mono uppercase font-black text-brand-navy"
          >
            <div className="flex items-center gap-1.5">
              <Ticket className="w-4 h-4 text-brand-muted" />
              <span>Promo Codes & Coupons</span>
            </div>
            <span className="text-[10px] text-brand-muted">{promoCollapsible ? '▲ close' : '▼ apply'}</span>
          </button>

          {promoCollapsible && (
            <div className="mt-3 flex gap-2 animate-fade-in">
              <input
                type="text"
                placeholder="Enter SPOTMEMBER / SFFREE"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                className="flex-1 bg-brand-surface border border-gray-200 rounded-xl px-3 py-2 text-xs font-mono font-bold text-brand-navy uppercase focus:outline-none focus:border-brand-navy"
              />
              <button
                type="button"
                onClick={() => {
                  if (promoCode) setIsApplied(true);
                }}
                className="bg-brand-navy text-white text-xs px-4 py-2 font-bold rounded-xl active:scale-95 transition-all"
              >
                Apply
              </button>
            </div>
          )}

          {isApplied && (
            <div className="text-[11px] text-brand-mint font-semibold mt-2.5 flex items-center gap-1 bg-brand-mint/10 p-2 rounded-lg">
              <Check className="w-3.5 h-3.5" />
              <span>Promo code "{promoCode || 'SPOTMEMBER'}" applied! 15% discount registered.</span>
            </div>
          )}
        </div>

        {/* Security warning */}
        <div className="flex items-center gap-2 p-3 bg-blue-50/50 rounded-xl border border-blue-100/30 text-[10px] text-brand-muted">
          <Shield className="w-4 h-4 text-[#00A274] shrink-0" />
          <span>SSL Secured encrypted payments. We protect your billing profile and car plate identifiers safely.</span>
        </div>
      </div>

      {/* Sticky Bottom Bar */}
      <div className="bg-white border-t border-gray-150 p-4 shadow-xl z-10 shrink-0">
        <button
          id="confirm-payment-btn"
          onClick={runConfirm}
          className="w-full bg-brand-mint text-brand-navy hover:bg-[#00B486] font-display font-medium text-sm py-4 px-4 rounded-xl shadow-[0_4px_12px_rgba(0,200,150,0.25)] text-center transition-all active:scale-95 flex items-center justify-center gap-2"
        >
          <Shield className="w-4 h-4" />
          <span className="font-extrabold">Confirm & Pay ${grandTotal.toFixed(2)}</span>
        </button>
      </div>
    </div>
  );
}

// SCREEN 7: Booking Confirmation Screen
export function BookingConfirmation({ 
  booking, 
  onGetDirections, 
  onViewBooking 
}: {
  booking: Booking;
  onGetDirections: () => void;
  onViewBooking: () => void;
}) {
  return (
    <div className="w-full h-full flex flex-col bg-brand-navy text-white p-6 justify-between overflow-y-auto no-scrollbar pt-16">
      {/* Top Banner Celebration */}
      <div className="text-center space-y-4 my-auto py-4">
        <div className="mx-auto w-20 h-20 rounded-full bg-brand-mint/15 flex items-center justify-center border border-brand-mint/30 animate-pulse relative">
          <div className="absolute inset-2 bg-brand-mint rounded-full flex items-center justify-center">
            <Check className="w-10 h-10 text-brand-navy stroke-[3]" />
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-display font-extrabold tracking-tight">Booking Confirmed!</h2>
          <p className="text-brand-muted text-xs mt-1">Your spot is locked other drivers cannot reserve it.</p>
        </div>
      </div>

      {/* Pin/QR codes display card */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-4 space-y-4 my-auto">
        <div className="flex justify-between items-center text-xs font-mono font-medium border-b border-white/5 pb-2">
          <span className="text-brand-muted">REFERENCE ID</span>
          <span className="font-bold text-white tracking-widest uppercase">{booking.id}</span>
        </div>

        {/* Spot context details */}
        <div>
          <h3 className="font-bold text-sm text-brand-mint leading-tight truncate">{booking.spot.name}</h3>
          <p className="text-[11px] text-brand-muted truncate mt-0.5">{booking.spot.address}</p>
        </div>

        {/* Date and hour details */}
        <div className="grid grid-cols-2 gap-2 text-xs font-mono py-1.5 bg-white/5 rounded-xl px-3 border border-white/5">
          <div>
            <span className="text-[9px] text-brand-muted block uppercase">DATE</span>
            <span className="font-bold text-white">{booking.dateString}</span>
          </div>
          <div>
            <span className="text-[9px] text-brand-muted block uppercase">DURATION</span>
            <span className="font-bold text-white">{booking.durationText}</span>
          </div>
        </div>

        {/* Real QR / Code PIN display space */}
        <div className="py-4 flex flex-col items-center justify-center bg-white rounded-xl text-neutral-800 border-2 border-brand-mint/10 relative">
          <span className="absolute top-1.5 left-2.5 font-mono text-[9px] font-extrabold uppercase tracking-wide bg-brand-mint/15 text-brand-[#00C896] px-1.5 py-0.5 rounded">QR PASS</span>
          <QrCode className="w-32 h-32 text-brand-navy stroke-[1.25] p-2" />
          <p className="text-[10px] text-brand-muted text-center mt-1 font-mono font-medium">SCAN KEYPAD OR ENTER PIN:</p>
          <p className="text-lg font-black font-mono tracking-widest text-[#111] mt-0.5 bg-neutral-100 px-3.5 py-1 rounded-lg border">
            {booking.pin}
          </p>
        </div>
      </div>

      {/* CTAs details bottom */}
      <div className="space-y-2.5 mt-auto pb-4 shrink-0">
        <button
          id="get-directions-btn"
          onClick={onGetDirections}
          className="w-full bg-brand-mint text-brand-navy hover:bg-[#00B486] font-display font-bold text-sm py-3.5 px-4 rounded-xl shadow-lg text-center transition-all active:scale-95 flex items-center justify-center gap-1.5"
        >
          <Compass className="w-4 h-4" />
          <span>Get GPS Navigation Directions</span>
        </button>

        <button
          id="view-confirmation-booking-btn"
          onClick={onViewBooking}
          className="w-full bg-white/5 hover:bg-white/10 text-white font-sans font-bold text-sm py-3 px-4 rounded-xl text-center transition-all border border-white/10 active:scale-95"
        >
          View Bookings Dashboard
        </button>

        <button className="text-xs text-brand-muted text-center block w-full hover:underline font-mono">
          🗓 Add Pass to Google Wallet or iCal
        </button>
      </div>
    </div>
  );
}

// SCREEN 8: Booking Management Screen (Upcoming, Active, Past)
export function ActiveBookings({ 
  bookings, 
  onSelectBooking,
  onNavigateTo 
}: {
  bookings: Booking[];
  onSelectBooking: (booking: Booking) => void;
  onNavigateTo: (screen: string) => void;
}) {
  const [activeTab, setActiveTab] = useState<'upcoming' | 'active' | 'past'>('active');

  const filtered = bookings.filter((b) => b.status === activeTab);

  return (
    <div className="w-full h-full flex flex-col bg-brand-surface text-brand-navy">
      {/* Header */}
      <div className="px-4 pt-12 pb-2 bg-white flex flex-col gap-3 shadow-sm shrink-0">
        <div className="flex justify-between items-center">
          <span className="font-display font-extrabold text-lg text-brand-navy">My Reservations</span>
          <span className="text-[10px] font-mono font-bold bg-neutral-100 text-neutral-600 px-2 py-0.5 rounded-full border">
            {bookings.length} reservations
          </span>
        </div>

        {/* Tab Selector */}
        <div className="grid grid-cols-3 bg-brand-surface p-1 rounded-xl">
          {(['upcoming', 'active', 'past'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-2 text-xs font-bold capitalize rounded-lg transition-all ${
                activeTab === tab 
                  ? 'bg-brand-navy text-white shadow-sm' 
                  : 'text-brand-muted hover:text-brand-navy'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Booking List Scroll Content */}
      <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-4">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-8 space-y-3 pt-12 text-center bg-white rounded-2xl border border-gray-100">
            <AlertTriangle className="w-12 h-12 text-brand-muted stroke-[1.5]" />
            <div>
              <h4 className="font-bold text-sm text-brand-navy">No {activeTab} bookings</h4>
              <p className="text-xs text-brand-muted mt-1 max-w-[200px] mx-auto">You have no active spots reserved. Book a new space now.</p>
            </div>
            <button 
              onClick={() => onNavigateTo('driver-home')}
              className="bg-brand-navy text-white text-xs px-4 py-2 rounded-xl font-bold transition-all active:scale-95"
            >
              Browse Spaces
            </button>
          </div>
        ) : (
          filtered.map((booking) => {
            const isActive = booking.status === 'active';
            return (
              <div
                key={booking.id}
                onClick={() => onSelectBooking(booking)}
                className={`bg-white rounded-2xl p-4 shadow-[0_2px_12px_rgba(0,0,0,0.06)] border border-gray-100 relative cursor-pointer hover:shadow-md hover:border-brand-mint/30 transition-all ${
                  isActive ? 'border-l-4 border-l-brand-mint' : ''
                }`}
              >
                {/* Header info */}
                <div className="flex justify-between items-start gap-2 mb-3">
                  <div className="min-w-0">
                    <span className="text-[10px] text-brand-muted uppercase font-mono font-bold">{booking.id}</span>
                    <h4 className="font-display font-extrabold text-[#111] text-sm truncate leading-tight mt-0.5">
                      {booking.spot.name}
                    </h4>
                    <p className="text-[11px] text-brand-muted truncate block mt-0.5">{booking.spot.address}</p>
                  </div>

                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider shrink-0 ${
                    booking.status === 'active' ? 'bg-brand-mint/15 text-brand-mint' :
                    booking.status === 'upcoming' ? 'bg-blue-100 text-blue-700' :
                    'bg-neutral-100 text-neutral-500'
                  }`}>
                    {booking.status}
                  </span>
                </div>

                {/* Grid details */}
                <div className="grid grid-cols-2 gap-2 text-xs font-mono py-2 bg-brand-surface rounded-xl px-3 border border-gray-100 text-brand-navy">
                  <div>
                    <span className="text-[8px] text-brand-muted block uppercase">DATE</span>
                    <span className="font-extrabold truncate block">{booking.dateString}</span>
                  </div>
                  <div>
                    <span className="text-[8px] text-brand-muted block uppercase">AMOUNT PAID</span>
                    <span className="font-extrabold truncate block text-brand-mint">${booking.totalPrice.toFixed(2)}</span>
                  </div>
                </div>

                {/* Quick actions inside card expands */}
                <div className="mt-4 pt-3 border-t border-gray-100 flex justify-between items-center text-xs">
                  <div className="flex gap-1.5 text-brand-muted items-center">
                    <QrCode className="w-4 h-4 text-brand-navy" strokeWidth={2} />
                    <span className="font-mono font-bold text-[#111]">Pass Pin: {booking.pin}</span>
                  </div>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectBooking(booking);
                    }}
                    className="text-[#00A274] hover:underline font-bold"
                  >
                    Manage & Directions →
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
