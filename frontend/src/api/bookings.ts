import { apiPost } from '@/api/client';
import type { BookingDraft, CreateBookingResponse } from '@/types';

export async function createBooking(payload: BookingDraft) {
  return apiPost<BookingDraft, CreateBookingResponse>('/api/bookings', payload);
}
