import { Room, Experience, DiningService, EventType, ServiceItem, GalleryItem, Review } from '../types';
import deluxe01 from '../assets/images/deluxe-01.jpg';
import deluxe02 from '../assets/images/deluxe-02.jpg';
import executive01 from '../assets/images/executive-01.jpg';
import executive02 from '../assets/images/executive-02.jpg';
import gallery01 from '../assets/images/gallery-01.jpg';
import gallery02 from '../assets/images/gallery-02.jpg';
import gallery03 from '../assets/images/gallery-03.jpg';
import gallery04 from '../assets/images/gallery-04.jpg';
import gallery05 from '../assets/images/gallery-05.jpg';

export const RESORT_INFO = {
  name: 'Baltistan Resort',
  tagline: 'The Art of Mountain Escape',
  subtitle: 'A Sanctuary of Elevated Alpine Serenity in Skardu',
  phone: '+92 5815 452252',
  phoneClean: '+925815452252',
  additionalPhone: '0346 9163135',
  whatsappClean: '923469163135',
  email: 'info@baltistanresort.com',
  address: 'Skardu, Gilgit-Baltistan, Pakistan',
  checkInNotice: 'Standard Check-in: 14:00 PKT',
  checkOutNotice: 'Standard Check-out: 12:00 PKT',
  disclaimer:
    'Room rates, custom meal requests, and local guided excursion arrangements are confirmed upon direct reservation inquiry with the resort management.',
};

export const ROOMS_DATA: Room[] = [
  {
    id: 'residential',
    name: 'Residential Room',
    category: 'Cozy Mountain Comfort',
    tagline: 'Refined Simplicity & Warm Alpine Rest',
    description:
      'Comfortable, warm and thoughtfully equipped residential quarters designed for peaceful mountain relaxation after long Karakoram excursions.',
    image:
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=85',
    secondaryImage:
      'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1000&q=80',
    features: [
      'Queen or Twin plush bedding configuration',
      'En-suite modern hot water bathroom',
      'Flat-screen LED television & Wi-Fi',
      'Warm wood finishes & central heating',
      'Daily housekeeping & room service',
    ],
    status: 'Available on Direct Enquiry',
    tier: 'residential',
  },
  {
    id: 'deluxe',
    name: 'Deluxe Room',
    category: 'Panoramic Comfort',
    tagline: 'Scenic Mountain Vistas & Elevated Hospitality',
    description:
      'Spacious and tastefully curated rooms offering serene views of Skardu’s majestic peaks, tailored for discerning travelers.',
    image: deluxe01,
    secondaryImage: deluxe02,
    features: [
      'Panoramic mountain vista windows',
      'High-speed Wi-Fi & LED entertainment',
      'Dedicated work desk & seating lounge',
      'Complimentary hot beverage kettle set',
      'Premium bath amenities & round-the-clock service',
    ],
    status: 'High Demand — Reserve in Advance',
    tier: 'deluxe',
  },
  {
    id: 'executive',
    name: 'Executive Suite',
    category: 'Signature Luxury',
    tagline: 'Grand Alpine Elegance & Karakoram Horizon',
    description:
      'Our premier suite tier, designed for ultimate relaxation, corporate leaders, and celebratory mountain journeys in Gilgit-Baltistan.',
    image: executive01,
    secondaryImage: executive02,
    features: [
      'Generous living salon & vanity setup',
      'Floor-to-ceiling panoramic views',
      'Luxury king-size bed with orthopedic mattress',
      'Priority concierge & in-suite dining option',
      'Executive espresso & herbal tea bar',
    ],
    status: 'Exclusive Signature Suite',
    tier: 'executive',
  },
];

