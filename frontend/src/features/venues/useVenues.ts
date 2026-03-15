import { useEffect, useState } from 'react';
import { fetchVenues } from '@/api/venues';
import type { Venue, VenueFilters } from '@/types';

export function useVenues(filters: VenueFilters) {
  const [venues, setVenues] = useState<Venue[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    fetchVenues(filters)
      .then((response) => {
        if (active) {
          setVenues(response);
        }
      })
      .catch((err: Error) => {
        if (active) {
          setError(err.message);
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [filters.maxPrice, filters.minCapacity, filters.minPrice, filters.query]);

  return { venues, loading, error };
}
