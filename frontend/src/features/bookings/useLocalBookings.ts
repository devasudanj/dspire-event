import { useBookingStore } from '@/features/booking/bookingStore';

export function useLocalBookings() {
  return useBookingStore((state) => state.confirmedBookings);
}
