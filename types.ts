
export enum ProjectStatus {
  COMPLETED = 'Completed',
  ONGOING = 'Ongoing',
  UPCOMING = 'Upcoming'
}

export enum ProjectCategory {
  RESIDENTIAL = 'Residential',
  COMMERCIAL = 'Commercial',
  MIXED_USE = 'Mixed Use'
}

export interface ConnectivityPoint {
  label: string;
  distance: string;
}

export interface Project {
  id: string;
  name: string;
  category: ProjectCategory;
  status: ProjectStatus;
  description: string;
  highlights: string[];
  location: string;
  pricing: string;
  amenities: string[];
  mainImage: string;
  gallery: string[];
  brochureUrl: string;
  lat: number;
  lng: number;
  reraNumber?: string;
  connectivity?: ConnectivityPoint[];
}

export interface Enquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  projectId?: string;
  message: string;
  timestamp: number;
}
