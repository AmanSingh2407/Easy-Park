import React from 'react';
import { ParkingSpot } from '../types';
import { Navigation, MapPin, Eye, Compass, Info } from 'lucide-react';

interface MapLayoutProps {
  spots: ParkingSpot[];
  selectedSpot: ParkingSpot | null;
  onSelectSpot: (spot: ParkingSpot) => void;
  onViewSpotDetail: (spot: ParkingSpot) => void;
}

export default function MapLayout({
  spots,
  selectedSpot,
  onSelectSpot,
  onViewSpotDetail,
}: MapLayoutProps) {
  return (
    <div className="absolute inset-0 bg-[#0E1225] overflow-hidden select-none">
      {/* Decorative Vector Map Elements */}
      <svg className="absolute inset-0 w-full h-full opacity-45" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#232B45" strokeWidth="1" />
          </pattern>
        </defs>
        
        {/* Fill Grid */}
        <rect width="100%" height="100%" fill="url(#grid)" />

        {/* Water Bay Area (Top/Right edge) */}
        <path d="M -50 -50 L 500 -50 L 500 180 L 350 240 L 250 450 L -50 450 Z" fill="#12233C" opacity="0.6" />

        {/* Major Roads & Highways (Golden Gate style, Embarcadero, Market st) */}
        {/* Market St Diagonal Line */}
        <line x1="-100" y1="50" x2="600" y2="750" stroke="#2D3B60" strokeWidth="16" strokeLinecap="round" />
        <line x1="-100" y1="50" x2="600" y2="750" stroke="#3D5080" strokeWidth="4" strokeLinecap="round" strokeDasharray="6,6" />

        {/* Broadway */}
        <line x1="-50" y1="180" x2="500" y2="180" stroke="#1F2844" strokeWidth="12" />
        {/* California St */}
        <line x1="-50" y1="320" x2="500" y2="320" stroke="#1F2844" strokeWidth="10" />
        {/* Geary Blvd */}
        <line x1="-50" y1="460" x2="500" y2="460" stroke="#1F2844" strokeWidth="12" />
        
        {/* Cross Streets */}
        <line x1="100" y1="-50" x2="100" y2="900" stroke="#1A2138" strokeWidth="8" />
        <line x1="220" y1="-50" x2="220" y2="900" stroke="#1A2138" strokeWidth="8" />
        <line x1="340" y1="-50" x2="340" y2="900" stroke="#1C243E" strokeWidth="10" />
        <line x1="440" y1="-50" x2="440" y2="900" stroke="#1A2138" strokeWidth="8" />

        {/* Parks & Green zones (Salesforce Park, Union Square, etc) */}
        <rect x="120" y="240" width="60" height="40" rx="4" fill="#0C2E24" stroke="#165141" strokeWidth="1" />
        <text x="150" y="265" fill="#2E7E6A" fontSize="9" fontWeight="bold" textAnchor="middle">Union Sq</text>

        <rect x="360" y="380" width="100" height="70" rx="8" fill="#09281D" stroke="#114C37" strokeWidth="1" />
        <text x="410" y="420" fill="#2E7E6A" fontSize="9" fontWeight="bold" textAnchor="middle">SoMa Park</text>

        {/* Yerba Buena Gardens */}
        <path d="M 280 480 Q 340 500 320 560 T 260 520 Z" fill="#09281D" opacity="0.8" />

        {/* Label Streets */}
        <text x="350" y="315" fill="#3E4C70" fontSize="8" fontWeight="bold" transform="rotate(7 350 315)">CALIFORNIA ST</text>
        <text x="50" y="210" fill="#3D4E75" fontSize="8" fontWeight="bold" transform="rotate(45 50 210)">MARKET ST</text>
      </svg>

      {/* Compass / GPS Indicator */}
      <div className="absolute top-28 right-4 bg-brand-navy/90 p-2.5 rounded-full border border-gray-800 text-brand-mint shadow-lg">
        <Compass className="w-5 h-5 animate-pulse" />
      </div>

      {/* Map Pin Layer */}
      {spots.map((spot) => {
        const isSelected = selectedSpot?.id === spot.id;
        const colorClass = 
          spot.availability === 'available' ? 'bg-brand-mint border-white text-white' :
          spot.availability === 'limited' ? 'bg-brand-amber border-white text-white' : 
          'bg-gray-500 border-gray-400 text-white';

        const dotColor = 
          spot.availability === 'available' ? '#00C896' :
          spot.availability === 'limited' ? '#F5A623' : 
          '#8B92A5';

        return (
          <button
            key={spot.id}
            id={`map-pin-${spot.id}`}
            onClick={() => onSelectSpot(spot)}
            className="absolute transition-all duration-300 transform -translate-x-1/2 -translate-y-1/2 cursor-pointer focus:outline-none group z-10"
            style={{ top: `${spot.lat}%`, left: `${spot.lng}%` }}
          >
            {/* Pulsing ring for selected pin */}
            {isSelected && (
              <span className="absolute -inset-4 rounded-full bg-brand-mint/20 animate-ping" />
            )}
            
            {/* Visual Callout or Pin */}
            <div className={`relative px-2.5 py-1.5 rounded-xl text-[10px] font-mono font-bold flex items-center gap-1 shadow-lg border transition-all duration-200 ${colorClass} ${isSelected ? 'scale-125 z-30 ring-2 ring-brand-mint ring-offset-2 ring-offset-brand-navy' : 'hover:scale-110'}`}>
              <MapPin className="w-3 h-3" />
              <span>${spot.pricePerHour}/hr</span>
            </div>

            {/* Pointer notch */}
            <div className={`w-2 h-2 rotate-45 mx-auto -mt-1 border-r border-b ${
              spot.availability === 'available' ? 'bg-brand-mint border-white' :
              spot.availability === 'limited' ? 'bg-brand-amber border-white' : 
              'bg-gray-500 border-gray-400'
            }`} />
          </button>
        );
      })}

      {/* Floating Bottom Sheet (compact preview) when a spot is clicked */}
      {selectedSpot && (
        <div 
          id="spot-bottom-sheet"
          className="absolute bottom-4 left-4 right-4 bg-brand-navy text-white rounded-2xl shadow-2xl p-4 border border-gray-800 z-20 flex gap-4 transform transition-all duration-300 animate-slide-up"
        >
          {/* Left Thumbnail (with availability badge) */}
          <div className="relative w-24 h-24 rounded-xl overflow-hidden shrink-0 bg-gray-900">
            <img 
              src={selectedSpot.images[0]} 
              alt={selectedSpot.name} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            {/* Floating availability indicator */}
            <div className={`absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded-full text-[8px] font-extrabold uppercase tracking-wide ${
              selectedSpot.availability === 'available' ? 'bg-brand-mint text-brand-navy' :
              selectedSpot.availability === 'limited' ? 'bg-brand-amber text-brand-navy' :
              'bg-gray-500 text-white'
            }`}>
              {selectedSpot.availability === 'available' ? 'Available' :
               selectedSpot.availability === 'limited' ? `${selectedSpot.spotsLeft} Spots` : 'Full'}
            </div>
          </div>

          {/* Right Content */}
          <div className="flex flex-col justify-between grow min-w-0">
            <div>
              <div className="flex justify-between items-start gap-1">
                <h4 className="text-sm font-bold font-display truncate text-white">{selectedSpot.name}</h4>
                <div className="flex items-center text-brand-amber shrink-0 text-xs">
                  <span className="font-bold">★</span>
                  <span className="ml-[2px] font-mono leading-none">{selectedSpot.rating}</span>
                </div>
              </div>
              <p className="text-[11px] text-brand-muted truncate mt-0.5">{selectedSpot.address}</p>
              
              {/* Distance and specifications */}
              <div className="flex gap-2 items-center text-[10px] text-brand-muted font-mono mt-1.5">
                <span className="bg-white/10 px-1.5 py-0.5 rounded text-white">{selectedSpot.distance} away</span>
                {selectedSpot.isCovered && <span className="bg-white/5 px-1 py-0.5 rounded">Covered</span>}
                {selectedSpot.hasEVCharging && <span className="bg-brand-mint/10 text-brand-mint px-1 py-0.5 rounded">⚡ EV</span>}
              </div>
            </div>

            {/* Bottom Actions Row */}
            <div className="flex justify-between items-center mt-2 pt-2 border-t border-white/10">
              <div className="flex items-baseline">
                <span className="text-base font-bold font-mono text-brand-mint">${selectedSpot.pricePerHour}</span>
                <span className="text-brand-muted text-[10px] ml-0.5">/hr</span>
              </div>

              <button
                id="view-spot-btn"
                onClick={() => onViewSpotDetail(selectedSpot)}
                className="bg-brand-mint text-brand-navy hover:bg-brand-mint/90 font-bold text-xs px-3.5 py-1.5 rounded-lg flex items-center gap-1 transit-all shadow-md active:scale-95"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>View Detail</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
