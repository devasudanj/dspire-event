from __future__ import annotations

from datetime import date

from fastapi import APIRouter, HTTPException, Query

from app.data import get_venue, list_venues
from app.models import Venue
from app.services.availability import get_availability_for_date

router = APIRouter(prefix="/venues", tags=["venues"])


@router.get("", response_model=list[Venue])
def get_venues(
    minPrice: int | None = Query(default=None, ge=0),
    maxPrice: int | None = Query(default=None, ge=0),
    minCapacity: int | None = Query(default=None, ge=1),
    query: str | None = Query(default=None),
) -> list[Venue]:
    venues = list_venues()

    if minPrice is not None:
        venues = [venue for venue in venues if venue.basePricePerHour >= minPrice]
    if maxPrice is not None:
        venues = [venue for venue in venues if venue.basePricePerHour <= maxPrice]
    if minCapacity is not None:
        venues = [venue for venue in venues if venue.capacity >= minCapacity]
    if query:
        normalized = query.strip().lower()
        venues = [
            venue
            for venue in venues
            if normalized in venue.name.lower()
            or normalized in venue.city.lower()
            or normalized in venue.neighborhood.lower()
            or any(normalized in tag.lower() for tag in venue.tags)
        ]

    return venues


@router.get("/{venue_id}", response_model=Venue)
def get_venue_by_id(venue_id: str) -> Venue:
    venue = get_venue(venue_id)
    if venue is None:
        raise HTTPException(status_code=404, detail="Venue not found")
    return venue


@router.get("/{venue_id}/availability")
def get_venue_availability(venue_id: str, date: date) -> dict:
    venue = get_venue(venue_id)
    if venue is None:
        raise HTTPException(status_code=404, detail="Venue not found")

    availability = get_availability_for_date(venue, date)
    return availability.model_dump()
