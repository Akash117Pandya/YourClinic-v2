import { Check } from 'lucide-react';
import clinicImage from '../../assets/public/clinic-interior.jpg';
import { Reveal } from './Reveal';

const facts = [
  'Patients and doctors sign in separately and land on their own dashboard',
  'Appointments include a health briefing, waiting room and follow-up notes',
  'Documents, timeline, medications and family profiles share one workspace',
];

export function AboutSection() {
  return (
    <section id="about" className="pub-anchor py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative">
              <div className="absolute -inset-3 rounded-[28px] bg-[var(--pub-ice-100)]/60 blur-2xl" aria-hidden="true" />
              <img
                src={clinicImage}
                alt="A calm, modern clinic reception and waiting area with natural daylight"
                width={1248}
                height={832}
                className="relative h-[300px] w-full rounded-[20px] border border-white/70 object-cover pub-shadow-lg sm:h-[360px]"
              />
            </div>
          </Reveal>

          <Reveal delay={90}>
            <div className="flex items-center gap-2 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-[var(--pub-teal)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--pub-cyan)]" aria-hidden="true" />
              About us
            </div>
            <h2 className="pub-display mt-3 text-[1.7rem] font-extrabold leading-[1.15] text-[var(--pub-charcoal)] sm:text-[2.05rem]">
              One workspace for patients and the doctors who care for them
            </h2>
            <p className="mt-4 text-[0.95rem] leading-relaxed text-[var(--pub-muted)]">
              YourCare360 connects the two sides of a consultation. Patients search for a specialist, book a
              slot and keep their records in one place; doctors see their day, their patients and the notes
              from each consultation.
            </p>
            <p className="mt-3 text-[0.95rem] leading-relaxed text-[var(--pub-muted)]">
              This build is a demonstration project. The interface, routing and data flows are real, while
              doctor profiles, availability and records are sample data stored in your browser.
            </p>

            <ul className="mt-6 space-y-2.5">
              {facts.map(fact => (
                <li key={fact} className="flex items-start gap-2.5 text-[0.85rem] text-[var(--pub-charcoal)]">
                  <span className="mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-[var(--pub-teal)]/10 text-[var(--pub-teal)]">
                    <Check size={11} strokeWidth={3} aria-hidden="true" />
                  </span>
                  {fact}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
