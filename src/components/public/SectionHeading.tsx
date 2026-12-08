import type { ReactNode } from 'react';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: ReactNode;
  align?: 'left' | 'center';
}

export function SectionHeading({ eyebrow, title, description, action, align = 'left' }: SectionHeadingProps) {
  const centered = align === 'center';

  return (
    <div
      className={`mb-9 flex flex-col gap-5 ${
        centered ? 'items-center text-center' : 'sm:flex-row sm:items-end sm:justify-between'
      }`}
    >
      <div className={centered ? 'max-w-2xl' : 'max-w-2xl'}>
        {eyebrow && (
          <div
            className={`mb-3 flex items-center gap-2 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-[var(--pub-teal)] ${
              centered ? 'justify-center' : ''
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--pub-cyan)]" aria-hidden="true" />
            {eyebrow}
          </div>
        )}
        <h2 className="pub-display text-[1.7rem] font-extrabold leading-[1.15] text-[var(--pub-charcoal)] sm:text-[2.05rem]">
          {title}
        </h2>
        {description && (
          <p className="mt-3 text-[0.95rem] leading-relaxed text-[var(--pub-muted)]">{description}</p>
        )}
      </div>
      {action && <div className="flex-shrink-0">{action}</div>}
    </div>
  );
}
