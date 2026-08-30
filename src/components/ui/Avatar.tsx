import type { ReactNode } from 'react';

type Size = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
type Color = 'blue' | 'purple' | 'teal' | 'rose' | 'amber' | 'green' | 'slate';

const sizeMap: Record<Size, string> = {
  xs: 'w-7 h-7 text-xs',
  sm: 'w-9 h-9 text-sm',
  md: 'w-11 h-11 text-base',
  lg: 'w-14 h-14 text-lg',
  xl: 'w-20 h-20 text-2xl',
};

const colorMap: Record<Color, string> = {
  blue: 'bg-gradient-to-br from-blue-400 to-blue-600',
  purple: 'bg-gradient-to-br from-purple-400 to-purple-600',
  teal: 'bg-gradient-to-br from-teal-400 to-teal-600',
  rose: 'bg-gradient-to-br from-rose-400 to-rose-600',
  amber: 'bg-gradient-to-br from-amber-400 to-amber-600',
  green: 'bg-gradient-to-br from-green-400 to-green-600',
  slate: 'bg-gradient-to-br from-slate-400 to-slate-600',
};

interface AvatarProps {
  initials: string;
  size?: Size;
  color?: Color;
  children?: ReactNode;
  className?: string;
}

export function Avatar({ initials, size = 'md', color = 'blue', children, className = '' }: AvatarProps) {
  return (
    <div className={`${sizeMap[size]} ${colorMap[color]} rounded-full flex items-center justify-center text-white font-bold flex-shrink-0 hover:scale-105 transition-transform ${className}`}>
      {children || initials}
    </div>
  );
}

type BadgeVariant = 'blue' | 'purple' | 'success' | 'warning' | 'error' | 'info' | 'neutral';

const badgeColorMap: Record<BadgeVariant, string> = {
  blue: 'bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-500/30',
  purple: 'bg-purple-50 dark:bg-purple-500/15 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-500/30',
  success: 'bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30',
  warning: 'bg-amber-50 dark:bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-500/30',
  error: 'bg-red-50 dark:bg-red-500/15 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-500/30',
  info: 'bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-500/30',
  neutral: 'bg-slate-100 dark:bg-[var(--bg-tertiary)] text-slate-600 dark:text-[var(--text-secondary)] border border-slate-200 dark:border-[var(--border-color)]',
};

interface BadgeProps {
  variant?: BadgeVariant;
  children: ReactNode;
  className?: string;
}

export function Badge({ variant = 'neutral', children, className = '' }: BadgeProps) {
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${badgeColorMap[variant]} ${className}`}>
      {children}
    </span>
  );
}

export function VerifiedBadge() {
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-blue-50 dark:bg-blue-500/15 text-blue-600 dark:text-blue-300 border border-blue-200 dark:border-blue-500/30">
      ✓ Verified
    </span>
  );
}
