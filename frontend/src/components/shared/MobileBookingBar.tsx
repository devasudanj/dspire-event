import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import type { Venue } from '@/types';
import { formatCurrency } from '@/utils/currency';

export function MobileBookingBar({ venue }: { venue: Venue }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-white/70 bg-white/95 p-4 shadow-2xl backdrop-blur lg:hidden">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-ink/45">From</p>
          <p className="text-lg font-bold text-ink">{formatCurrency(venue.basePricePerHour)}/hr</p>
        </div>
        <Link to={`/booking/${venue.id}`} className="flex-1">
          <Button fullWidth>Book this venue</Button>
        </Link>
      </div>
    </div>
  );
}
