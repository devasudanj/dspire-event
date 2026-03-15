import { EmptyState } from '@/components/shared/EmptyState';
import { Card } from '@/components/ui/Card';
import { useLocalBookings } from '@/features/bookings/useLocalBookings';
import { formatCurrency } from '@/utils/currency';
import { formatDisplayDate } from '@/utils/date';

export function BookingsPage() {
  const bookings = useLocalBookings();

  return (
    <div className="page-shell space-y-6">
      <section>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-coral">My bookings</p>
        <h1 className="mt-3 section-heading">Recent bookings from this device.</h1>
      </section>

      {bookings.length === 0 ? (
        <EmptyState
          title="No bookings yet"
          description="Confirmed bookings from this demo appear here. Start with a venue, complete checkout, and come back to this screen."
          actionHref="/venues"
          actionLabel="Book a venue"
        />
      ) : (
        <div className="grid gap-4">
          {bookings.map((booking) => (
            <Card key={booking.id} className="p-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h2 className="font-['Space_Grotesk'] text-2xl font-bold text-ink">{booking.venueName}</h2>
                  <p className="mt-2 text-sm text-ink/65">
                    {formatDisplayDate(booking.date)} · {booking.startTime} · {booking.durationHours} hr · {booking.attendees} guests
                  </p>
                  <p className="mt-2 text-sm text-ink/65">{booking.eventType} · {booking.customerEmail}</p>
                </div>
                <div className="rounded-[1.5rem] bg-sand px-4 py-3 text-right">
                  <p className="text-xs uppercase tracking-[0.2em] text-ink/45">Total</p>
                  <p className="mt-1 text-xl font-bold text-ink">{formatCurrency(booking.totalPrice)}</p>
                  <p className="mt-1 text-xs text-ink/50">Ref {booking.id}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
