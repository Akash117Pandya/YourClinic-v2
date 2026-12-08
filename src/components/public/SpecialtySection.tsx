import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { publicSpecialties } from '../../data/publicContent';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function SpecialtySection() {
  return (
    <section id="specialties" className="pub-anchor bg-[#F3F9FC] py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Specialties"
            title="Explore care by specialty"
            description="Every specialty below is one that the directory currently lists doctors for, so the filter always has results."
            action={
              <Link
                to="/patient/doctors"
                className="inline-flex items-center gap-2 rounded-[10px] border border-[var(--pub-line)] bg-white px-4 py-2.5 text-[0.82rem] font-semibold text-[var(--pub-charcoal)] transition-colors hover:border-[var(--pub-cyan)] hover:text-[var(--pub-teal)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pub-cyan)] focus-visible:ring-offset-2"
              >
                View all specialties
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            }
          />
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {publicSpecialties.map((specialty, index) => (
            <Reveal key={specialty.name} delay={index * 60} className="h-full">
              <Link
                to={`/patient/doctors?specialty=${encodeURIComponent(specialty.name)}`}
                className="group flex h-full flex-col rounded-2xl border border-[var(--pub-line)] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--pub-cyan)] hover:shadow-[0_20px_44px_-26px_rgba(42,44,52,0.42)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pub-cyan)] focus-visible:ring-offset-2"
              >
                <div className="flex items-start justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--pub-ice-50)] text-[var(--pub-teal)] transition-colors duration-300 group-hover:bg-[var(--pub-teal)] group-hover:text-white">
                    <specialty.Icon size={20} aria-hidden="true" />
                  </span>
                  <ArrowUpRight
                    size={16}
                    aria-hidden="true"
                    className="text-[var(--pub-ice)] transition-colors duration-300 group-hover:text-[var(--pub-cyan)]"
                  />
                </div>
                <h3 className="mt-4 text-[0.97rem] font-bold text-[var(--pub-charcoal)]">
                  {specialty.name}
                </h3>
                <p className="mt-1 flex-1 text-[0.83rem] leading-relaxed text-[var(--pub-muted)]">
                  {specialty.blurb}
                </p>
                <p className="mt-3 text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-[var(--pub-teal)]">
                  {specialty.doctors} {specialty.doctors === 1 ? 'doctor' : 'doctors'}
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
