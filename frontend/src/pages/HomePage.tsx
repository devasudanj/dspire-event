import { Link } from 'react-router-dom';
import { QuickBookingWidget } from '@/components/shared/QuickBookingWidget';
import { Button } from '@/components/ui/Button';

const highlights = [
  { value: '50+', label: 'Party-ready venues' },
  { value: '2 min', label: 'To shortlist a plan' },
  { value: '1 app', label: 'Space, food, and add-ons' },
];

export function HomePage() {
  return (
    <div className="page-shell space-y-10 pb-8 sm:space-y-16">
      <section className="relative overflow-hidden rounded-[2rem] bg-hero-glow px-5 py-8 sm:px-8 sm:py-12 lg:px-12 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="inline-flex rounded-full bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-coral">
              Small party bookings for India
            </p>
            <h1 className="mt-6 max-w-2xl font-['Space_Grotesk'] text-5xl font-bold tracking-tight text-ink sm:text-6xl">
              Book food, games, and celebration spaces without chasing five vendors.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-ink/72 sm:text-lg">
              Discover birthday lounges, rooftop dining, and family activity venues built for easy hourly bookings.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/venues">
                <Button>Browse venues</Button>
              </Link>
              <Link to="/bookings">
                <Button variant="ghost">View my bookings</Button>
              </Link>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {highlights.map((item) => (
                <div key={item.label} className="rounded-[1.5rem] border border-white/50 bg-white/70 p-4">
                  <p className="font-['Space_Grotesk'] text-2xl font-bold text-ink">{item.value}</p>
                  <p className="mt-1 text-sm text-ink/65">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[2rem] bg-ink p-4 text-white shadow-2xl sm:p-5">
            <img
              src="https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1200&q=80"
              alt="Family celebration venue"
              className="h-[22rem] w-full rounded-[1.5rem] object-cover"
            />
            <div className="mt-4 grid grid-cols-3 gap-3 text-xs text-white/75 sm:text-sm">
              <div className="rounded-[1.25rem] bg-white/10 p-3">Hourly booking windows</div>
              <div className="rounded-[1.25rem] bg-white/10 p-3">Add food and decor</div>
              <div className="rounded-[1.25rem] bg-white/10 p-3">Simple checkout flow</div>
            </div>
          </div>
        </div>
        <QuickBookingWidget />
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        {[
          ['Birthdays', 'Indoor play lounges and cafe-style venues for easy kid-friendly hosting.'],
          ['Food-led parties', 'Reserve space plus buffet, tables, and dining support in one flow.'],
          ['Activity spaces', 'Mix arcade time, lawn games, and photography without a separate planner.'],
        ].map(([title, description]) => (
          <div key={title} className="rounded-[2rem] bg-white/75 p-6 shadow-lift">
            <h2 className="font-['Space_Grotesk'] text-2xl font-bold text-ink">{title}</h2>
            <p className="mt-3 text-sm leading-6 text-ink/68">{description}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
