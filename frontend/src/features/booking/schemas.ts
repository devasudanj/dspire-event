import { z } from 'zod';

export const bookingSchema = z.object({
  venueId: z.string().min(1),
  date: z.string().min(1, 'Select a date'),
  startTime: z.string().min(1, 'Choose a start time'),
  durationHours: z.coerce.number().min(1).max(6),
  attendees: z.coerce.number().min(1).max(300),
  eventType: z.enum(['Birthday', 'Baby Shower', 'Corporate', 'Anniversary', 'Get-together', 'Other']),
  food: z.boolean(),
  tables: z.coerce.number().min(0).max(20),
  addons: z.array(z.enum(['magic-show', 'decorations', 'photography', 'party-favors'])),
  customerName: z.string().min(2, 'Enter a name'),
  customerEmail: z.string().email('Enter a valid email address'),
  notes: z.string().max(280).optional(),
});

export type BookingFormValues = z.infer<typeof bookingSchema>;