export const EXPERIENCES_DATA: Experience[] = [
  {
    id: 'exp-1',
    title: 'Karakoram Peak Horizons',
    location: 'Skardu Valley Viewpoints',
    category: 'Mountain',
    description:
      'Witness sunrises illuminating K2 gateway ridges and surrounding 7,000m snow-crested summits right from Skardu’s high vantage points.',
    image:
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85',
    highlight: 'Majestic Karakoram Panorama',
  },
  {
    id: 'exp-2',
    title: 'Katpana Cold Desert Safari',
    location: 'Katpana Desert, Skardu',
    category: 'Desert',
    description:
      'Explore one of the highest high-altitude cold sand deserts in the world, with rolling dunes juxtaposed against jagged snow peaks.',
    image:
      'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1200&q=85',
    highlight: 'Rare High-Altitude Cold Dunes',
  },
  {
    id: 'exp-3',
    title: 'Kachura & Shangrila Lakes',
    location: 'Lower & Upper Kachura',
    category: 'Lakes',
    description:
      'Serene crystal turquoise waters surrounded by wild apricot orchards, historic pavilions, and peaceful wooden boat rides.',
    image:
      'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=85',
    highlight: 'Pristine Glacial Waters',
  },
  {
    id: 'exp-4',
    title: 'Kharpocho & Shigar Fort Heritage',
    location: 'Historic Baltistan',
    category: 'Heritage',
    description:
      'Step into centuries-old Tibetan and Balti architecture, wooden carved royal palaces, and historic mountain fortresses overlooking the Indus.',
    image:
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=85',
    highlight: 'Royal Balti History',
  },
  {
    id: 'exp-5',
    title: 'Deosai National Park Wilderness',
    location: 'Deosai Plains Plateau',
    category: 'Plateau',
    description:
      'Excursions to the "Land of Giants", the second highest alpine plateau on earth, blanketed with wildflowers, crystal streams, and Sheosar Lake.',
    image:
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=85',
    highlight: 'High Alpine Wilderness Safari',
  },
];

export const DINING_DATA: DiningService[] = [
  {
    id: 'dine-1',
    title: 'Mountain Sunrise Breakfast',
    category: 'Buffet & A la Carte',
    description:
      'Start your mountain morning with freshly baked local breads, continental classics, eggs prepared to order, and hot Karakoram herbal teas.',
    hours: '07:00 – 10:30 PKT',
    image:
      'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=1000&q=85',
    features: ['Fresh seasonal fruits & juices', 'Traditional local flatbreads', 'Specialty teas & artisanal coffee'],
  },
  {
    id: 'dine-2',
    title: 'Lawn & Terrace Afternoon High Tea',
    category: 'Outdoor Relaxation',
    description:
      'Unwind in the landscaped resort garden with scenic Karakoram backdrop, savory pastries, fresh Skardu walnuts, and mountain chai.',
    hours: '15:30 – 18:30 PKT',
    image:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=85',
    features: ['Mountain view garden seating', 'Artisanal sweet & savory finger bites', 'Herbal green & Kashmiri chai'],
  },
  {
    id: 'dine-3',
    title: 'Curated In-Room Dining',
    category: 'Private Residence Service',
    description:
      'Enjoy freshly prepared Pakistani specialties, warm soups, and comforting continental meals served directly in the comfort of your suite.',
    hours: '11:00 – 23:00 PKT',
    image:
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=85',
    features: ['Prompt in-room delivery', 'Warming soups & grilled mains', 'Personalized dietary accommodation'],
  },
  {
    id: 'dine-4',
    title: 'Bespoke Event Banquets & Barbecues',
    category: 'Gatherings & Groups',
    description:
      'Customized banquet menus, live outdoor evening grills, and celebratory group dinners arranged upon advance reservation.',
    hours: 'Upon Prior Booking',
    image:
      'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1000&q=85',
    features: ['Live barbecue garden evenings', 'Multi-course celebratory feasts', 'Custom corporate & family packages'],
  },
];

