import React from 'react';

/**
 * Centralized Burnly Brand Logo using the 3 custom brand assets:
 * - "mark": square icon mark (sidebar, favicon, compact headers)
 * - "horizontal": wide icon + wordmark lockup (navbar, footer, auth headers)
 * - "stacked": vertical lockup with tagline (brand showcase panels)
 */
export const BrandLogo = ({
  variant = 'mark',
  showText = true,
  className = '',
  sizeClass = '',
}) => {
  if (variant === 'horizontal') {
    return (
      <img
        src="/logos/burnly-lockup-horizontal.jpg"
        alt="Burnly — Financial Intelligence"
        className={`${sizeClass || 'h-9 w-auto'} object-contain rounded-lg mix-blend-lighten select-none ${className}`}
        draggable="false"
      />
    );
  }

  if (variant === 'stacked') {
    return (
      <img
        src="/logos/burnly-lockup-stacked.jpg"
        alt="Burnly — Financial Intelligence, Startup Clarity"
        className={`${sizeClass || 'w-44 h-auto'} object-contain rounded-xl mix-blend-lighten select-none ${className}`}
        draggable="false"
      />
    );
  }

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <img
        src="/logos/burnly-mark.jpg"
        alt="Burnly"
        className={`${sizeClass || 'w-7 h-7'} object-contain rounded-lg mix-blend-lighten select-none shrink-0`}
        draggable="false"
      />
      {showText && (
        <span className="text-base font-semibold text-ink-primary tracking-tight">
          Burnly
        </span>
      )}
    </span>
  );
};
