import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { fetchVenueAvailability, fetchVenueById } from '@/api/venues';
import { EmptyState } from '@/components/shared/EmptyState';
import { ErrorState } from '@/components/shared/ErrorState';
import { MobileBookingBar } from '@/components/shared/MobileBookingBar';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Skeleton } from '@/components/ui/Skeleton';
import type { Availability, Venue } from '@/types';
import { formatCurrency } from '@/utils/currency';
import { getNextDateOptions } from '@/utils/date';

export function VenueDetailsPage() {
  const { id = '' } = useParams();
  const [venue, setVenue] = useState<Venue | null>(null);
  const [availability, setAvailability] = useState<Availability | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const defaultDate = getNextDateOptions(1)[0]?.value ?? '';

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    Promise.all([fetchVenueById(id), fetchVenueAvailability(id, defaultDate)])
      .then(([venueResponse, availabilityResponse]) => {
        if (active) {
          setVenue(venueResponse);
          setAvailability(availabilityResponse);
        }
      })
      .catch((err: Error) => {
        if (active) {
          setError(err.message);
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [defaultDate, id]);

  if (loading) {
    return (
      <div className="page-shell grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <Skeleton className="h-[28rem] w-full" />
        <Skeleton className="h-[28rem] w-full" />
      </div>
    );
  }

  if (error) {
    return <div className="page-shell"><ErrorState message={error} /></div>;
  }

  if (!venue) {
    return (
      <div className="page-shell">
        <EmptyState title="Venue not found" description="This venue may have been removed or the link is incorrect." actionHref="/venues" actionLabel="Browse venues" />
      </div>
    );
  }

  return (
    <div className="page-shell space-y-6 pb-24 lg:pb-8">
      <section className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-4">
          <img src={venue.heroImage} alt={venue.name} className="h-[26rem] w-full rounded-[2rem] object-cover shadow-lift" />
          <div className="grid grid-cols-3 gap-3">
            {venue.gallery.slice(0, 3).map((image) => (
              <img key={image} src={image} alt={venue.name} className="h-28 w-full rounded-[1.5rem] object-cover" />
            ))}
          </div>
        </div>
        <Card className="p-6">
          <div className="flex flex-wrap gap-2">
            {venue.tags.map((tag) => (
              <span key={tag} className="rounded-full bg-mint px-3 py-1 text-xs font-semibold text-ink">
                {tag}
              </span>
            ))}
          </div>
          <h1 className="mt-4 font-['Space_Grotesk'] text-4xl font-bold text-ink">{venue.name}</h1>
          <p className="mt-2 text-sm text-ink/60">
            {venue.neighborhood}, {venue.city}
          </p>
          <p className="mt-4 text-sm leading-7 text-ink/72">{venue.description}</p>
          <div className="mt-6 grid gap-3 rounded-[1.75rem] bg-sand p-4 sm:grid-cols-2">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-ink/45">Hourly rate</p>
              <p className="mt-2 text-2xl font-bold text-ink">{formatCurrency(venue.basePricePerHour)}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-ink/45">Capacity</p>
              <p className="mt-2 text-2xl font-bold text-ink">Up to {venue.capacity}</p>
            </div>
          </div>
          <div className="mt-6 flex gap-3">
            <Link to={`/booking/${venue.id}`} className="flex-1">
              <Button fullWidth>Start booking</Button>
            </Link>
            <Link to="/venues" className="flex-1">
              <Button variant="ghost" fullWidth>
                More venues
              </Button>
            </Link>
          </div>
        </Card>
      </section>

      <section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <Card className="p-6">
          <h2 className="font-['Space_Grotesk'] text-2xl font-bold text-ink">What is included</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {venue.amenities.map((amenity) => (
              <span key={amenity} className="rounded-full border border-ink/10 px-3 py-2 text-sm text-ink/70">
                {amenity}
              </span>
            ))}
          </div>
          <div className="mt-6 space-y-3">
            {venue.addOns.map((addon) => (
              <div key={addon.code} className="rounded-[1.5rem] border border-ink/10 bg-white p-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-ink">{addon.name}</p>
                    <p className="mt-1 text-xs leading-5 text-ink/60">{addon.description}</p>
                  </div>
                  <span className="text-sm font-semibold text-coral">{formatCurrency(addon.price)}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="font-['Space_Grotesk'] text-2xl font-bold text-ink">Availability snapshot</h2>
          <p className="mt-2 text-sm text-ink/60">Next available date: {defaultDate}</p>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {availability?.slots.map((slot) => (
              <div
                key={slot.startTime}
                className={`rounded-[1.25rem] border px-3 py-3 text-center text-sm font-semibold ${
                  slot.isAvailable
                    ? 'border-mint bg-mint/50 text-ink'
                    : 'border-ink/10 bg-ink/5 text-ink/40'
                }`}
              >
                {slot.startTime}
              </div>
            ))}
          </div>
        </Card>
      </section>

      <MobileBookingBar venue={venue} />
    </div>
  );
}