export const EVENTS_DATA: EventType[] = [
  {
    id: 'event-1',
    title: 'Destination Mountain Weddings',
    subtitle: 'Romantic Celebrations Amidst the Karakoram',
    description:
      'Create timeless memories with an outdoor lawn wedding or elegant indoor reception against the awe-inspiring backdrop of Skardu’s mountains.',
    capacity: 'Up to 250 Guests',
    image:
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85',
    features: [
      'Scenic garden ceremony lawn',
      'Bespoke catering & banquet menus',
      'Dedicated on-site support coordinator',
      'Comfortable guest suite accommodations',
    ],
  },
  {
    id: 'event-2',
    title: 'Corporate Summits & Retreats',
    subtitle: 'Productive Conferences in a Serene Setting',
    description:
      'Inspire your leadership team with distraction-free conference facilities, high-speed Wi-Fi, audio-visual support, and customized coffee breaks.',
    capacity: '15 – 100 Delegates',
    image:
      'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=85',
    features: [
      'Audio-visual projection equipment',
      'High-speed Wi-Fi connectivity',
      'Tea break & executive luncheon catering',
      'Quiet executive breakout spaces',
    ],
  },
  {
    id: 'event-3',
    title: 'Private Family & Milestone Gatherings',
    subtitle: 'Exclusive Celebrations & Tour Group Dinners',
    description:
      'From anniversary dinners and birthday parties to tour group welcome banquets, our hospitality team curates memorable occasions.',
    capacity: '10 – 80 Guests',
    image:
      'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=85',
    features: [
      'Private dining setups',
      'Specialty celebration cakes & decoration',
      'Sound & acoustic support',
      'Flexible indoor / lawn setups',
    ],
  },
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'serv-1',
    title: '24/7 Front Desk & Concierge',
    description: 'Round-the-clock front desk assistance, check-in coordination, and local Skardu travel guidance.',
    iconName: 'Clock',
    category: 'Concierge',
  },
  {
    id: 'serv-2',
    title: 'High-Speed Wi-Fi',
    description: 'Reliable internet connection across resort guest rooms, lobby lounge, and conference areas.',
    iconName: 'Wifi',
    category: 'Connectivity',
  },
  {
    id: 'serv-3',
    title: 'Central Heating & Hot Water',
    description: 'Reliable heating and 24-hour hot water showers essential for crisp mountain evenings in Skardu.',
    iconName: 'Flame',
    category: 'Comfort',
  },
  {
    id: 'serv-4',
    title: 'Landscaped Garden & Lawn',
    description: 'Well-maintained outdoor green spaces with seating to soak in sunny alpine mornings and starry nights.',
    iconName: 'Trees',
    category: 'Wellness',
  },
  {
    id: 'serv-5',
    title: 'Excursion & Transport Guidance',
    description: 'Recommendations for local 4x4 jeeps, Deosai safari drivers, and Shangrila excursion itineraries.',
    iconName: 'Compass',
    category: 'Concierge',
  },
  {
    id: 'serv-6',
    title: 'Secure On-Site Parking',
    description: 'Spacious and monitored private vehicular parking for guest cars, tourist vans, and expedition jeeps.',
    iconName: 'Car',
    category: 'Comfort',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-1',
    title: 'Resort Architecture & Mountain Backdrop',
    category: 'Resort',
    image: gallery01,
    aspect: 'landscape',
  },
  {
    id: 'g-2',
    title: 'Deluxe Suite Interior Atmosphere',
    category: 'Rooms',
    image: gallery02,
    aspect: 'portrait',
  },
  {
    id: 'g-3',
    title: 'Scenic Skardu Valley Panorama',
    category: 'Landscapes',
    image: gallery03,
    aspect: 'landscape',
  },
  {
    id: 'g-4',
    title: 'Executive Suite Master Bedroom',
    category: 'Rooms',
    image: gallery04,
    aspect: 'square',
  },
  {
    id: 'g-5',
    title: 'Katpana Cold Desert Sunset',
    category: 'Landscapes',
    image: gallery05,
    aspect: 'portrait',
  },
  {
    id: 'g-6',
    title: 'Upper Kachura Lake Reflection',
    category: 'Landscapes',
    image:
      'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=85',
    aspect: 'landscape',
  },
  {
    id: 'g-7',
    title: 'Garden Lawn Afternoon High Tea',
    category: 'Dining & Events',
    image:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=85',
    aspect: 'square',
  },
  {
    id: 'g-8',
    title: 'Evening Mountain Twilight at the Resort',
    category: 'Resort',
    image:
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=85',
    aspect: 'landscape',
  },
];

export const REVIEWS_DATA: Review[] = [
  {
    id: 'rev-1',
    guestName: 'Tariq Mehmood & Family',
    location: 'Islamabad, Pakistan',
    date: 'June 2024',
    rating: 5,
    roomTypeStayed: 'Executive Suite',
    comment:
      'Our stay at Baltistan Resort in Skardu was truly memorable. The views of the mountains from the room were breathtaking, and the hot water and staff hospitality made our family vacation completely hassle-free.',
  },
  {
    id: 'rev-2',
    guestName: 'Ayesha & Zayd Khan',
    location: 'Lahore, Pakistan',
    date: 'August 2024',
    rating: 5,
    roomTypeStayed: 'Deluxe Room',
    comment:
      'Great location for exploring Katpana Desert and Shangrila. The peaceful garden lawn was our favorite spot to relax after full days of sightseeing. Highly recommended!',
  },
  {
    id: 'rev-3',
    guestName: 'Bilal Farooq (Tour Leader)',
    location: 'Karachi, Pakistan',
    date: 'September 2024',
    rating: 5,
    roomTypeStayed: 'Group Booking / Residential',
    comment:
      'Organized a group tour of 18 travelers. The management handled our check-ins, breakfast, and parking smoothly. Very cooperative and hospitable team in Skardu.',
  },
];
