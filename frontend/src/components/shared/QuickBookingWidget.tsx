import type { FormEvent } from 'react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { getNextDateOptions } from '@/utils/date';

const eventTypes = ['Birthday', 'Baby Shower', 'Corporate', 'Anniversary', 'Get-together', 'Other'];

export function QuickBookingWidget() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [eventType, setEventType] = useState('Birthday');
  const [date, setDate] = useState(getNextDateOptions(1)[0]?.value ?? '');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const params = new URLSearchParams();
    if (query) {
      params.set('query', query);
    }
    if (eventType) {
      params.set('eventType', eventType);
    }
    if (date) {
      params.set('date', date);
    }
    navigate(`/venues?${params.toString()}`);
  }

  return (
    <form onSubmit={handleSubmit} className="glass-panel mt-8 grid gap-3 p-4 shadow-lift sm:grid-cols-[1.4fr_1fr_1fr_auto] sm:items-center sm:p-5">
      <Input placeholder="Bengaluru, Hyderabad, rooftop, arcade..." value={query} onChange={(event) => setQuery(event.target.value)} />
      <Select value={eventType} onChange={(event) => setEventType(event.target.value)}>
        {eventTypes.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </Select>
      <Select value={date} onChange={(event) => setDate(event.target.value)}>
        {getNextDateOptions().map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </Select>
      <Button type="submit" fullWidth>
        Find a Venue
      </Button>
    </form>
  );
}
