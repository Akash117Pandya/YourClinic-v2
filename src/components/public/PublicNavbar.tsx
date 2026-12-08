import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, LayoutDashboard, Menu, X } from 'lucide-react';
import { BrandLogo } from '../brand/BrandLogo';
import { useAuth } from '../../contexts/AuthContext';

const SECTION_LINKS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'Specialties', href: '#specialties', id: 'specialties' },
  { label: 'How It Works', href: '#how-it-works', id: 'how-it-works' },
  { label: 'About Us', href: '#about', id: 'about' },
];

const sectionIds = SECTION_LINKS.map(link => link.id);

export function PublicNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('home');
  const { isAuthenticated, user } = useAuth();

  const dashboardPath = user?.role === 'doctor' ? '/doctor/dashboard' : '/patient/dashboard';

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const sections = sectionIds
      .map(id => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    );

    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const navItemClass = (id: string) =>
    `relative rounded-lg px-3 py-2 text-[0.83rem] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pub-cyan)] focus-visible:ring-offset-2 ${
      active === id
        ? 'text-[var(--pub-charcoal)]'
        : 'text-[var(--pub-muted)] hover:text-[var(--pub-charcoal)]'
    }`;

  return (
    <header className="pub-header sticky top-0 z-50 border-b backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex h-[72px] items-center justify-between gap-4">
          <Link
            to="/"
            className="flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pub-cyan)] focus-visible:ring-offset-2"
          >
            <BrandLogo size={36} />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {SECTION_LINKS.map(link => (
              <a key={link.id} href={link.href} className={navItemClass(link.id)}>
                {link.label}
                {active === link.id && (
                  <span
                    className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-[var(--pub-cyan)]"
                    aria-hidden="true"
                  />
                )}
              </a>
            ))}
            <Link
              to="/patient/doctors"
              className="rounded-lg px-3 py-2 text-[0.83rem] font-semibold text-[var(--pub-muted)] transition-colors hover:text-[var(--pub-charcoal)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pub-cyan)] focus-visible:ring-offset-2"
            >
              Find Doctors
            </Link>
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            {isAuthenticated ? (
              <Link
                to={dashboardPath}
                className="inline-flex items-center gap-2 rounded-[10px] bg-[var(--pub-teal)] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--pub-teal-dark)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pub-cyan)] focus-visible:ring-offset-2"
              >
                <LayoutDashboard size={16} aria-hidden="true" />
                Dashboard
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className="rounded-[10px] px-3.5 py-2.5 text-sm font-semibold text-[var(--pub-charcoal)] transition-colors hover:text-[var(--pub-teal)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pub-cyan)] focus-visible:ring-offset-2"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 rounded-[10px] bg-[var(--pub-teal)] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--pub-teal-dark)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pub-cyan)] focus-visible:ring-offset-2"
                >
                  Get Started
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(open => !open)}
            aria-expanded={menuOpen}
            aria-controls="public-mobile-menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-[var(--pub-line)] text-[var(--pub-charcoal)] transition-colors hover:bg-[var(--pub-ice-50)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pub-cyan)] focus-visible:ring-offset-2 lg:hidden"
          >
            <span className="sr-only">{menuOpen ? 'Close menu' : 'Open menu'}</span>
            {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div id="public-mobile-menu" className="border-t border-[var(--pub-line)] bg-white lg:hidden">
          <nav aria-label="Mobile" className="mx-auto flex max-w-7xl flex-col px-5 py-3">
            {SECTION_LINKS.map(link => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-2 py-2.5 text-sm font-semibold text-[var(--pub-charcoal)] hover:bg-[var(--pub-ice-50)]"
              >
                {link.label}
              </a>
            ))}
            <Link
              to="/patient/doctors"
              onClick={() => setMenuOpen(false)}
              className="rounded-lg px-2 py-2.5 text-sm font-semibold text-[var(--pub-charcoal)] hover:bg-[var(--pub-ice-50)]"
            >
              Find Doctors
            </Link>
            <div className="mt-2 flex flex-col gap-2 border-t border-[var(--pub-line)] pt-3">
              {isAuthenticated ? (
                <Link
                  to={dashboardPath}
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-[10px] bg-[var(--pub-teal)] px-4 py-2.5 text-sm font-semibold text-white"
                >
                  <LayoutDashboard size={16} aria-hidden="true" />
                  Go to Dashboard
                </Link>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={() => setMenuOpen(false)}
                    className="inline-flex items-center justify-center rounded-[10px] border border-[var(--pub-line)] px-4 py-2.5 text-sm font-semibold text-[var(--pub-charcoal)]"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setMenuOpen(false)}
                    className="inline-flex items-center justify-center gap-2 rounded-[10px] bg-[var(--pub-teal)] px-4 py-2.5 text-sm font-semibold text-white"
                  >
                    Get Started
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
