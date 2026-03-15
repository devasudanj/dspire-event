import type { BookingDraft, Venue } from '@/types';
import { estimateBookingTotal } from '@/features/booking/price';
import { formatCurrency } from '@/utils/currency';
import { formatDisplayDate } from '@/utils/date';

interface BookingSummaryCardProps {
  venue: Venue;
  draft: BookingDraft;
}

export function BookingSummaryCard({ venue, draft }: BookingSummaryCardProps) {
  const totals = estimateBookingTotal(venue, draft);

  return (
    <div className="rounded-[2rem] bg-ink p-5 text-white">
      <p className="text-xs uppercase tracking-[0.22em] text-white/50">Live Price</p>
      <h3 className="mt-3 font-['Space_Grotesk'] text-2xl font-bold">{venue.name}</h3>
      <p className="mt-1 text-sm text-white/70">
        {draft.date ? formatDisplayDate(draft.date) : 'Select a date'} · {draft.startTime || 'Pick a time'}
      </p>
      <div className="mt-6 space-y-3 text-sm text-white/80">
        <div className="flex items-center justify-between">
          <span>Space booking</span>
          <span>{formatCurrency(totals.baseTotal)}</span>
        </div>
        <div className="flex items-center justify-between">
          <span>Food</span>
          <span>{formatCurrency(totals.foodTotal)}</span>
        </div>
        <div className="flex items-center justify-between">
          <span>Tables</span>
          <span>{formatCurrency(totals.tableTotal)}</span>
        </div>
        <div className="flex items-center justify-between">
          <span>Add-ons</span>
          <span>{formatCurrency(totals.addonTotal)}</span>
        </div>
      </div>
      <div className="mt-6 flex items-center justify-between border-t border-white/15 pt-4">
        <span className="text-sm font-semibold text-white/70">Estimated total</span>
        <span className="text-2xl font-bold">{formatCurrency(totals.total)}</span>
      </div>
    </div>
  );
}
