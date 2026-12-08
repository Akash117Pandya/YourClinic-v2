import { Link } from 'react-router-dom';
import { ArrowRight, Check, MapPin } from 'lucide-react';
import heroImage from '../../assets/public/hero-consultation.jpg';
import { DoctorSearch } from './DoctorSearch';
import { DoctorImage } from '../ui/DoctorImage';
import { mockDoctors } from '../../data/mockData';

const assurances = [
  'Browse doctors by specialty',
  'Book in-person or video appointments',
  'Keep reports and prescriptions together',
];

export function HeroSection() {
  const leadDoctor = mockDoctors[0];

  return (
    <section id="home" className="pub-anchor relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 pub-hero-glow" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-10 lg:px-8 lg:pb-24 lg:pt-16">
        <div className="grid items-center gap-12 lg:grid-cols-[1.04fr_0.96fr] lg:gap-14">
          <div className="pub-hero-in">
            <p className="inline-flex items-center gap-2 rounded-full border border-[var(--pub-ice)] bg-white/80 px-3 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-[var(--pub-teal)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--pub-cyan)]" aria-hidden="true" />
              Digital healthcare for India
            </p>

            <h1 className="pub-display mt-5 text-[2.35rem] font-extrabold leading-[1.06] text-[var(--pub-charcoal)] sm:text-[3rem] lg:text-[3.4rem]">
              Healthcare, <span className="text-[var(--pub-teal)]">connected.</span>
            </h1>

            <p className="mt-4 max-w-xl text-[1rem] leading-relaxed text-[var(--pub-muted)]">
              Find the right doctor. Book appointments. Manage your health journey — all in one place.
            </p>

            <div className="mt-7 max-w-xl">
              <DoctorSearch />
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                to="/patient/doctors"
                className="inline-flex items-center gap-2 rounded-[10px] bg-[var(--pub-teal)] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--pub-teal-dark)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pub-cyan)] focus-visible:ring-offset-2"
              >
                Find a Doctor
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link
                to="/register"
                className="inline-flex items-center gap-2 rounded-[10px] border border-[var(--pub-line)] bg-white px-5 py-3 text-sm font-semibold text-[var(--pub-charcoal)] transition-colors hover:border-[var(--pub-cyan)] hover:text-[var(--pub-teal)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pub-cyan)] focus-visible:ring-offset-2"
              >
                Create Account
              </Link>
              <span className="text-[0.83rem] text-[var(--pub-muted)]">
                Already registered?{' '}
                <Link
                  to="/login"
                  className="font-semibold text-[var(--pub-teal)] underline-offset-4 hover:underline"
                >
                  Sign in
                </Link>
              </span>
            </div>

            <ul className="mt-8 grid gap-2.5 sm:grid-cols-2">
              {assurances.map(item => (
                <li key={item} className="flex items-start gap-2 text-[0.82rem] text-[var(--pub-muted)]">
                  <span className="mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-[var(--pub-teal)]/10 text-[var(--pub-teal)]">
                    <Check size={11} strokeWidth={3} aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative mx-auto w-full max-w-[520px] lg:max-w-none">
            <div
              className="absolute -inset-4 rounded-[32px] bg-[var(--pub-ice-100)]/70 blur-2xl"
              aria-hidden="true"
            />
            <figure className="relative overflow-hidden rounded-[22px] border border-white/70 bg-white pub-shadow-lg">
              <img
                src={heroImage}
                alt="A doctor in a white coat talking with a patient in a bright consultation room"
                width={880}
                height={1184}
                className="h-[400px] w-full object-cover sm:h-[460px] lg:h-[520px]"
              />
              <figcaption className="absolute inset-x-3 bottom-3 rounded-xl border border-[var(--pub-line)] bg-white/95 p-3.5 backdrop-blur">
                <div className="flex items-center gap-3">
                  <DoctorImage
                    src={leadDoctor.profileImage}
                    initials={leadDoctor.initials}
                    name={leadDoctor.name}
                    size="md"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[0.82rem] font-bold text-[var(--pub-charcoal)]">
                      {leadDoctor.name}
                    </p>
                    <p className="text-[0.72rem] font-semibold text-[var(--pub-teal)]">
                      {leadDoctor.specialization} · {leadDoctor.experience} yrs
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[0.82rem] font-extrabold text-[var(--pub-charcoal)]">
                      ₹{leadDoctor.fee}
                    </p>
                    <p className="text-[0.65rem] text-[var(--pub-muted)]">per visit</p>
                  </div>
                </div>
                <p className="mt-2 flex items-center gap-1.5 text-[0.68rem] text-[var(--pub-muted)]">
                  <MapPin size={11} aria-hidden="true" />
                  {leadDoctor.location}
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
