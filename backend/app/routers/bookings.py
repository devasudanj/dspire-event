from __future__ import annotations

from datetime import datetime, timezone

from fastapi import APIRouter, HTTPException

from app.data import add_booking, get_venue, next_booking_id
from app.models import Booking, BookingRequest, BookingResponse
from app.services.availability import ensure_requested_window_is_available
from app.services.pricing import build_booking_summary

router = APIRouter(prefix="/bookings", tags=["bookings"])


@router.post("", response_model=BookingResponse, status_code=201)
def create_booking(request: BookingRequest) -> BookingResponse:
    venue = get_venue(request.venueId)
    if venue is None:
        raise HTTPException(status_code=404, detail="Venue not found")

    if request.attendees > venue.capacity:
        raise HTTPException(status_code=400, detail="Attendees exceed venue capacity")

    try:
        ensure_requested_window_is_available(
            venue=venue,
            selected_date=request.date,
            start_time=request.startTime,
            duration_hours=request.durationHours,
        )
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc

    summary = build_booking_summary(venue, request)
    booking = Booking(
        id=next_booking_id(),
        venueId=venue.id,
        venueName=venue.name,
        date=request.date,
        startTime=request.startTime,
        durationHours=request.durationHours,
        attendees=request.attendees,
        eventType=request.eventType,
        food=request.food,
        tables=request.tables,
        addons=request.addons,
        customerName=request.customerName,
        customerEmail=request.customerEmail,
        notes=request.notes,
        totalPrice=summary.totalPrice,
        createdAt=datetime.now(timezone.utc).isoformat(),
    )
    add_booking(booking)

    return BookingResponse(
        bookingId=booking.id,
        totalPrice=summary.totalPrice,
        summary=summary,
    )
