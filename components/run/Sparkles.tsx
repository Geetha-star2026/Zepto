export function StarOutline({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
      <path d="M24 4L28 16L16 12L28 20L16 24L28 28L24 44L20 28L32 32L20 24L32 20L20 16Z" strokeLinejoin="round" />
    </svg>
  );
}

export function StarPentagram({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
      <path d="M20 4L24.5 15L36 15L27 22L30 34L20 27L10 34L13 22L4 15L15.5 15Z" strokeLinejoin="round" />
      <path d="M20 4L10 34M20 4L30 34M4 15L36 15M10 34L36 15M30 34L4 15" />
    </svg>
  );
}

export function Sparkle4({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2L13.5 9.5L21 11L13.5 12.5L12 20L10.5 12.5L3 11L10.5 9.5Z" />
    </svg>
  );
}

export function Sparkle4Small({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" className={className} aria-hidden="true">
      <path d="M8 1L9 6L14 7L9 8L8 13L7 8L2 7L7 6Z" />
    </svg>
  );
}

export function ShootingStar({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 32" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true" strokeLinecap="round">
      <path d="M36 6L37.5 10.5L42 12L37.5 13.5L36 18L34.5 13.5L30 12L34.5 10.5Z" fill="currentColor" stroke="none" />
      <path d="M34 14L20 24" />
      <path d="M32 16L16 22" opacity="0.5" />
      <path d="M30 14L18 20" opacity="0.3" />
    </svg>
  );
}

export function HeartStar({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 21S3 14.5 3 8.5C3 5.5 5.5 3 8 3C9.7 3 11 4 12 5C13 4 14.3 3 16 3C18.5 3 21 5.5 21 8.5C21 14.5 12 21 12 21Z" />
    </svg>
  );
}

export function Starburst({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.2" className={className} aria-hidden="true" strokeLinecap="round">
      <line x1="20" y1="4" x2="20" y2="36" />
      <line x1="4" y1="20" x2="36" y2="20" />
      <line x1="8" y1="8" x2="32" y2="32" />
      <line x1="32" y1="8" x2="8" y2="32" />
      <line x1="12" y1="5" x2="28" y2="35" />
      <line x1="5" y1="12" x2="35" y2="28" />
      <line x1="5" y1="28" x2="35" y2="12" />
      <line x1="28" y1="5" x2="12" y2="35" />
    </svg>
  );
}

export function SparkleCluster({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20 2L21.8 12.2L32 14L21.8 15.8L20 26L18.2 15.8L8 14L18.2 12.2Z" />
      <path d="M10 22L10.8 26.2L15 27L10.8 27.8L10 32L9.2 27.8L5 27L9.2 26.2Z" />
      <path d="M30 4L30.6 7L34 7.5L30.6 8L30 11L29.4 8L26 7.5L29.4 7Z" />
    </svg>
  );
}
