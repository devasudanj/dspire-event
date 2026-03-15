from __future__ import annotations

from datetime import date, timedelta

from app.data import list_bookings_for_venue
from app.models import Availability, TimeSlot, Venue


def _format_hour(hour: int) -> str:
    return f"{hour:02d}:00"


def _parse_hour(value: str) -> int:
    return int(value.split(":", 1)[0])


def get_availability_for_date(venue: Venue, selected_date: date) -> Availability:
    blocked = set(venue.blockedSlots.get(selected_date.isoformat(), []))

    for booking in list_bookings_for_venue(venue.id):
        if booking.date == selected_date:
            start_hour = _parse_hour(booking.startTime)
            for hour in range(start_hour, start_hour + booking.durationHours):
                blocked.add(_format_hour(hour))

    slots: list[TimeSlot] = []
    for hour in range(venue.openHour, venue.closeHour):
        start_time = _format_hour(hour)
        end_time = _format_hour(hour + 1)
        is_available = start_time not in blocked
        reason = None if is_available else "Unavailable"
        slots.append(
            TimeSlot(
                startTime=start_time,
                endTime=end_time,
                isAvailable=is_available,
                reason=reason,
            )
        )

    return Availability(
        date=selected_date,
        openTime=_format_hour(venue.openHour),
        closeTime=_format_hour(venue.closeHour),
        slots=slots,
    )


def ensure_requested_window_is_available(
    venue: Venue,
    selected_date: date,
    start_time: str,
    duration_hours: int,
) -> None:
    availability = get_availability_for_date(venue, selected_date)
    desired_hours = {
        _format_hour(hour)
        for hour in range(_parse_hour(start_time), _parse_hour(start_time) + duration_hours)
    }

    valid_open_hours = {
        slot.startTime for slot in availability.slots if slot.isAvailable
    }

    if _parse_hour(start_time) < venue.openHour or _parse_hour(start_time) + duration_hours > venue.closeHour:
        raise ValueError("Selected booking window is outside venue operating hours")

    if not desired_hours.issubset(valid_open_hours):
        raise ValueError("One or more selected time slots are unavailable")


def next_n_days(start_date: date, days: int = 5) -> list[date]:
    return [start_date + timedelta(days=offset) for offset in range(days)]
