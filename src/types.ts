export interface ParkingSpot {
  id: string;
  name: string;
  address: string;
  lat: number; // For SVG high-fidelity dynamic map
  lng: number; // For SVG high-fidelity dynamic map
  distance: string; // e.g. "250m"
  pricePerHour: number;
  pricePerDay: number;
  pricePerMonth: number;
  rating: number;
  reviewsCount: number;
  isCovered: boolean;
  hasEVCharging: boolean;
  hasAccess247: boolean;
  hasCCTV: boolean;
  hostName: string;
  hostAvatar: string;
  hostResponseRate: string;
  images: string[];
  availability: 'available' | 'limited' | 'full'; 
  spotsLeft?: number;
}

export interface Booking {
  id: string;
  spot: ParkingSpot;
  startTime: string; // Date string or format
  endTime: string;
  dateString: string;
  durationText: string;
  totalPrice: number;
  status: 'active' | 'upcoming' | 'completed';
  qrCode: string;
  pin: string;
}

export interface ChatMessage {
  sender: 'driver' | 'host';
  text: string;
  time: string;
}

export interface ChatThread {
  id: string;
  contactName: string;
  contactAvatar: string;
  lastMessage: string;
  unreadCount: number;
  timestamp: string;
  spotName: string;
  spotDate: string;
  messages: ChatMessage[];
}

export interface Review {
  id: string;
  userName: string;
  userAvatar: string;
  rating: number;
  date: string;
  comment: string;
}
