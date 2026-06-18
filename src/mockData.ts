import { ParkingSpot, ChatThread, Review, Booking } from './types';

export const MOCK_SPOTS: ParkingSpot[] = [
  {
    id: 'spot-1',
    name: 'Metro Gated Driveway',
    address: '452 Pine St, San Francisco, CA',
    lat: 38, // 38% from top of mock map
    lng: 42, // 42% from left of mock map
    distance: '180m',
    pricePerHour: 12,
    pricePerDay: 80,
    pricePerMonth: 1200,
    rating: 4.9,
    reviewsCount: 34,
    isCovered: true,
    hasEVCharging: false,
    hasAccess247: true,
    hasCCTV: true,
    hostName: 'Marcus Vance',
    hostAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80',
    hostResponseRate: '98% response · 4 min' ,
    images: [
      'https://images.unsplash.com/photo-1506521788701-1e13a72be594?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1573348722427-f1d6819fdf98?auto=format&fit=crop&w=800&q=80'
    ],
    availability: 'limited',
    spotsLeft: 2
  },
  {
    id: 'spot-2',
    name: 'Apex Underground Space',
    address: '601 Bush St, San Francisco, CA',
    lat: 48,
    lng: 25,
    distance: '340m',
    pricePerHour: 18,
    pricePerDay: 110,
    pricePerMonth: 1900,
    rating: 4.8,
    reviewsCount: 48,
    isCovered: true,
    hasEVCharging: true,
    hasAccess247: true,
    hasCCTV: true,
    hostName: 'Sarah Jenkins',
    hostAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80',
    hostResponseRate: '100% response · 2 min',
    images: [
      'https://images.unsplash.com/photo-1517524206127-48bbd363f3d7?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1573348722427-f1d6819fdf98?auto=format&fit=crop&w=800&q=80'
    ],
    availability: 'available'
  },
  {
    id: 'spot-3',
    name: 'SoMa Secured Parking Lot',
    address: '888 Howard St, San Francisco, CA',
    lat: 62,
    lng: 58,
    distance: '480m',
    pricePerHour: 9,
    pricePerDay: 60,
    pricePerMonth: 900,
    rating: 4.4,
    reviewsCount: 21,
    isCovered: false,
    hasEVCharging: false,
    hasAccess247: false,
    hasCCTV: true,
    hostName: 'Dan Kray',
    hostAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80',
    hostResponseRate: '92% response · 15 min',
    images: [
      'https://images.unsplash.com/photo-1590674899484-d564fa15889a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80'
    ],
    availability: 'available'
  },
  {
    id: 'spot-4',
    name: 'Chinatown Gated Port',
    address: '710 Clay St, San Francisco, CA',
    lat: 25,
    lng: 60,
    distance: '820m',
    pricePerHour: 15,
    pricePerDay: 95,
    pricePerMonth: 1500,
    rating: 4.6,
    reviewsCount: 19,
    isCovered: true,
    hasEVCharging: true,
    hasAccess247: true,
    hasCCTV: false,
    hostName: 'Marcus Vance',
    hostAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80',
    hostResponseRate: '98% response · 4 min',
    images: [
      'https://images.unsplash.com/photo-1573348722427-f1d6819fdf98?auto=format&fit=crop&w=800&q=80'
    ],
    availability: 'full'
  },
  {
    id: 'spot-5',
    name: 'Union Square Secure Space',
    address: '344 Post St, San Francisco, CA',
    lat: 44,
    lng: 78,
    distance: '1.2km',
    pricePerHour: 20,
    pricePerDay: 130,
    pricePerMonth: 2200,
    rating: 4.9,
    reviewsCount: 75,
    isCovered: true,
    hasEVCharging: true,
    hasAccess247: true,
    hasCCTV: true,
    hostName: 'Sarah Jenkins',
    hostAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80',
    hostResponseRate: '100% response · 2 min',
    images: [
      'https://images.unsplash.com/photo-1506521788701-1e13a72be594?auto=format&fit=crop&w=800&q=80'
    ],
    availability: 'limited',
    spotsLeft: 1
  }
];

