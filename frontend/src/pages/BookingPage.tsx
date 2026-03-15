import { useEffect, useMemo, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useWatch } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import { fetchVenueAvailability, fetchVenueById } from '@/api/venues';
import { useToastStore } from '@/app/toastStore';
import { BookingSummaryCard } from '@/components/shared/BookingSummaryCard';
import { EmptyState } from '@/components/shared/EmptyState';
import { ErrorState } from '@/components/shared/ErrorState';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Checkbox } from '@/components/ui/Checkbox';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Stepper } from '@/components/ui/Stepper';
import { Toggle } from '@/components/ui/Toggle';
import { useBookingStore } from '@/features/booking/bookingStore';
import { bookingSchema, type BookingFormValues } from '@/features/booking/schemas';
import type { Availability, Venue } from '@/types';
import { getNextDateOptions } from '@/utils/date';

const steps = ['Date', 'Time', 'Details', 'Extras', 'Review'];

export function BookingPage() {
  const { venueId = '' } = useParams();
  const navigate = useNavigate();
  const pushToast = useToastStore((state) => state.push);
  const { draft, setDraft } = useBookingStore();
  const [currentStep, setCurrentStep] = useState(0);
  const [venue, setVenue] = useState<Venue | null>(null);
  const [availability, setAvailability] = useState<Availability | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const defaultDate = draft.venueId === venueId && draft.date ? draft.date : getNextDateOptions(1)[0]?.value ?? '';

  const form = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      ...draft,
      venueId,
      date: draft.venueId === venueId ? draft.date : defaultDate,
      tables: draft.venueId === venueId ? draft.tables : 0,
      startTime: draft.venueId === venueId ? draft.startTime : '',
      durationHours: draft.venueId === venueId ? draft.durationHours : 2,
      attendees: draft.venueId === venueId ? draft.attendees : 12,
      eventType: draft.venueId === venueId ? draft.eventType : 'Birthday',
      addons: draft.venueId === venueId ? draft.addons : [],
      customerName: draft.venueId === venueId ? draft.customerName : '',
      customerEmail: draft.venueId === venueId ? draft.customerEmail : '',
      notes: draft.venueId === venueId ? draft.notes : '',
      food: draft.venueId === venueId ? draft.food : false,
    },
  });

  const watchedValues = useWatch({ control: form.control });
  const selectedDate = useWatch({ control: form.control, name: 'date' });

  useEffect(() => {
    if (!watchedValues) {
      return;
    }

    const nextDraft = { ...watchedValues, venueId };
    if (JSON.stringify(nextDraft) !== JSON.stringify(draft)) {
      setDraft(nextDraft);
    }
  }, [draft, setDraft, venueId, watchedValues]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    Promise.all([fetchVenueById(venueId), fetchVenueAvailability(venueId, defaultDate)])
      .then(([venueResponse, availabilityResponse]) => {
        if (active) {
          setVenue(venueResponse);
          setAvailability(availabilityResponse);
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
  }, [defaultDate, venueId]);

  useEffect(() => {
    if (!selectedDate) {
      return;
    }
    fetchVenueAvailability(venueId, selectedDate)
      .then(setAvailability)
      .catch(() => undefined);
  }, [selectedDate, venueId]);

  const availableTimes = useMemo(
    () => availability?.slots.filter((slot) => slot.isAvailable) ?? [],
    [availability],
  );

  function nextStep() {
    setCurrentStep((step) => Math.min(step + 1, steps.length - 1));
  }

  function prevStep() {
    setCurrentStep((step) => Math.max(step - 1, 0));
  }

  function continueToCheckout(values: BookingFormValues) {
    setDraft({ ...values, venueId });
    pushToast({ title: 'Draft saved', description: 'Your booking summary is ready for checkout.' });
    navigate('/checkout');
  }

  if (loading) {
    return <div className="page-shell"><Card className="p-8">Loading booking flow...</Card></div>;
  }

  if (error) {
    return <div className="page-shell"><ErrorState message={error} /></div>;
  }

  if (!venue) {
    return (
      <div className="page-shell">
        <EmptyState title="Venue not available" description="Select another venue to continue your booking." actionHref="/venues" actionLabel="Browse venues" />
      </div>
    );
  }

  const summaryDraft = {
    venueId,
    date: watchedValues?.date ?? form.getValues('date') ?? '',
    startTime: watchedValues?.startTime ?? form.getValues('startTime') ?? '',
    durationHours: watchedValues?.durationHours ?? form.getValues('durationHours') ?? 2,
    attendees: watchedValues?.attendees ?? form.getValues('attendees') ?? 1,
    eventType: watchedValues?.eventType ?? form.getValues('eventType') ?? 'Birthday',
    food: watchedValues?.food ?? form.getValues('food') ?? false,
    tables: watchedValues?.tables ?? form.getValues('tables') ?? 0,
    addons: watchedValues?.addons ?? form.getValues('addons') ?? [],
    customerName: watchedValues?.customerName ?? form.getValues('customerName') ?? '',
    customerEmail: watchedValues?.customerEmail ?? form.getValues('customerEmail') ?? '',
    notes: watchedValues?.notes ?? form.getValues('notes') ?? '',
  };

  return (
    <div className="page-shell grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <Card className="p-5 sm:p-6">
        <div className="space-y-5">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-coral">Booking wizard</p>
            <h1 className="mt-3 font-['Space_Grotesk'] text-3xl font-bold text-ink">Reserve {venue.name}</h1>
            <p className="mt-2 text-sm text-ink/60">Choose your timing, guests, and upgrades. Pricing updates live as you go.</p>
          </div>
          <Stepper steps={steps} currentStep={currentStep} />
        </div>

        <form onSubmit={form.handleSubmit(continueToCheckout)} className="mt-8 space-y-6">
          <input type="hidden" {...form.register('venueId')} />

          {currentStep === 0 ? (
            <section>
              <label className="field-label" htmlFor="date">Select date</label>
              <Select id="date" {...form.register('date')}>
                {getNextDateOptions().map((option) => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </Select>
            </section>
          ) : null}

          {currentStep === 1 ? (
            <section className="space-y-4">
              <div>
                <label className="field-label" htmlFor="startTime">Start time</label>
                <Select id="startTime" {...form.register('startTime')}>
                  <option value="">Select a slot</option>
                  {availableTimes.map((slot) => (
                    <option key={slot.startTime} value={slot.startTime}>{slot.startTime}</option>
                  ))}
                </Select>
              </div>
              <div>
                <label className="field-label" htmlFor="durationHours">Duration</label>
                <Select id="durationHours" {...form.register('durationHours', { valueAsNumber: true })}>
                  {Array.from({ length: 6 }).map((_, index) => (
                    <option key={index + 1} value={index + 1}>{index + 1} hour{index === 0 ? '' : 's'}</option>
                  ))}
                </Select>
              </div>
              <div>
                <p className="field-label">Unavailable slots</p>
                <div className="flex flex-wrap gap-2">
                  {availability?.slots.filter((slot) => !slot.isAvailable).map((slot) => (
                    <span key={slot.startTime} className="rounded-full bg-ink/10 px-3 py-2 text-xs font-semibold text-ink/45">
                      {slot.startTime}
                    </span>
                  ))}
                </div>
              </div>
            </section>
          ) : null}

          {currentStep === 2 ? (
            <section className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="field-label" htmlFor="attendees">Attendees</label>
                <Input id="attendees" type="number" min={1} max={venue.capacity} {...form.register('attendees', { valueAsNumber: true })} />
              </div>
              <div>
                <label className="field-label" htmlFor="eventType">Event type</label>
                <Select id="eventType" {...form.register('eventType')}>
                  {['Birthday', 'Baby Shower', 'Corporate', 'Anniversary', 'Get-together', 'Other'].map((option) => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </Select>
              </div>
            </section>
          ) : null}

          {currentStep === 3 ? (
            <section className="space-y-4">
              <Toggle
                label="Add food package"
                description={`From ₹${venue.foodPricePerPerson} per guest`}
                checked={form.watch('food')}
                onChange={(event) => form.setValue('food', event.target.checked)}
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <Toggle
                  label="Reserve tables"
                  description={`₹${venue.tablePrice} per table`}
                  checked={form.watch('tables') > 0}
                  onChange={(event) => {
                    form.setValue('tables', event.target.checked ? Math.max(1, form.getValues('tables')) : 0);
                  }}
                />
                <div>
                  <label className="field-label" htmlFor="tables">Number of tables</label>
                  <Input id="tables" type="number" min={0} max={20} {...form.register('tables', { valueAsNumber: true })} />
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {venue.addOns.map((addon) => {
                  const selected = form.watch('addons').includes(addon.code);
                  return (
                    <Checkbox
                      key={addon.code}
                      label={`${addon.name} · ₹${addon.price}`}
                      description={addon.description}
                      checked={selected}
                      onChange={(event) => {
                        const current = form.getValues('addons');
                        form.setValue(
                          'addons',
                          event.target.checked
                            ? [...current, addon.code]
                            : current.filter((value) => value !== addon.code),
                        );
                      }}
                    />
                  );
                })}
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="field-label" htmlFor="customerName">Contact name</label>
                  <Input id="customerName" {...form.register('customerName')} />
                </div>
                <div>
                  <label className="field-label" htmlFor="customerEmail">Contact email</label>
                  <Input id="customerEmail" type="email" {...form.register('customerEmail')} />
                </div>
              </div>
            </section>
          ) : null}

          {currentStep === 4 ? (
            <section className="space-y-4">
              <div className="rounded-[1.75rem] bg-sand p-4 text-sm text-ink/75">
                <p><strong>Date:</strong> {form.watch('date')}</p>
                <p><strong>Time:</strong> {form.watch('startTime')} for {form.watch('durationHours')} hours</p>
                <p><strong>Guests:</strong> {form.watch('attendees')} · {form.watch('eventType')}</p>
                <p><strong>Food:</strong> {form.watch('food') ? 'Included' : 'No'}</p>
                <p><strong>Tables:</strong> {form.watch('tables')}</p>
                <p><strong>Add-ons:</strong> {form.watch('addons').length ? form.watch('addons').join(', ') : 'None selected'}</p>
              </div>
              <div>
                <label className="field-label" htmlFor="notes">Notes</label>
                <Input id="notes" placeholder="Theme, cake timing, special requests" {...form.register('notes')} />
              </div>
            </section>
          ) : null}

          <div className="flex flex-col gap-3 border-t border-ink/10 pt-4 sm:flex-row sm:justify-between">
            <Button type="button" variant="ghost" onClick={prevStep} disabled={currentStep === 0}>
              Back
            </Button>
            {currentStep === steps.length - 1 ? (
              <Button type="submit">Continue to checkout</Button>
            ) : (
              <Button type="button" onClick={nextStep}>Next step</Button>
            )}
          </div>
        </form>
      </Card>

      <BookingSummaryCard venue={venue} draft={summaryDraft} />
    </div>
  );
}
