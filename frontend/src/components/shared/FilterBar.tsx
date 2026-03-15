import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';

export function FilterBar() {
  const [searchParams, setSearchParams] = useSearchParams();

  const values = useMemo(
    () => ({
      query: searchParams.get('query') ?? '',
      minCapacity: searchParams.get('minCapacity') ?? '',
      maxPrice: searchParams.get('maxPrice') ?? '',
    }),
    [searchParams],
  );

  function updateField(key: string, value: string) {
    const next = new URLSearchParams(searchParams);
    if (value) {
      next.set(key, value);
    } else {
      next.delete(key);
    }
    setSearchParams(next);
  }

  return (
    <div className="grid gap-3 rounded-[2rem] border border-white/50 bg-white/80 p-4 shadow-lift sm:grid-cols-3">
      <Input
        aria-label="Search venues"
        placeholder="City, venue, or vibe"
        value={values.query}
        onChange={(event) => updateField('query', event.target.value)}
      />
      <Select
        aria-label="Minimum capacity"
        value={values.minCapacity}
        onChange={(event) => updateField('minCapacity', event.target.value)}
      >
        <option value="">Capacity</option>
        <option value="20">20+ guests</option>
        <option value="40">40+ guests</option>
        <option value="60">60+ guests</option>
      </Select>
      <Select aria-label="Maximum hourly price" value={values.maxPrice} onChange={(event) => updateField('maxPrice', event.target.value)}>
        <option value="">Budget</option>
        <option value="3500">Under 3,500/hr</option>
        <option value="4500">Under 4,500/hr</option>
        <option value="6000">Under 6,000/hr</option>
      </Select>
    </div>
  );
}
