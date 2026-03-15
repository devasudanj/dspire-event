import type { AddOnCode, BookingDraft, Venue } from '@/types';

export function estimateBookingTotal(venue: Venue, draft: BookingDraft) {
  const addonMap = new Map(venue.addOns.map((addon) => [addon.code, addon.price]));
  const addonTotal = draft.addons.reduce((total, code) => total + (addonMap.get(code as AddOnCode) ?? 0), 0);
  const baseTotal = venue.basePricePerHour * draft.durationHours;
  const foodTotal = draft.food ? venue.foodPricePerPerson * draft.attendees : 0;
  const tableTotal = venue.tablePrice * draft.tables;

  return {
    baseTotal,
    foodTotal,
    tableTotal,
    addonTotal,
    total: baseTotal + foodTotal + tableTotal + addonTotal,
  };
}
