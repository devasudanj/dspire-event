import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { Booking, BookingDraft } from '@/types';

const defaultDraft: BookingDraft = {
  venueId: '',
  date: '',
  startTime: '',
  durationHours: 2,
  attendees: 12,
  eventType: 'Birthday',
  food: false,
  tables: 0,
  addons: [],
  customerName: '',
  customerEmail: '',
  notes: '',
};

interface BookingState {
  draft: BookingDraft;
  confirmedBookings: Booking[];
  setDraft: (draft: Partial<BookingDraft>) => void;
  resetDraft: (venueId?: string) => void;
  addConfirmedBooking: (booking: Booking) => void;
}

export const useBookingStore = create<BookingState>()(
  persist(
    (set) => ({
      draft: defaultDraft,
      confirmedBookings: [],
      setDraft: (draft) => set((state) => ({ draft: { ...state.draft, ...draft } })),
      resetDraft: (venueId) =>
        set({
          draft: {
            ...defaultDraft,
            venueId: venueId ?? '',
          },
        }),
      addConfirmedBooking: (booking) =>
        set((state) => ({
          confirmedBookings: [booking, ...state.confirmedBookings],
        })),
    }),
    {
      name: 'dspire-booking-store',
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
