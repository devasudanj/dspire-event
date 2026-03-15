from __future__ import annotations

from datetime import date
from typing import Literal

from pydantic import BaseModel, Field


EventType = Literal[
    "Birthday",
    "Baby Shower",
    "Corporate",
    "Anniversary",
    "Get-together",
    "Other",
]

AddOnCode = Literal[
    "magic-show",
    "decorations",
    "photography",
    "party-favors",
]


class AddOn(BaseModel):
    code: AddOnCode
    name: str
    description: str
    price: int


class TimeSlot(BaseModel):
    startTime: str
    endTime: str
    isAvailable: bool
    reason: str | None = None


class Availability(BaseModel):
    date: date
    openTime: str
    closeTime: str
    slots: list[TimeSlot]


class Venue(BaseModel):
    id: str
    name: str
    city: str
    neighborhood: str
    description: str
    heroImage: str
    gallery: list[str]
    tags: list[str]
    amenities: list[str]
    eventTypes: list[EventType]
    capacity: int
    basePricePerHour: int
    foodPricePerPerson: int
    tablePrice: int
    minBookingHours: int = 1
    maxBookingHours: int = 6
    openHour: int
    closeHour: int
    addOns: list[AddOn]
    blockedSlots: dict[str, list[str]] = Field(default_factory=dict)


class VenueFilters(BaseModel):
    minPrice: int | None = None
    maxPrice: int | None = None
    minCapacity: int | None = None
    query: str | None = None


class BookingRequest(BaseModel):
    venueId: str
    date: date
    startTime: str
    durationHours: int = Field(ge=1, le=6)
    attendees: int = Field(ge=1, le=300)
    eventType: EventType
    food: bool = False
    tables: int = Field(default=0, ge=0, le=20)
    addons: list[AddOnCode] = Field(default_factory=list)
    customerName: str = Field(min_length=2, max_length=100)
    customerEmail: str = Field(min_length=5, max_length=120)
    notes: str | None = Field(default=None, max_length=280)


class PriceLineItem(BaseModel):
    label: str
    amount: int


class BookingSummary(BaseModel):
    venueName: str
    lineItems: list[PriceLineItem]
    totalPrice: int


class Booking(BaseModel):
    id: str
    venueId: str
    venueName: str
    date: date
    startTime: str
    durationHours: int
    attendees: int
    eventType: EventType
    food: bool
    tables: int
    addons: list[AddOnCode]
    customerName: str
    customerEmail: str
    notes: str | None = None
    totalPrice: int
    createdAt: str


class BookingResponse(BaseModel):
    bookingId: str
    totalPrice: int
    summary: BookingSummary
