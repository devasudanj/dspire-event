import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { EmptyState } from '@/components/shared/EmptyState';
import { ErrorState } from '@/components/shared/ErrorState';
import { FilterBar } from '@/components/shared/FilterBar';
import { VenueCard } from '@/components/shared/VenueCard';
import { Skeleton } from '@/components/ui/Skeleton';
import { useVenues } from '@/features/venues/useVenues';

export function VenuesPage() {
  const [searchParams] = useSearchParams();
  const filters = useMemo(
    () => ({
      query: searchParams.get('query') ?? undefined,
      maxPrice: searchParams.get('maxPrice') ? Number(searchParams.get('maxPrice')) : undefined,
      minCapacity: searchParams.get('minCapacity') ? Number(searchParams.get('minCapacity')) : undefined,
    }),
    [searchParams],
  );

  const { venues, loading, error } = useVenues(filters);

  return (
    <div className="page-shell space-y-6">
      <section className="space-y-4">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-coral">Browse venues</p>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="section-heading">Flexible spaces for birthdays, family dining, and play time.</h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-ink/65">
              Filter by budget, capacity, or location and start the booking flow with real availability.
            </p>
          </div>
        </div>
      </section>

      <FilterBar />

      {loading ? (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="rounded-[2rem] bg-white/70 p-4 shadow-lift">
              <Skeleton className="h-56 w-full" />
              <Skeleton className="mt-4 h-6 w-1/2" />
              <Skeleton className="mt-3 h-4 w-full" />
              <Skeleton className="mt-2 h-4 w-4/5" />
            </div>
          ))}
        </div>
      ) : error ? (
        <ErrorState message={error} />
      ) : venues.length === 0 ? (
        <EmptyState
          title="No venues match these filters"
          description="Try widening your budget or searching by city instead of a very specific phrase."
          actionHref="/venues"
          actionLabel="Clear filters"
        />
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {venues.map((venue) => (
            <VenueCard key={venue.id} venue={venue} />
          ))}
        </div>
      )}
    </div>
  );
}
