import { Link } from 'react-router-dom';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import type { Venue } from '@/types';
import { formatCurrency } from '@/utils/currency';

export function VenueCard({ venue }: { venue: Venue }) {
  return (
    <Card className="overflow-hidden">
      <img src={venue.heroImage} alt={venue.name} className="h-56 w-full object-cover" />
      <div className="space-y-4 p-5">
        <div className="flex flex-wrap gap-2">
          {venue.tags.map((tag) => (
            <span key={tag} className="rounded-full bg-mint px-3 py-1 text-xs font-semibold text-ink">
              {tag}
            </span>
          ))}
        </div>
        <div>
          <h3 className="font-['Space_Grotesk'] text-2xl font-bold text-ink">{venue.name}</h3>
          <p className="mt-1 text-sm text-ink/60">
            {venue.neighborhood}, {venue.city}
          </p>
        </div>
        <p className="text-sm leading-6 text-ink/75">{venue.description}</p>
        <div className="flex items-center justify-between rounded-3xl bg-sand px-4 py-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink/45">From</p>
            <p className="text-lg font-bold text-ink">{formatCurrency(venue.basePricePerHour)}/hr</p>
          </div>
          <p className="text-sm font-medium text-ink/70">Up to {venue.capacity} guests</p>
        </div>
        <div className="flex gap-3">
          <Link to={`/venues/${venue.id}`} className="flex-1">
            <Button variant="secondary" fullWidth>
              View Venue
            </Button>
          </Link>
          <Link to={`/booking/${venue.id}`} className="flex-1">
            <Button fullWidth>Book Now</Button>
          </Link>
        </div>
      </div>
    </Card>
  );
}
