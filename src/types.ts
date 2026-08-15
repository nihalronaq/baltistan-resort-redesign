export interface Room {
  id: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  image: string;
  secondaryImage?: string;
  features: string[];
  status: string;
  tier: 'residential' | 'deluxe' | 'executive';
}

export interface Experience {
  id: string;
  title: string;
  location: string;
  description: string;
  category: 'Mountain' | 'Desert' | 'Lakes' | 'Heritage' | 'Plateau';
  image: string;
  highlight: string;
}

export interface DiningService {
  id: string;
  title: string;
  category: string;
  description: string;
  hours: string;
  image: string;
  features: string[];
}

export interface EventType {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  capacity: string;
  image: string;
  features: string[];
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  category: 'Comfort' | 'Concierge' | 'Connectivity' | 'Wellness';
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Resort' | 'Rooms' | 'Landscapes' | 'Dining & Events';
  image: string;
  aspect?: 'landscape' | 'portrait' | 'square';
}

export interface Review {
  id: string;
  guestName: string;
  location: string;
  date: string;
  rating: number;
  comment: string;
  roomTypeStayed: string;
}

export interface BookingFormData {
  fullName: string;
  phone: string;
  email: string;
  checkInDate: string;
  checkOutDate: string;
  guestsCount: string;
  roomType: string;
  specialRequests?: string;
}
