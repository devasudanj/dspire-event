from __future__ import annotations

from app.models import BookingRequest, BookingSummary, PriceLineItem, Venue


def build_booking_summary(venue: Venue, request: BookingRequest) -> BookingSummary:
    addon_map = {addon.code: addon for addon in venue.addOns}
    addon_total = sum(addon_map[code].price for code in request.addons if code in addon_map)
    food_total = request.attendees * venue.foodPricePerPerson if request.food else 0
    table_total = request.tables * venue.tablePrice
    base_total = venue.basePricePerHour * request.durationHours

    line_items = [
        PriceLineItem(label=f"Space booking ({request.durationHours} hr)", amount=base_total),
        PriceLineItem(label="Food package", amount=food_total),
        PriceLineItem(label=f"Tables ({request.tables})", amount=table_total),
    ]

    for code in request.addons:
        addon = addon_map.get(code)
        if addon is not None:
            line_items.append(PriceLineItem(label=addon.name, amount=addon.price))

    total = base_total + food_total + table_total + addon_total
    return BookingSummary(venueName=venue.name, lineItems=line_items, totalPrice=total)
