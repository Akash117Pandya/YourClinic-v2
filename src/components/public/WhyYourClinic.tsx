import { benefits } from '../../data/publicContent';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function WhyYourClinic() {
  return (
    <section className="bg-[#F3F9FC] py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Why YourCare360"
            title="Built around how care actually happens"
            description="Six things the platform genuinely does today, described without claims it cannot back up."
          />
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit, index) => (
            <Reveal key={benefit.title} delay={index * 60} className="h-full">
              <div className="flex h-full gap-3.5 rounded-2xl border border-[var(--pub-line)] bg-white p-5 transition-colors duration-300 hover:border-[var(--pub-cyan)]/50">
                <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-[var(--pub-ice-50)] text-[var(--pub-teal)]">
                  <benefit.Icon size={18} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-[0.92rem] font-bold text-[var(--pub-charcoal)]">{benefit.title}</h3>
                  <p className="mt-1.5 text-[0.83rem] leading-relaxed text-[var(--pub-muted)]">
                    {benefit.text}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
