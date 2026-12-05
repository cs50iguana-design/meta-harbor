/** Meta Harbor logo mark — hexagon harbor + M + water line. */
export function LogoMark({ className, withWordmark = false }: { className?: string; withWordmark?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className ?? ""}`}>
      <svg viewBox="0 0 48 48" className="h-8 w-8 shrink-0" aria-hidden="true">
        <defs>
          <linearGradient id="mhg" x1="6" y1="6" x2="42" y2="42" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#22d3ee" />
            <stop offset="1" stopColor="#0e7490" />
          </linearGradient>
        </defs>
        <path
          d="M24 5 40 14.1v18.2L24 41.5 8 32.3V14.1L24 5Z"
          fill="none"
          stroke="url(#mhg)"
          strokeWidth="2.2"
          opacity="0.9"
        />
        <path
          d="M16.5 18.5v11l7.5-6.2 7.5 6.2v-11"
          fill="none"
          stroke="#eaf6fb"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M20 33.2c1.3 1.1 2.5 1.6 4 1.6s2.7-.5 4-1.6"
          fill="none"
          stroke="#22d3ee"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="24" cy="29.8" r="1.3" fill="#22d3ee" />
      </svg>
      {withWordmark && (
        <span className="font-display text-[17px] font-semibold tracking-[0.08em] text-frost">
          META<span className="text-accent">HARBOR</span>
        </span>
      )}
    </span>
  );
}
