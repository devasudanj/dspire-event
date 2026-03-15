import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchVenueById } from '@/api/venues';
import { useToastStore } from '@/app/toastStore';
import { BookingSummaryCard } from '@/components/shared/BookingSummaryCard';
import { EmptyState } from '@/components/shared/EmptyState';
import { ErrorState } from '@/components/shared/ErrorState';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Modal } from '@/components/ui/Modal';
import { useBookingStore } from '@/features/booking/bookingStore';
import { useCheckout } from '@/features/checkout/useCheckout';
import type { CreateBookingResponse, Venue } from '@/types';
import { formatCurrency } from '@/utils/currency';
import { formatDisplayDate } from '@/utils/date';

export function CheckoutPage() {
  const navigate = useNavigate();
  const { draft, resetDraft } = useBookingStore();
  const { submitting, error, confirmBooking } = useCheckout();
  const pushToast = useToastStore((state) => state.push);
  const [venue, setVenue] = useState<Venue | null>(null);
  const [success, setSuccess] = useState<CreateBookingResponse | null>(null);

  useEffect(() => {
    if (!draft.venueId) {
      return;
    }
    fetchVenueById(draft.venueId).then(setVenue).catch(() => undefined);
  }, [draft.venueId]);

  if (!draft.venueId) {
    return (
      <div className="page-shell">
        <EmptyState title="No booking draft yet" description="Start with a venue and build your booking before checking out." actionHref="/venues" actionLabel="Browse venues" />
      </div>
    );
  }

  if (!venue) {
    return <div className="page-shell"><Card className="p-6">Loading checkout...</Card></div>;
  }

  async function handleConfirm() {
    if (!venue) {
      return;
    }

    try {
      const response = await confirmBooking(venue.name);
      pushToast({ title: 'Booking confirmed', description: `Reference ${response.bookingId}` });
      setSuccess(response);
    } catch {
      return;
    }
  }

  return (
    <div className="page-shell grid gap-6 lg:grid-cols-[1fr_0.9fr]">
      <Card className="p-6">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-coral">Checkout</p>
        <h1 className="mt-3 font-['Space_Grotesk'] text-3xl font-bold text-ink">Review and confirm your booking</h1>
        <div className="mt-6 space-y-4 rounded-[1.75rem] bg-sand p-5 text-sm text-ink/75">
          <div className="flex items-center justify-between gap-4">
            <span>Venue</span>
            <strong>{venue.name}</strong>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span>Date</span>
            <strong>{formatDisplayDate(draft.date)}</strong>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span>Time</span>
            <strong>{draft.startTime} · {draft.durationHours} hr</strong>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span>Guests</span>
            <strong>{draft.attendees}</strong>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span>Event</span>
            <strong>{draft.eventType}</strong>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span>Contact</span>
            <strong>{draft.customerName}</strong>
          </div>
        </div>
        {error ? <div className="mt-5"><ErrorState message={error} /></div> : null}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Button onClick={handleConfirm} disabled={submitting}>
            {submitting ? 'Confirming...' : 'Confirm booking'}
          </Button>
          <Button variant="ghost" onClick={() => navigate(`/booking/${draft.venueId}`)}>
            Edit booking
          </Button>
        </div>
      </Card>

      <BookingSummaryCard venue={venue} draft={draft} />

      <Modal
        open={Boolean(success)}
        title="Booking confirmed"
        description={success ? `Your total is ${formatCurrency(success.totalPrice)}. Reference ${success.bookingId}.` : undefined}
        onClose={() => {
          resetDraft();
          navigate('/bookings');
        }}
      >
        <p className="text-sm leading-6 text-ink/70">
          The booking is stored locally in this demo app, and the backend has accepted the reservation. Payment and notifications can be added next.
        </p>
      </Modal>
    </div>
  );
}
