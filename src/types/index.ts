// Shared data models. Replace the demo data in /src/data and /src/config
// with real client content — UI components only depend on these types.

export type PortfolioCategory =
  | 'weddings'
  | 'pre-weddings'
  | 'engagements'
  | 'portraits'
  | 'events'
  | 'lifestyle';

export interface PortfolioItem {
  id: string;
  title: string;
  caption: string;
  category: PortfolioCategory;
  /** Unsplash photo id or absolute image URL */
  image: string;
  /** Visual size in the editorial grid */
  layout: 'tall' | 'wide' | 'square';
  location?: string;
}

export interface ServicePackage {
  id: string;
  title: string;
  eventType: EventType;
  /** Starting price in INR — DEMO PRICE */
  priceFrom: number;
  summary: string;
  features: string[];
  image: string;
  featured?: boolean;
}

export type EventType =
  | 'Wedding'
  | 'Pre-Wedding'
  | 'Engagement'
  | 'Birthday'
  | 'Corporate Event'
  | 'Portrait'
  | 'Other';

export type BookingStatus = 'booked' | 'blocked';

export interface BookingRecord {
  id: string;
  /** ISO date, YYYY-MM-DD */
  date: string;
  status: BookingStatus;
  service: EventType | 'Personal / Unavailable';
  clientName?: string;
  location?: string;
  notes?: string;
}

export type EnquiryStatus = 'new' | 'contacted' | 'converted' | 'closed';

export interface Enquiry {
  id: string;
  createdAt: string;
  fullName: string;
  phone: string;
  email: string;
  eventType: EventType;
  preferredDate: string;
  location: string;
  budget: string;
  message: string;
  status: EnquiryStatus;
  source: 'booking' | 'contact';
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  event: string;
  image: string;
}

export interface Film {
  id: string;
  title: string;
  category: string;
  youtubeId: string;
  poster: string;
  duration?: string;
  /** Attribution for third-party sample videos */
  credit: string;
}

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export interface InstagramPost {
  id: string;
  image: string;
  alt: string;
  likes: number;
}

export type DayState = 'available' | 'booked' | 'unavailable' | 'past';
