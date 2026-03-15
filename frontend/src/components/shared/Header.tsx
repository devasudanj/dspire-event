import { Link, NavLink } from 'react-router-dom';

const links = [
  { to: '/venues', label: 'Venues' },
  { to: '/bookings', label: 'My Bookings' },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/50 bg-sand/80 backdrop-blur-xl">
      <div className="page-shell flex items-center justify-between py-4">
        <Link to="/" className="font-['Space_Grotesk'] text-xl font-bold tracking-tight text-ink">
          dspire event
        </Link>
        <nav className="flex items-center gap-5 text-sm font-semibold text-ink/70">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => (isActive ? 'text-coral' : 'transition hover:text-ink')}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
