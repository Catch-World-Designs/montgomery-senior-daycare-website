// Purely decorative shapes. Hidden from screen readers, never block clicks,
// and hidden in high contrast mode (class "decor").

export function Leaf({ className = "" }: { className?: string }) {
  return (
    <svg className={`decor pointer-events-none absolute ${className}`} viewBox="0 0 100 100" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M50 4C92 30 92 76 50 96 8 76 8 30 50 4Z" />
      <path d="M50 22V92" stroke="#fff" strokeOpacity="0.5" strokeWidth="2" fill="none" />
      <path d="M50 46 32 34M50 60 28 46M50 46 68 34M50 60 72 46" stroke="#fff" strokeOpacity="0.4" strokeWidth="1.5" fill="none" />
    </svg>
  );
}

export function Blob({ className = "" }: { className?: string }) {
  return (
    <svg className={`decor pointer-events-none absolute ${className}`} viewBox="0 0 200 200" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M44 -52C58 -36 70 -18 72 1 74 20 66 39 52 52 38 65 19 72 -1 73 -21 74 -42 69 -57 55 -72 41 -81 19 -79 -2 -77 -23 -64 -43 -48 -58 -32 -73 -12 -84 3 -87 18 -90 30 -68 44 -52Z" transform="translate(100 100) scale(1.3)" />
    </svg>
  );
}

/** A soft curve that sits on the top edge of a section. Set its color with a text-* class (the previous section's color). */
export function Wave({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`decor pointer-events-none absolute inset-x-0 top-0 block h-8 w-full md:h-14 ${className}`}
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M0 0H1440V30C1200 80 960 70 720 40 480 10 240 10 0 50Z" />
    </svg>
  );
}