export const MOCK_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    userName: 'Alex Riviera',
    userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&h=100&q=80',
    rating: 5,
    date: 'June 14, 2026',
    comment: 'Perfect location, exceptionally clean and secure entrance. The gate sensor worked instantly. Will definitely reserve here whenever I drive to downtown!'
  },
  {
    id: 'rev-2',
    userName: 'Elena Rostova',
    userAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&h=100&q=80',
    rating: 4,
    date: 'June 09, 2026',
    comment: 'Host was super quick to reply and helpful on directions. A tiny bit tight if you have a massive SUV, but fit my Tesla Model Y with zero issues!'
  },
  {
    id: 'rev-3',
    userName: 'Jimmy Zhao',
    userAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&h=100&q=80',
    rating: 5,
    date: 'May 28, 2026',
    comment: 'Great value for SF! Safe neighborhood, cameras everywhere, extremely convenient checkin code. highly recommend.'
  }
];

export const INITIAL_BOOKINGS: Booking[] = [
  {
    id: 'PK-9804',
    spot: MOCK_SPOTS[0],
    startTime: '2026-06-18T10:00:00.000Z',
    endTime: '2026-06-18T13:00:00.000Z',
    dateString: 'Today · June 18, 2026',
    durationText: '3 hours',
    totalPrice: 36,
    status: 'active',
    qrCode: 'QR_9804_SPOT_1',
    pin: '4821'
  },
  {
    id: 'PK-7261',
    spot: MOCK_SPOTS[1],
    startTime: '2026-06-20T14:00:00.000Z',
    endTime: '2026-06-20T18:00:00.000Z',
    dateString: 'Sat · June 20, 2026',
    durationText: '4 hours',
    totalPrice: 72,
    status: 'upcoming',
    qrCode: 'QR_7261_SPOT_2',
    pin: '9012'
  },
  {
    id: 'PK-1249',
    spot: MOCK_SPOTS[2],
    startTime: '2026-06-12T09:00:00.000Z',
    endTime: '2026-06-12T17:00:00.000Z',
    dateString: 'Fri · June 12, 2026',
    durationText: '8 hours',
    totalPrice: 72,
    status: 'completed',
    qrCode: 'QR_1249_SPOT_3',
    pin: '0554'
  }
];

export const INITIAL_THREADS: ChatThread[] = [
  {
    id: 'thread-1',
    contactName: 'Marcus Vance',
    contactAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80',
    lastMessage: 'Let me know if you need helper codes for the gate keypad!',
    unreadCount: 1,
    timestamp: '10:14 AM',
    spotName: 'Metro Gated Driveway',
    spotDate: 'June 18, 2026',
    messages: [
      { sender: 'driver', text: 'Hi Marcus, just parked. Do I need a physical fob to leave?', time: '10:05 AM' },
      { sender: 'host', text: 'Hey there! No physical fob needed. The ground loop sensor automatically triggers the gate when driving out.', time: '10:08 AM' },
      { sender: 'host', text: 'Let me know if you need helper codes for the gate keypad!', time: '10:10 AM' }
    ]
  },
  {
    id: 'thread-2',
    contactName: 'Sarah Jenkins',
    contactAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80',
    lastMessage: 'Awesome, everything was perfect. Thanks!',
    unreadCount: 0,
    timestamp: 'Yesterday',
    spotName: 'Apex Underground Space',
    spotDate: 'June 17, 2026',
    messages: [
      { sender: 'host', text: 'Your vehicle is approved for underground spot #24. The charging cable is ready.', time: '2:15 PM' },
      { sender: 'driver', text: 'Awesome, everything was perfect. Thanks!', time: '6:30 PM' }
    ]
  }
];
