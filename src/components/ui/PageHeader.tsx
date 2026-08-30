import type { ReactNode } from 'react';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  children?: ReactNode;
}

export function PageHeader({ title, subtitle, children }: PageHeaderProps) {
  return (
    <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-[var(--text-primary)] tracking-tight">{title}</h1>
        {subtitle && <p className="text-sm text-slate-500 dark:text-[var(--text-muted)] mt-1">{subtitle}</p>}
      </div>
      {children && <div className="flex gap-2">{children}</div>}
    </div>
  );
}

interface Day {
  label: string;
  num: number;
  date: Date;
  hasAppointments: boolean;
}

interface DaySelectorProps {
  days: Day[];
  selectedIdx: number;
  onSelect: (idx: number) => void;
}

export function DaySelector({ days, selectedIdx, onSelect }: DaySelectorProps) {
  return (
    <div className="flex gap-1.5 mb-6 overflow-x-auto pb-1">
      {days.map((day, i) => (
        <button
          key={i}
          onClick={() => onSelect(i)}
          className={`flex flex-col items-center px-3 py-2.5 rounded-lg border-[1.5px] transition-all duration-200 min-w-[56px] flex-shrink-0 ${
            i === selectedIdx
              ? 'border-blue-500 bg-gradient-to-br from-blue-500 to-blue-600 text-white shadow-md shadow-blue-500/30'
              : 'border-slate-200 dark:border-[var(--border-color)] bg-white dark:bg-[var(--bg-secondary)] hover:border-blue-300 hover:bg-blue-50 dark:hover:bg-blue-500/10 text-slate-800 dark:text-[var(--text-primary)]'
          }`}
        >
          <span className={`text-[0.6rem] font-semibold uppercase tracking-wider ${i === selectedIdx ? 'text-white/80' : 'text-slate-400 dark:text-[var(--text-muted)]'}`}>
            {day.label}
          </span>
          <span className={`text-lg font-extrabold mt-0.5 ${i === selectedIdx ? 'text-white' : 'text-slate-800 dark:text-[var(--text-primary)]'}`}>
            {day.num}
          </span>
          <span className={`w-1.5 h-1.5 rounded-full mt-1 ${day.hasAppointments ? (i === selectedIdx ? 'bg-white/70' : 'bg-blue-400') : 'bg-transparent'}`} />
        </button>
      ))}
    </div>
  );
}

interface Step {
  label: string;
}

interface StepsProps {
  steps: Step[];
  current: number;
}

export function Steps({ steps, current }: StepsProps) {
  return (
    <div className="flex items-center gap-2 mb-7 flex-wrap">
      {steps.map((step, i) => (
        <div key={i} className="flex items-center gap-2">
          <div className={`flex items-center gap-2 text-sm font-medium transition-colors ${
            i === current ? 'text-blue-600 dark:text-blue-400' : i < current ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400 dark:text-[var(--text-muted)]'
          }`}>
            <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all ${
              i === current
                ? 'border-blue-500 bg-blue-500 text-white shadow-md shadow-blue-500/30'
                : i < current
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400'
                  : 'border-slate-300 dark:border-[var(--border-color)] bg-white dark:bg-[var(--bg-secondary)] text-slate-400 dark:text-[var(--text-muted)]'
            }`}>
              {i < current ? '✓' : i + 1}
            </div>
            {step.label}
          </div>
          {i < steps.length - 1 && (
            <div className={`w-7 h-0.5 rounded ${i < current ? 'bg-blue-400' : 'bg-slate-200 dark:bg-[var(--border-color)]'}`} />
          )}
        </div>
      ))}
    </div>
  );
}

interface EmptyStateProps {
  icon: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="text-center py-12 px-8">
      <div className="text-5xl mb-4 opacity-30 flex justify-center">{icon}</div>
      <h3 className="text-base font-semibold text-slate-700 dark:text-[var(--text-primary)] mb-1">{title}</h3>
      <p className="text-sm text-slate-500 dark:text-[var(--text-muted)] mb-5">{description}</p>
      {action}
    </div>
  );
}
