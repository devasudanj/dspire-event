from __future__ import annotations

from collections.abc import Iterable
from uuid import uuid4

from app.models import AddOn, Booking, EventType, Venue


VENUES: list[Venue] = [
    Venue(
        id="sunset-play-lounge",
        name="Sunset Play Lounge",
        city="Bengaluru",
        neighborhood="Indiranagar",
        description="Indoor activity lounge with soft-play corners, arcade games, and a private dining zone built for easy birthday hosting.",
        heroImage="https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=1200&q=80",
        gallery=[
            "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1200&q=80",
        ],
        tags=["Arcade", "Indoor", "Birthday Favorite"],
        amenities=["Arcade zone", "Music system", "Air conditioning", "Cafe seating"],
        eventTypes=["Birthday", "Baby Shower", "Get-together", "Anniversary"],
        capacity=45,
        basePricePerHour=3200,
        foodPricePerPerson=450,
        tablePrice=600,
        openHour=10,
        closeHour=22,
        addOns=[
            AddOn(code="magic-show", name="Magic Show", description="30-minute hosted act", price=2500),
            AddOn(code="decorations", name="Decorations", description="Theme decor and balloon styling", price=4000),
            AddOn(code="photography", name="Photography", description="Event coverage with edited photos", price=3500),
            AddOn(code="party-favors", name="Party Favors", description="Return gifts for children", price=1800),
        ],
        blockedSlots={"2026-03-20": ["13:00", "14:00"], "2026-03-22": ["18:00"]},
    ),
    Venue(
        id="lotus-rooftop-studio",
        name="Lotus Rooftop Studio",
        city="Hyderabad",
        neighborhood="Jubilee Hills",
        description="Sunset-ready rooftop studio for intimate celebrations with skyline views, family dining, and flexible decor layouts.",
        heroImage="https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1200&q=80",
        gallery=[
            "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1505236858219-8359eb29e329?auto=format&fit=crop&w=1200&q=80",
        ],
        tags=["Rooftop", "Sunset", "Private Dining"],
        amenities=["Rooftop seating", "Ambient lighting", "Projector wall", "Valet support"],
        eventTypes=["Anniversary", "Corporate", "Get-together", "Birthday"],
        capacity=60,
        basePricePerHour=4100,
        foodPricePerPerson=550,
        tablePrice=750,
        openHour=11,
        closeHour=23,
        addOns=[
            AddOn(code="magic-show", name="Magic Show", description="Close-up performance", price=3000),
            AddOn(code="decorations", name="Decorations", description="Stage backdrop and florals", price=5200),
            AddOn(code="photography", name="Photography", description="Lifestyle candid photography", price=4200),
            AddOn(code="party-favors", name="Party Favors", description="Curated favor hampers", price=2600),
        ],
        blockedSlots={"2026-03-21": ["17:00", "18:00", "19:00"]},
    ),
    Venue(
        id="mango-meadow-club",
        name="Mango Meadow Club",
        city="Pune",
        neighborhood="Baner",
        description="Garden club with lawn games, family buffet service, and covered activity bays for all-weather gatherings.",
        heroImage="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=80",
        gallery=[
            "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1505236858219-8359eb29e329?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80",
        ],
        tags=["Outdoor", "Lawn Games", "Family Friendly"],
        amenities=["Lawn access", "Covered seating", "Kids activity zone", "On-site staff"],
        eventTypes=["Birthday", "Corporate", "Baby Shower", "Get-together"],
        capacity=90,
        basePricePerHour=5000,
        foodPricePerPerson=600,
        tablePrice=800,
        openHour=9,
        closeHour=21,
        addOns=[
            AddOn(code="magic-show", name="Magic Show", description="Stage performance for groups", price=3500),
            AddOn(code="decorations", name="Decorations", description="Garden decor and welcome signage", price=6000),
            AddOn(code="photography", name="Photography", description="On-ground event photography", price=4800),
            AddOn(code="party-favors", name="Party Favors", description="Customized gift packs", price=3200),
        ],
        blockedSlots={"2026-03-23": ["10:00", "11:00", "12:00"], "2026-03-24": ["16:00"]},
    ),
]

BOOKINGS: list[Booking] = []


def list_venues() -> list[Venue]:
    return VENUES


def get_venue(venue_id: str) -> Venue | None:
    return next((venue for venue in VENUES if venue.id == venue_id), None)


def list_bookings() -> list[Booking]:
    return BOOKINGS


def list_bookings_for_venue(venue_id: str) -> Iterable[Booking]:
    return [booking for booking in BOOKINGS if booking.venueId == venue_id]


def add_booking(booking: Booking) -> Booking:
    BOOKINGS.append(booking)
    return booking


def next_booking_id() -> str:
    return f"bk_{uuid4().hex[:10]}"
