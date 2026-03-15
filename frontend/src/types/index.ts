export type EventType =
  | 'Birthday'
  | 'Baby Shower'
  | 'Corporate'
  | 'Anniversary'
  | 'Get-together'
  | 'Other';

export type AddOnCode = 'magic-show' | 'decorations' | 'photography' | 'party-favors';

export interface AddOn {
  code: AddOnCode;
  name: string;
  description: string;
  price: number;
}

export interface TimeSlot {
  startTime: string;
  endTime: string;
  isAvailable: boolean;
  reason?: string | null;
}

export interface Availability {
  date: string;
  openTime: string;
  closeTime: string;
  slots: TimeSlot[];
}

export interface Venue {
  id: string;
  name: string;
  city: string;
  neighborhood: string;
  description: string;
  heroImage: string;
  gallery: string[];
  tags: string[];
  amenities: string[];
  eventTypes: EventType[];
  capacity: number;
  basePricePerHour: number;
  foodPricePerPerson: number;
  tablePrice: number;
  minBookingHours: number;
  maxBookingHours: number;
  openHour: number;
  closeHour: number;
  addOns: AddOn[];
}

export interface BookingDraft {
  venueId: string;
  date: string;
  startTime: string;
  durationHours: number;
  attendees: number;
  eventType: EventType;
  food: boolean;
  tables: number;
  addons: AddOnCode[];
  customerName: string;
  customerEmail: string;
  notes?: string;
}

export interface PriceLineItem {
  label: string;
  amount: number;
}

export interface BookingSummary {
  venueName: string;
  lineItems: PriceLineItem[];
  totalPrice: number;
}

export interface Booking {
  id: string;
  venueId: string;
  venueName: string;
  date: string;
  startTime: string;
  durationHours: number;
  attendees: number;
  eventType: EventType;
  food: boolean;
  tables: number;
  addons: AddOnCode[];
  customerName: string;
  customerEmail: string;
  notes?: string;
  totalPrice: number;
  createdAt: string;
}

export interface CreateBookingResponse {
  bookingId: string;
  totalPrice: number;
  summary: BookingSummary;
}

export interface VenueFilters {
  minPrice?: number;
  maxPrice?: number;
  minCapacity?: number;
  query?: string;
}
