import { Link } from 'react-router-dom';
import { ArrowRight, Clock, MapPin, Star } from 'lucide-react';
import { DEMO_NOTICE, featuredDoctors } from '../../data/publicContent';
import { DoctorImage } from '../ui/DoctorImage';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function FeaturedDoctors() {
  return (
    <section aria-labelledby="featured-doctors" className="py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Featured doctors"
            title="Specialists you can book with"
            description="Real profile fields from the clinic directory — specialty, qualifications, experience, fee and the first available slot."
            action={
              <Link
                to="/patient/doctors"
                className="inline-flex items-center gap-2 rounded-[10px] border border-[var(--pub-line)] bg-white px-4 py-2.5 text-[0.82rem] font-semibold text-[var(--pub-charcoal)] transition-colors hover:border-[var(--pub-cyan)] hover:text-[var(--pub-teal)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pub-cyan)] focus-visible:ring-offset-2"
              >
                View all doctors
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            }
          />
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredDoctors.map((doctor, index) => (
            <Reveal key={doctor.id} delay={index * 70} className="h-full">
              <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--pub-line)] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[var(--pub-cyan)] hover:shadow-[0_22px_48px_-28px_rgba(42,44,52,0.45)]">
                <div className="relative flex h-28 items-center justify-center bg-gradient-to-br from-[var(--pub-ice-50)] to-[var(--pub-ice-100)]">
                  <DoctorImage
                    src={doctor.profileImage}
                    initials={doctor.initials}
                    name={doctor.name}
                    size="xl"
                    className="ring-4 ring-white/80"
                  />
                  {doctor.verified && (
                    <span className="absolute right-3 top-3 rounded-full border border-[var(--pub-cyan)]/30 bg-white px-2 py-0.5 text-[0.62rem] font-bold uppercase tracking-[0.08em] text-[var(--pub-teal)]">
                      Verified
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-4">
                  <h3 className="text-[0.95rem] font-bold text-[var(--pub-charcoal)]">{doctor.name}</h3>
                  <p className="mt-0.5 text-[0.76rem] font-semibold text-[var(--pub-teal)]">
                    {doctor.specialization}
                  </p>
                  <p className="mt-1.5 text-[0.74rem] leading-relaxed text-[var(--pub-muted)]">
                    {doctor.qualification}
                  </p>

                  <div className="mt-2.5 flex items-center gap-1.5 text-[0.72rem] text-[var(--pub-muted)]">
                    <Star size={12} className="fill-[#E8A33D] text-[#E8A33D]" aria-hidden="true" />
                    <span className="font-semibold text-[var(--pub-charcoal)]">{doctor.rating}</span>
                    <span>({doctor.reviews} reviews)</span>
                  </div>

                  <dl className="mt-3 grid grid-cols-2 gap-2 border-y border-[var(--pub-line)] py-2.5 text-[0.72rem]">
                    <div>
                      <dt className="text-[var(--pub-muted)]">Experience</dt>
                      <dd className="font-semibold text-[var(--pub-charcoal)]">{doctor.experience} yrs</dd>
                    </div>
                    <div>
                      <dt className="text-[var(--pub-muted)]">Fee</dt>
                      <dd className="font-semibold text-[var(--pub-charcoal)]">₹{doctor.fee}</dd>
                    </div>
                  </dl>

                  <p className="mt-2.5 flex items-center gap-1.5 text-[0.72rem] text-[var(--pub-muted)]">
                    <MapPin size={11} aria-hidden="true" />
                    {doctor.location}
                  </p>
                  <p className="mt-1.5 flex items-center gap-1.5 text-[0.72rem] font-semibold text-[var(--pub-teal)]">
                    <Clock size={11} aria-hidden="true" />
                    Slots from {doctor.availability[0]}
                  </p>

                  <div className="mt-auto flex gap-2 pt-4">
                    <Link
                      to={`/patient/doctors/${doctor.id}`}
                      className="flex-1 rounded-lg border border-[var(--pub-line)] py-2 text-center text-[0.75rem] font-semibold text-[var(--pub-charcoal)] transition-colors hover:border-[var(--pub-cyan)] hover:text-[var(--pub-teal)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pub-cyan)] focus-visible:ring-offset-2"
                    >
                      View Profile
                    </Link>
                    <Link
                      to={`/patient/book/${doctor.id}`}
                      className="flex-1 rounded-lg bg-[var(--pub-teal)] py-2 text-center text-[0.75rem] font-semibold text-white transition-colors hover:bg-[var(--pub-teal-dark)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pub-cyan)] focus-visible:ring-offset-2"
                    >
                      Book
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="mt-5 text-[0.72rem] leading-relaxed text-[var(--pub-muted)]">{DEMO_NOTICE}</p>
      </div>
    </section>
  );
}
