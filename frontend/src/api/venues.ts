import { apiGet } from '@/api/client';
import type { Availability, Venue, VenueFilters } from '@/types';

export async function fetchVenues(filters: VenueFilters = {}) {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== '' && value !== null) {
      params.set(key, String(value));
    }
  });
  const query = params.toString();
  return apiGet<Venue[]>(`/api/venues${query ? `?${query}` : ''}`);
}

export async function fetchVenueById(id: string) {
  return apiGet<Venue>(`/api/venues/${id}`);
}

export async function fetchVenueAvailability(id: string, date: string) {
  return apiGet<Availability>(`/api/venues/${id}/availability?date=${date}`);
}
