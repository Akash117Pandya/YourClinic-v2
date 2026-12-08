import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { faqs } from '../../data/publicContent';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="pub-anchor bg-[#F3F9FC] py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="FAQ"
            title="Questions people ask before signing up"
            description="Answers reflect what the application actually does."
            align="center"
          />
        </Reveal>

        <Reveal delay={80}>
          <div className="mx-auto max-w-3xl rounded-2xl border border-[var(--pub-line)] bg-white px-5 sm:px-7">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={faq.question}
                  className={index === faqs.length - 1 ? '' : 'border-b border-[var(--pub-line)]'}
                >
                  <h3>
                    <button
                      type="button"
                      id={`faq-button-${index}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${index}`}
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      className="flex w-full items-center justify-between gap-4 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pub-cyan)] focus-visible:ring-offset-2"
                    >
                      <span className="text-[0.9rem] font-semibold text-[var(--pub-charcoal)] sm:text-[0.95rem]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        size={18}
                        aria-hidden="true"
                        className={`flex-shrink-0 text-[var(--pub-teal)] transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </h3>
                  <div
                    id={`faq-panel-${index}`}
                    role="region"
                    aria-labelledby={`faq-button-${index}`}
                    data-open={isOpen}
                    className="pub-faq-panel"
                  >
                    <div>
                      <p className="pb-5 pr-6 text-[0.85rem] leading-relaxed text-[var(--pub-muted)]">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
