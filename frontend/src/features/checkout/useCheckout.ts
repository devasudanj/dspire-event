import { useState } from 'react';
import { createBooking } from '@/api/bookings';
import { useBookingStore } from '@/features/booking/bookingStore';
import type { Booking } from '@/types';

export function useCheckout() {
  const { draft, addConfirmedBooking } = useBookingStore();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function confirmBooking(venueName: string) {
    setSubmitting(true);
    setError(null);
    try {
      const response = await createBooking(draft);
      const booking: Booking = {
        id: response.bookingId,
        venueId: draft.venueId,
        venueName,
        date: draft.date,
        startTime: draft.startTime,
        durationHours: draft.durationHours,
        attendees: draft.attendees,
        eventType: draft.eventType,
        food: draft.food,
        tables: draft.tables,
        addons: draft.addons,
        customerName: draft.customerName,
        customerEmail: draft.customerEmail,
        notes: draft.notes,
        totalPrice: response.totalPrice,
        createdAt: new Date().toISOString(),
      };
      addConfirmedBooking(booking);
      return response;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unable to confirm booking';
      setError(message);
      throw err;
    } finally {
      setSubmitting(false);
    }
  }

  return {
    submitting,
    error,
    confirmBooking,
  };
}
