import { useId } from 'react';

interface BrandMarkProps {
  size?: number;
  className?: string;
}

/**
 * The YourCare360 mark: a heart carrying a pulse line on an ocean-teal tile.
 * Pure inline SVG so it stays crisp from 16px favicon up to print size.
 */
export function BrandMark({ size = 36, className = '' }: BrandMarkProps) {
  const gradientId = `yc-mark-${useId().replace(/:/g, '')}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={className}
      role="img"
      aria-label="YourCare360"
    >
      <defs>
        <linearGradient id={gradientId} x1="10" y1="6" x2="54" y2="60" gradientUnits="userSpaceOnUse">
          <stop stopColor="#238273" />
          <stop offset="1" stopColor="#07ADCB" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill={`url(#${gradientId})`} />
      <path
        d="M32 49.5C32 49.5 15.5 39.8 15.5 28.4C15.5 22.3 20.2 17.9 25.6 17.9C29.1 17.9 31.1 19.7 32 21.4C32.9 19.7 34.9 17.9 38.4 17.9C43.8 17.9 48.5 22.3 48.5 28.4C48.5 39.8 32 49.5 32 49.5Z"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="4.2"
        strokeLinejoin="round"
      />
      <path
        d="M21 31.2H26.6L29.2 25.4L33.4 38.2L35.9 31.2H43"
        fill="none"
        stroke="#CDE7F0"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface BrandLogoProps {
  size?: number;
  tone?: 'light' | 'dark';
  variant?: 'full' | 'mark';
  className?: string;
}

/**
 * Lockup of mark + wordmark. `tone="dark"` is for charcoal/sidebar surfaces.
 */
export function BrandLogo({ size = 36, tone = 'light', variant = 'full', className = '' }: BrandLogoProps) {
  const wordColor = tone === 'dark' ? 'text-white' : 'text-[#2A2C34]';
  const accentColor = tone === 'dark' ? 'text-[#5BD7EC]' : 'text-[#238273]';

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <BrandMark size={size} className="flex-shrink-0" />
      {variant === 'full' && (
        <span
          className={`pub-display font-extrabold leading-none tracking-tight ${wordColor}`}
          style={{ fontSize: Math.round(size * 0.47) }}
        >
          YourCare<span className={accentColor}>360</span>
        </span>
      )}
    </span>
  );
}
