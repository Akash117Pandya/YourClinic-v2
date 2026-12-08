import { Link } from 'react-router-dom';
import { BrandLogo } from '../brand/BrandLogo';

const exploreLinks = [
  { label: 'Find Doctors', to: '/patient/doctors' },
  { label: 'Specialties', href: '#specialties' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'About Us', href: '#about' },
];

const patientLinks = [
  { label: 'Login', to: '/login' },
  { label: 'Register', to: '/register' },
  { label: 'Appointments', to: '/patient/appointments' },
  { label: 'Health Records', to: '/patient/documents' },
];

const doctorLinks = [
  { label: 'Doctor Login', to: '/login' },
  { label: 'Doctor Registration', to: '/register' },
];

const infoLinks = [
  { label: 'About Us', href: '#about' },
  { label: 'FAQs', href: '#faq' },
];

function FooterLink({ label, to, href }: { label: string; to?: string; href?: string }) {
  const className =
    'text-[0.83rem] text-white/60 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pub-cyan)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--pub-charcoal)] rounded';

  if (to) {
    return (
      <Link to={to} className={className}>
        {label}
      </Link>
    );
  }

  return (
    <a href={href} className={className}>
      {label}
    </a>
  );
}

export function PublicFooter() {
  return (
    <footer className="pub-footer bg-[var(--pub-charcoal)] pb-8 pt-14 text-white">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <BrandLogo size={36} tone="dark" />
            </div>
            <p className="mt-4 max-w-xs text-[0.83rem] leading-relaxed text-white/60">
              A connected workspace for doctor discovery, appointments, consultations and medical records —
              for patients and the doctors who care for them.
            </p>
            <p className="mt-4 max-w-xs text-[0.72rem] leading-relaxed text-white/40">
              Demonstration build. Doctor profiles, availability and records are sample data and this is not
              a medical service.
            </p>
          </div>

          <nav aria-label="Explore">
            <h2 className="text-[0.72rem] font-bold uppercase tracking-[0.14em] text-white/40">Explore</h2>
            <ul className="mt-4 space-y-2.5">
              {exploreLinks.map(link => (
                <li key={link.label}>
                  <FooterLink {...link} />
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="For patients">
            <h2 className="text-[0.72rem] font-bold uppercase tracking-[0.14em] text-white/40">
              For Patients
            </h2>
            <ul className="mt-4 space-y-2.5">
              {patientLinks.map(link => (
                <li key={link.label}>
                  <FooterLink {...link} />
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="For doctors">
            <h2 className="text-[0.72rem] font-bold uppercase tracking-[0.14em] text-white/40">
              For Doctors
            </h2>
            <ul className="mt-4 space-y-2.5">
              {doctorLinks.map(link => (
                <li key={link.label}>
                  <FooterLink {...link} />
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Information">
            <h2 className="text-[0.72rem] font-bold uppercase tracking-[0.14em] text-white/40">
              Information
            </h2>
            <ul className="mt-4 space-y-2.5">
              {infoLinks.map(link => (
                <li key={link.label}>
                  <FooterLink {...link} />
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-[0.75rem] text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} YourCare360. All rights reserved.</p>
          <p>Made for a demonstration of connected healthcare.</p>
        </div>
      </div>
    </footer>
  );
}
