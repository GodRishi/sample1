
import { Project, ProjectCategory, ProjectStatus } from './types';

export const INITIAL_PROJECTS: Project[] = [
  {
    id: '1',
    name: 'Mehta Horizon',
    category: ProjectCategory.RESIDENTIAL,
    status: ProjectStatus.ONGOING,
    description: 'A masterpiece of contemporary architecture, Mehta Horizon redefines luxury living in the heart of the city. These sky-villas offer panoramic views and bespoke interiors designed for the discerning few. Experience an unparalleled lifestyle where every detail is meticulously crafted.',
    highlights: ['Bespoke Interior Design', 'Private Elevators', 'Rooftop Infinity Pool', 'Gold-plated fixtures'],
    location: 'Worli, Mumbai',
    pricing: 'Starting at ₹8.5 Cr',
    amenities: ['Olympic-size Pool', 'Sky Lounge', 'Concierge 24/7', 'Private Theatre', 'Smart Home Tech'],
    mainImage: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=80'
    ],
    brochureUrl: '#',
    lat: 19.0176,
    lng: 72.8172,
    reraNumber: 'P51900012345',
    connectivity: [
      { label: 'Eastern Express Highway', distance: '5 mins' },
      { label: 'International Airport', distance: '25 mins' },
      { label: 'Business District', distance: '10 mins' }
    ]
  },
  {
    id: '2',
    name: 'The Imperial Heights',
    category: ProjectCategory.MIXED_USE,
    status: ProjectStatus.COMPLETED,
    description: 'Winner of the Architectural Excellence Award 2023, Imperial Heights combines premium commercial spaces with ultra-luxury residences. Its glass-façade architecture stands as a landmark of modern Mumbai.',
    highlights: ['LEED Gold Certified', 'Double Height Lobby', 'High-Speed Elevators', 'Integrated Security'],
    location: 'Bandra Kurla Complex, Mumbai',
    pricing: 'Leasing from ₹450/sqft',
    amenities: ['Business Lounge', 'Coffee Shop', 'Smart Parking', 'Fitness Center', 'Retail Plaza'],
    mainImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=800&q=80'
    ],
    brochureUrl: '#',
    lat: 19.0607,
    lng: 72.8633,
    reraNumber: 'P51800098765',
    connectivity: [
      { label: 'Bandra-Worli Sea Link', distance: '2 mins' },
      { label: 'BKC Metro Station', distance: '1 min' }
    ]
  },
  {
    id: '3',
    name: 'Mehta Aranya',
    category: ProjectCategory.RESIDENTIAL,
    status: ProjectStatus.UPCOMING,
    description: 'Where nature meets urban luxury. Mehta Aranya is an oasis of calm featuring vast green spaces and sustainable design principles, overlooking the serene Powai lake.',
    highlights: ['70% Green Coverage', 'Rainwater Harvesting', 'Yoga Pavilions', 'Lake View Residences'],
    location: 'Powai, Mumbai',
    pricing: 'Pre-launch bookings open',
    amenities: ['Nature Trail', 'Organic Garden', 'Meditation Deck', 'Pet Park', 'Clubhouse'],
    mainImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    gallery: [],
    brochureUrl: '#',
    lat: 19.1176,
    lng: 72.9060,
    reraNumber: 'P51700024680',
    connectivity: [
      { label: 'LBS Marg', distance: '2 mins' },
      { label: 'Powai Lake Promenade', distance: '5 mins walking' }
    ]
  }
];

export const TRUST_INDICATORS = [
  { label: 'Years of Experience', value: '25+' },
  { label: 'Projects Delivered', value: '45' },
  { label: 'Square Feet Built', value: '12M+' },
  { label: 'Happy Families', value: '8500+' }
];
