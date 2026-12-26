export function BrandLogo({ showWordmark = true }) {
  return (
    <span className="brand-link">
      <svg
        className="brand-emblem"
        width="36"
        height="36"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Soft recessed secondary arch plane */}
        <path
          d="M17.5 33V22.5A8.25 8.25 0 0 1 34 22.5V33Z"
          fill="var(--accent)"
          opacity="0.88"
        />
        {/* Primary minimalist architectural arch contour */}
        <path
          d="M6 33V17A9.5 9.5 0 0 1 25 17V33"
          stroke="currentColor"
          strokeWidth="1.4"
          fill="none"
        />
        {/* Delicate hanging pendant line and orb */}
        <line
          x1="15.5"
          y1="7.5"
          x2="15.5"
          y2="14.2"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <circle cx="15.5" cy="16.2" r="2.1" fill="currentColor" />
        {/* Crisp architectural floor baseline */}
        <line
          x1="3"
          y1="33"
          x2="37"
          y2="33"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="square"
        />
      </svg>
      {showWordmark && (
        <span className="brand-english">
          <span className="brand-wordmark">NAQSH</span>
          <span className="brand-submark">INTERIORS</span>
        </span>
      )}
    </span>
  );
}
