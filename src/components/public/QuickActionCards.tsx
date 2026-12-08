import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { quickActions } from '../../data/publicContent';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function QuickActionCards() {
  return (
    <section aria-labelledby="quick-access" className="py-14 lg:py-16">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Quick access"
            title="Start with what you need"
            description="Four shortcuts into the platform — each one opens the real page in your patient workspace."
          />
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {quickActions.map((action, index) => (
            <Reveal key={action.title} delay={index * 70} className="h-full">
              <Link
                to={action.href}
                className="group flex h-full flex-col rounded-2xl border border-[var(--pub-line)] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--pub-cyan)] hover:shadow-[0_20px_44px_-26px_rgba(42,44,52,0.42)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pub-cyan)] focus-visible:ring-offset-2"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--pub-ice-50)] text-[var(--pub-teal)] transition-colors duration-300 group-hover:bg-[var(--pub-teal)] group-hover:text-white">
                  <action.Icon size={20} aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-[0.95rem] font-bold text-[var(--pub-charcoal)]">{action.title}</h3>
                <p className="mt-1.5 flex-1 text-[0.83rem] leading-relaxed text-[var(--pub-muted)]">
                  {action.text}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[0.78rem] font-semibold text-[var(--pub-teal)]">
                  Open
                  <ArrowRight
                    size={14}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-0.5"
                  />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
