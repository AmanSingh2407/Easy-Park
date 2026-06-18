import React, { useState, useEffect } from 'react';
import { ParkingSpot, Booking } from './types';
import { MOCK_SPOTS, INITIAL_BOOKINGS } from './mockData';

// Subscreen imports
import { 
  DriverHome, 
  SearchResultsList, 
  ListingDetail, 
  BookingDateTimePicker, 
  PaymentCheckout, 
  BookingConfirmation, 
  ActiveBookings 
} from './components/DriverScreens';

import { 
  HostListingWizard, 
  HostDashboard, 
  HostAvailabilityCalendar 
} from './components/HostScreens';

import { 
  OnboardingRoleSelect, 
  MessageThread, 
  RatingsReview, 
  ProfileSettings 
} from './components/CommonScreens';

import { 
  Search, Calendar, MessageCircle, User, LayoutDashboard, 
  PlusCircle, CalendarDays, Key, Sparkles, MapPin, 
  Smartphone, Signal, Battery, Eye, CheckSquare, Layers, 
  ShieldCheck, ArrowRightLeft, RefreshCw, Settings
} from 'lucide-react';

export default function App() {
  // App-level States
  const [role, setRole] = useState<'driver' | 'host'>('driver');
  const [screen, setScreen] = useState<string>('onboarding');
  const [spots, setSpots] = useState<ParkingSpot[]>(MOCK_SPOTS);
  const [bookings, setBookings] = useState<Booking[]>(INITIAL_BOOKINGS);
  const [selectedSpot, setSelectedSpot] = useState<ParkingSpot | null>(MOCK_SPOTS[0]);
  const [currentBookingProps, setCurrentBookingProps] = useState<{
    date: Date;
    startHour: number;
    duration: number;
    totalPrice: number;
  }>({
    date: new Date(2026, 5, 18),
    startHour: 10,
    duration: 3,
    totalPrice: 36
  });
  const [justConfirmedBooking, setJustConfirmedBooking] = useState<Booking | null>(null);
  const [alertMsg, setAlertMsg] = useState<string | null>(null);

  // Time ticking for the mobile phone status bar
  const [timeStr, setTimeStr] = useState('11:33 AM');
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      let hr = now.getHours();
      const min = now.getMinutes().toString().padStart(2, '0');
      const ampm = hr >= 12 ? 'PM' : 'AM';
      hr = hr % 12;
      hr = hr ? hr : 12; // 0 should be 12
      setTimeStr(`${hr}:${min} ${ampm}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  // Flush in-app temporary alerts
  const triggerAlert = (msg: string) => {
    setAlertMsg(msg);
    setTimeout(() => {
      setAlertMsg(null);
    }, 4000);
  };

  // Switch role and update appropriate default screen
  const handleRoleChange = (newRole: 'driver' | 'host') => {
    setRole(newRole);
    setScreen(newRole === 'driver' ? 'driver-home' : 'host-dashboard');
    triggerAlert(`Switched to active ${newRole.toUpperCase()} Mode!`);
  };

  // Inside Wizards publish listing callbacks
  const handlePublishListing = (newSpot: ParkingSpot) => {
    setSpots([newSpot, ...spots]);
    setSelectedSpot(newSpot);
    setScreen('host-dashboard');
    triggerAlert('Successfully Published & listed your primary spot!');
  };

  // Booking Flow callbacks
  const handleScheduleSelected = (
    date: Date, 
    startHour: number, 
    duration: number, 
    totalPrice: number
  ) => {
    setCurrentBookingProps({ date, startHour, duration, totalPrice });
    setScreen('payment');
  };

  const handlePaymentConfirmed = (newBooking: Booking) => {
    setBookings([newBooking, ...bookings]);
    setJustConfirmedBooking(newBooking);
    setScreen('confirmation');
    triggerAlert('Escrow payment verified! Spot reserved.');
  };

  // Host approval mock actions
  const handleApproveIncoming = () => {
    triggerAlert('Booking approved manually! Driver notified.');
  };

  const handleDeclineIncoming = () => {
    triggerAlert('Booking declined! Alternative suggests shared.');
  };

  // Rendering screen inside Phone mockup
  const renderScreenContent = () => {
    switch (screen) {
      case 'onboarding':
        return (
          <OnboardingRoleSelect 
            onSelectRole={handleRoleChange} 
            onSkip={() => setScreen('driver-home')} 
          />
        );

      // DRIVER SCREENS
      case 'driver-home':
        return (
          <DriverHome 
            spots={spots}
            selectedSpot={selectedSpot}
            onSelectSpot={setSelectedSpot}
            onViewSpot={(spot) => {
              setSelectedSpot(spot);
              setScreen('spot-detail');
            }}
            onToggleListView={() => setScreen('search-results')}
            onNavigateTo={setScreen}
          />
        );

      case 'search-results':
        return (
          <SearchResultsList 
            spots={spots} 
            onSelectSpot={(spot) => {
              setSelectedSpot(spot);
              setScreen('spot-detail');
            }} 
            onBack={() => setScreen('driver-home')} 
          />
        );

      case 'spot-detail':
        if (!selectedSpot) return <div className="p-4">No spot selected</div>;
        return (
          <ListingDetail 
            spot={selectedSpot} 
            onBack={() => setScreen('driver-home')} 
            onBookNow={() => setScreen('date-picker')} 
            onMessageHost={() => setScreen('chat')}
          />
        );

      case 'date-picker':
        if (!selectedSpot) return <div className="p-4">No spot selected</div>;
        return (
          <BookingDateTimePicker 
            spot={selectedSpot} 
            onBack={() => setScreen('spot-detail')} 
            onNext={handleScheduleSelected}
          />
        );

      case 'payment':
        if (!selectedSpot) return <div className="p-4">No spot selected</div>;
        return (
          <PaymentCheckout 
            spot={selectedSpot} 
            bookingDetail={currentBookingProps} 
            onBack={() => setScreen('date-picker')} 
            onConfirm={handlePaymentConfirmed}
          />
        );

      case 'confirmation':
        const confObj = justConfirmedBooking || bookings[0];
        return (
          <BookingConfirmation 
            booking={confObj} 
            onGetDirections={() => {
              triggerAlert('Directions loaded into apple/google Maps maps!');
              setScreen('bookings-dashboard');
            }} 
            onViewBooking={() => setScreen('bookings-dashboard')} 
          />
        );

      case 'bookings-dashboard':
        return (
          <ActiveBookings 
            bookings={bookings} 
            onSelectBooking={(b) => {
              triggerAlert(`Viewing Pass details for ${b.id}`);
              setJustConfirmedBooking(b);
              setScreen('confirmation');
            }} 
            onNavigateTo={setScreen} 
          />
        );

      // HOST SCREENS
      case 'host-wizard':
        return (
          <HostListingWizard 
            onBack={() => setScreen('host-dashboard')} 
            onPublish={handlePublishListing} 
          />
        );

      case 'host-dashboard':
        return (
          <HostDashboard 
            spots={spots} 
            bookings={bookings} 
            onToggleActive={(id, state) => triggerAlert(`Listing state updated: ${state ? 'Active' : 'Paused'}`)} 
            onAddListing={() => setScreen('host-wizard')} 
            onApproveBooking={handleApproveIncoming} 
            onDeclineBooking={handleDeclineIncoming}
            onNavigateTo={setScreen} 
          />
        );

      case 'host-calendar':
        return <HostAvailabilityCalendar />;

      // COMMONS SCREENS
      case 'chat':
        return <MessageThread />;

      case 'ratings-review':
        return <RatingsReview onSubmitted={() => setScreen('driver-home')} />;

      case 'profile':
        return (
          <ProfileSettings 
            role={role} 
            onRoleToggle={handleRoleChange} 
            onLogout={() => {
              setScreen('onboarding');
              triggerAlert('Signed out successfully.');
            }} 
          />
        );

      default:
        return <div className="p-4">Screen not found</div>;
    }
  };

  // Nav categories data for custom interactive side-nav triggers
  const screensList = [
    { id: 'onboarding', title: '1. Onboarding / Role selection', type: 'Common', icon: User },
    { id: 'driver-home', title: '2. Driver Home (Live Map)', type: 'Driver', icon: MapPin },
    { id: 'search-results', title: '3. Search results (List View)', type: 'Driver', icon: Search },
    { id: 'spot-detail', title: '4. Spot Details Page', type: 'Driver', icon: Eye },
    { id: 'date-picker', title: '5. Calendar Date/Time Picker', type: 'Driver', icon: Calendar },
    { id: 'payment', title: '6. Payment Secure Checkout', type: 'Driver', icon: ShieldCheck },
    { id: 'confirmation', title: '7. Monospace Invoice Confirmed', type: 'Driver', icon: CheckSquare },
    { id: 'bookings-dashboard', title: '8. Reservations Management', type: 'Driver', icon: Layers },
    { id: 'host-wizard', title: '9. 5-Step Listing Wizard', type: 'Host', icon: PlusCircle },
    { id: 'host-dashboard', title: '10. Hosting dashboard stats', type: 'Host', icon: LayoutDashboard },
    { id: 'host-calendar', title: '11. Availability Calendars', type: 'Host', icon: CalendarDays },
    { id: 'chat', title: '12. Messaging Threads UI', type: 'Common', icon: MessageCircle },
    { id: 'ratings-review', title: '13. Stars & Comments rating', type: 'Common', icon: Sparkles },
    { id: 'profile', title: '14. Profile & Role Toggle screen', type: 'Common', icon: Settings },
  ];

  return (
    <div className="min-screen w-full flex bg-[#0A0E1A] text-white overflow-hidden font-sans">
      
      {/* DESKTOP SIDE GUIDE & DEBUG PANEL */}
      <aside className="hidden lg:flex w-96 bg-[#11162A] border-r border-[#1F2644] flex-col overflow-y-auto no-scrollbar justify-between select-none shrink-0">
        <div className="p-5 space-y-5">
          {/* Brand header */}
          <div className="flex items-center gap-2.5">
            <div className="bg-brand-mint text-brand-navy p-2 rounded-xl shadow-lg">
              <Sparkles className="w-5 h-5 font-black stroke-[2.5]" />
            </div>
            <div>
              <h2 className="font-display font-black text-sm tracking-tight text-white leading-none">SpotShare</h2>
              <p className="text-[10px] text-brand-muted mt-1 leading-none font-semibold uppercase font-mono">Parking Marketplace</p>
            </div>
          </div>

          <div className="bg-white/5 p-3.5 rounded-xl border border-white/5 space-y-1 text-xs">
            <h4 className="font-bold text-[10px] text-brand-mint uppercase tracking-wider font-mono">Live Session Status</h4>
            <div className="flex justify-between items-center py-1 border-b border-white/5 font-mono text-[11px]">
              <span className="text-brand-muted">Active Platform</span>
              <span className="text-white font-extrabold bg-[#00C896]/15 text-brand-mint px-2 py-0.5 rounded uppercase text-[10px]">
                iOS & Android
              </span>
            </div>
            <div className="flex justify-between items-center py-1 border-b border-white/5 font-mono text-[11px]">
              <span className="text-brand-muted">Operating Mode</span>
              <button 
                onClick={() => handleRoleChange(role === 'driver' ? 'host' : 'driver')}
                className="text-white font-black flex items-center gap-1 hover:text-brand-mint transition-colors"
              >
                <ArrowRightLeft className="w-3 h-3 text-brand-mint animate-spin" style={{ animationDuration: '6s' }} />
                <span>{role.toUpperCase()} MODE</span>
              </button>
            </div>
            <div className="flex justify-between items-center pt-1 font-mono text-[11px]">
              <span className="text-brand-muted">Active spots count</span>
              <span className="text-white font-extrabold">{spots.length}</span>
            </div>
          </div>

          {/* SCREENS INTERACTIVE LIST */}
          <div className="space-y-2">
            <span className="text-[10px] uppercase font-black tracking-widest text-brand-muted font-mono block ml-1">
              Select screen (14 requested)
            </span>

            <div className="space-y-1">
              {screensList.map((sc) => {
                const isCurrent = screen === sc.id;
                const ScIcon = sc.icon;
                
                let chipColor = 'bg-blue-100 text-blue-800 text-[8px] px-1 rounded font-mono uppercase';
                if (sc.type === 'Driver') chipColor = 'bg-[#00C896]/20 text-[#00C896] text-[8px] px-1 rounded font-mono uppercase';
                if (sc.type === 'Host') chipColor = 'bg-[#F5A623]/25 text-[#F5A623] text-[9px] px-1 rounded font-mono uppercase';

                return (
                  <button
                    key={sc.id}
                    onClick={() => {
                      setScreen(sc.id);
                      triggerAlert(`Fast routed directly to ${sc.title}`);
                    }}
                    className={`w-full text-left p-2.5 rounded-xl text-xs font-semibold flex items-center justify-between border transition-all ${
                      isCurrent 
                        ? 'bg-brand-mint text-brand-navy border-brand-mint shadow-md scale-[1.01]' 
                        : 'bg-white/5 hover:bg-white/10 text-brand-muted border-transparent hover:text-white'
                    }`}
                  >
                    <div className="flex gap-2 items-center min-w-0">
                      <ScIcon className={`w-4 h-4 shrink-0 ${isCurrent ? 'text-brand-navy' : 'text-brand-muted'}`} />
                      <span className="truncate pr-1">{sc.title}</span>
                    </div>

                    {!isCurrent && (
                      <span className={chipColor}>{sc.type}</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-white/5 text-[10px] text-brand-muted font-mono flex flex-col gap-1">
          <p>Designed strictly for design specifications.</p>
          <p className="text-[9px] text-[#00C896] opacity-75">Authority & Confidence visual theme</p>
        </div>
      </aside>

      {/* CENTER EMULATION AREA */}
      <main className="flex-1 bg-[#0E111E] flex flex-col justify-center items-center p-4 relative min-h-screen">
        {/* Floating live alerts flash inside */}
        {alertMsg && (
          <div className="absolute top-6 bg-brand-mint text-brand-navy px-4 py-2.5 rounded-xl shadow-2xl font-mono text-xs font-black z-50 flex items-center gap-2 border border-white/10 animate-slide-up">
            <Sparkles className="w-4 h-4 animate-spin shrink-0" />
            <span>{alertMsg}</span>
          </div>
        )}

        {/* MOBILE IPHONE DEVICE DRAWFRAME CONTAINER */}
        <div className="relative w-[375px] h-[760px] bg-brand-navy rounded-[40px] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.85)] border-8 border-[#2E354F] flex flex-col overflow-hidden ring-1 ring-white/15">
          {/* iOS cellular and system status top notch */}
          <div className="absolute top-0 inset-x-0 h-10 bg-brand-navy z-40 rounded-t-[30px] flex justify-between items-center px-6 text-[10px] font-bold text-white/90 select-none">
            <span className="font-semibold font-mono">{timeStr}</span>
            {/* Camera notch */}
            <div className="w-20 h-4 bg-black rounded-b-xl absolute left-1/2 transform -translate-x-1/2 top-0" />
            
            <div className="flex gap-1.5 items-center">
              <Signal className="w-3 h-3 text-[#00C896]" />
              <div className="text-[9px] font-mono tracking-widest text-[#00C896]">5G</div>
              <Battery className="w-4 h-4" />
            </div>
          </div>

          {/* ACTIVE EMULATOR CONTENT BODY SCREEN */}
          <div className="flex-1 bg-[#F7F8FC] pt-10 pb-16 relative overflow-hidden text-brand-navy">
            {renderScreenContent()}
          </div>

          {/* SHARED DUAL NAVIGATIONAL BAR AT BOTTOM */}
          {screen !== 'onboarding' && screen !== 'host-wizard' && screen !== 'confirmation' && screen !== 'ratings-review' && (
            <nav className="absolute bottom-4 inset-x-0 bg-brand-navy text-white h-[60px] z-40 border-t border-white/5 px-4 flex justify-between items-center font-sans">
              {role === 'driver' ? (
                // Driver Nav Tabs (Home, Bookings, Messages, Profile) - Max 5
                <>
                  <button 
                    onClick={() => setScreen('driver-home')}
                    className={`flex flex-col items-center gap-0.5 flex-1 transition-colors ${screen === 'driver-home' ? 'text-brand-mint' : 'text-brand-muted hover:text-white'}`}
                  >
                    <Search className="w-4 h-4 stroke-[2.5]" />
                    <span className="text-[9px] font-black tracking-tight leading-none uppercase mt-0.5">Home</span>
                  </button>

                  <button 
                    onClick={() => setScreen('bookings-dashboard')}
                    className={`flex flex-col items-center gap-0.5 flex-1 transition-colors ${screen === 'bookings-dashboard' ? 'text-brand-mint' : 'text-brand-muted hover:text-white'}`}
                  >
                    <Calendar className="w-4 h-4 stroke-[2.5]" />
                    <span className="text-[9px] font-black tracking-tight leading-none uppercase mt-0.5">Bookings</span>
                  </button>

                  <button 
                    onClick={() => setScreen('chat')}
                    className={`flex flex-col items-center gap-0.5 flex-1 transition-colors ${screen === 'chat' ? 'text-brand-mint' : 'text-brand-muted hover:text-white'}`}
                  >
                    <MessageCircle className="w-4 h-4 stroke-[2.5]" />
                    <span className="text-[9px] font-black tracking-tight leading-none uppercase mt-0.5">Messages</span>
                  </button>

                  <button 
                    onClick={() => setScreen('profile')}
                    className={`flex flex-col items-center gap-0.5 flex-1 transition-colors ${screen === 'profile' ? 'text-brand-mint' : 'text-brand-muted hover:text-white'}`}
                  >
                    <User className="w-4 h-4 stroke-[2.5]" />
                    <span className="text-[9px] font-black tracking-tight leading-none uppercase mt-0.5">Profile</span>
                  </button>
                </>
              ) : (
                // Host Nav Tabs (Dashboard, Listings, Calendar, Messages, Profile)
                <>
                  <button 
                    onClick={() => setScreen('host-dashboard')}
                    className={`flex flex-col items-center gap-0.5 flex-1 transition-colors ${screen === 'host-dashboard' ? 'text-brand-mint' : 'text-brand-muted hover:text-white'}`}
                  >
                    <LayoutDashboard className="w-4 h-4 stroke-[2.5]" />
                    <span className="text-[9px] font-black tracking-tight leading-none uppercase mt-0.5 font-bold">Dashboard</span>
                  </button>

                  <button 
                    onClick={() => setScreen('host-wizard')}
                    className={`flex flex-col items-center gap-0.5 flex-1 transition-colors ${screen === 'host-wizard' ? 'text-brand-mint' : 'text-brand-muted hover:text-white'}`}
                  >
                    <PlusCircle className="w-4 h-4 stroke-[2.5]" />
                    <span className="text-[9px] font-black tracking-tight leading-none uppercase mt-0.5 font-bold">Add Spot</span>
                  </button>

                  <button 
                    onClick={() => setScreen('host-calendar')}
                    className={`flex flex-col items-center gap-0.5 flex-1 transition-colors ${screen === 'host-calendar' ? 'text-brand-mint' : 'text-brand-muted hover:text-white'}`}
                  >
                    <CalendarDays className="w-4 h-4 stroke-[2.5]" />
                    <span className="text-[9px] font-black tracking-tight leading-none uppercase mt-0.5 font-bold">Calendar</span>
                  </button>

                  <button 
                    onClick={() => setScreen('chat')}
                    className={`flex flex-col items-center gap-0.5 flex-1 transition-colors ${screen === 'chat' ? 'text-brand-mint' : 'text-brand-muted hover:text-white'}`}
                  >
                    <MessageCircle className="w-4 h-4 stroke-[2.5]" />
                    <span className="text-[9px] font-black tracking-tight leading-none uppercase mt-0.5 font-bold font-mono">Chat</span>
                  </button>

                  <button 
                    onClick={() => setScreen('profile')}
                    className={`flex flex-col items-center gap-0.5 flex-1 transition-colors ${screen === 'profile' ? 'text-brand-mint' : 'text-brand-muted hover:text-white'}`}
                  >
                    <User className="w-4 h-4 stroke-[2.5]" />
                    <span className="text-[9px] font-black tracking-tight leading-none uppercase mt-0.5 font-bold">Profile</span>
                  </button>
                </>
              )}
            </nav>
          )}

          {/* Space bar home pill at bottom of phone mockup */}
          <div className="absolute bottom-0 inset-x-0 h-4 bg-brand-navy z-45 rounded-b-[40px] flex items-center justify-center select-none pointer-events-none">
            <div className="w-32 h-1 bg-white/70 rounded-full" />
          </div>
        </div>

        {/* Small helpful hint on how to click around */}
        <p className="mt-4 text-[10px] text-brand-muted font-mono select-none flex items-center gap-1.5 justify-center">
          <span>💡 PRO TIP:</span>
          <span>Click on pins, checkout pages, calendar blocks, or use the left manual override routing.</span>
        </p>
      </main>
    </div>
  );
}
