import { createBrowserRouter } from 'react-router-dom';
import { AppShell } from '@/app/AppShell';
import { BookingsPage } from '@/pages/BookingsPage';
import { BookingPage } from '@/pages/BookingPage';
import { CheckoutPage } from '@/pages/CheckoutPage';
import { HomePage } from '@/pages/HomePage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { VenueDetailsPage } from '@/pages/VenueDetailsPage';
import { VenuesPage } from '@/pages/VenuesPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppShell />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'venues', element: <VenuesPage /> },
      { path: 'venues/:id', element: <VenueDetailsPage /> },
      { path: 'booking/:venueId', element: <BookingPage /> },
      { path: 'checkout', element: <CheckoutPage /> },
      { path: 'bookings', element: <BookingsPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
