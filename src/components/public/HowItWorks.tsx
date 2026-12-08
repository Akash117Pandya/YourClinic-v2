import { processSteps } from '../../data/publicContent';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function HowItWorks() {
  return (
    <section id="how-it-works" className="pub-anchor py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="How it works"
            title="From search to follow-up in four steps"
            description="The same flow the application implements today — no extra steps invented for the homepage."
            align="center"
          />
        </Reveal>

        <div className="relative mt-12">
          <div
            className="absolute inset-x-8 top-[26px] hidden h-px bg-gradient-to-r from-transparent via-[var(--pub-ice)] to-transparent lg:block"
            aria-hidden="true"
          />

          <ol className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {processSteps.map((step, index) => (
              <li key={step.title}>
                <Reveal delay={index * 80}>
                  <div className="flex items-start gap-4 lg:block">
                    <div className="relative flex h-[52px] w-[52px] flex-shrink-0 items-center justify-center rounded-full border border-[var(--pub-ice)] bg-white text-[var(--pub-teal)] pub-shadow">
                      <step.Icon size={20} aria-hidden="true" />
                      <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-[var(--pub-teal)] text-[0.62rem] font-bold text-white">
                        {index + 1}
                      </span>
                    </div>
                    <div className="lg:mt-4">
                      <h3 className="text-[0.95rem] font-bold text-[var(--pub-charcoal)]">{step.title}</h3>
                      <p className="mt-1.5 text-[0.83rem] leading-relaxed text-[var(--pub-muted)]">
                        {step.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
