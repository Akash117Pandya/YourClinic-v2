import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Reveal } from './Reveal';

export function FinalCTA() {
  return (
    <section className="pb-16 pt-16 lg:pb-20 lg:pt-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[24px] bg-[var(--pub-charcoal)] px-6 py-12 text-center sm:px-10 lg:px-16 lg:py-16">
            <div
              className="pointer-events-none absolute inset-0"
              aria-hidden="true"
              style={{
                backgroundImage:
                  'radial-gradient(620px 320px at 12% -10%, rgba(7,173,203,0.30), transparent 70%), radial-gradient(520px 320px at 88% 110%, rgba(35,130,115,0.34), transparent 70%)',
              }}
            />
            <div className="relative">
              <h2 className="pub-display text-[1.8rem] font-extrabold leading-tight text-white sm:text-[2.3rem]">
                Your health journey starts here.
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-[0.95rem] leading-relaxed text-white/70">
                Discover a simpler way to connect with doctors and manage your healthcare.
              </p>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 rounded-[10px] bg-[var(--pub-cyan)] px-5 py-3 text-sm font-bold text-[#06222A] transition-colors hover:bg-[#2AC1DC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--pub-charcoal)]"
                >
                  Get Started
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link
                  to="/patient/doctors"
                  className="inline-flex items-center gap-2 rounded-[10px] border border-white/25 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--pub-charcoal)]"
                >
                  Find a Doctor
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
