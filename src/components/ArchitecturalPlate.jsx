export function ArchitecturalPlate({
  variant = 'floorplan',
  title = 'Architectural Concept Plate',
  meta = 'Architectural Drawing',
}) {
  return (
    <div className="arch-plate" role="img" aria-label={`${title}, ${meta}`}>
      {variant === 'floorplan' && (
        <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="20" y="20" width="360" height="200" stroke="currentColor" strokeWidth="1.4" opacity="0.85" />
          <line x1="150" y1="20" x2="150" y2="150" stroke="currentColor" strokeWidth="1.2" opacity="0.7" />
          <line x1="150" y1="120" x2="290" y2="120" stroke="currentColor" strokeWidth="1.2" opacity="0.7" />
          <line x1="290" y1="20" x2="290" y2="220" stroke="currentColor" strokeWidth="1.2" opacity="0.7" />
          <rect x="46" y="48" width="76" height="44" stroke="var(--accent)" strokeWidth="1.2" />
          <circle cx="84" cy="148" r="24" stroke="var(--accent)" strokeWidth="1.1" />
          <rect x="178" y="46" width="84" height="48" stroke="currentColor" strokeWidth="0.9" opacity="0.6" />
          <line x1="194" y1="46" x2="194" y2="94" stroke="currentColor" strokeWidth="0.6" opacity="0.4" />
          <line x1="246" y1="46" x2="246" y2="94" stroke="currentColor" strokeWidth="0.6" opacity="0.4" />
          <rect x="314" y="54" width="44" height="122" stroke="var(--accent)" strokeWidth="1.1" strokeDasharray="4 4" />
          <path d="M150 150 A34 34 0 0 0 184 184" stroke="currentColor" strokeWidth="0.9" opacity="0.55" />
          <line x1="150" y1="184" x2="184" y2="184" stroke="currentColor" strokeWidth="0.9" opacity="0.55" />
          <line x1="20" y1="232" x2="380" y2="232" stroke="currentColor" strokeWidth="0.6" opacity="0.35" />
          <line x1="20" y1="227" x2="20" y2="237" stroke="currentColor" strokeWidth="0.8" opacity="0.45" />
          <line x1="380" y1="227" x2="380" y2="237" stroke="currentColor" strokeWidth="0.8" opacity="0.45" />
          <line x1="20" y1="10" x2="150" y2="10" stroke="var(--accent)" strokeWidth="0.8" opacity="0.7" />
        </svg>
      )}

      {variant === 'joinery' && (
        <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Minimalist table elevation & chair study */}
          <line x1="28" y1="196" x2="372" y2="196" stroke="currentColor" strokeWidth="0.9" opacity="0.45" />
          <rect x="92" y="102" width="216" height="11" stroke="currentColor" strokeWidth="1.5" />
          <line x1="118" y1="113" x2="112" y2="196" stroke="currentColor" strokeWidth="1.5" />
          <line x1="282" y1="113" x2="288" y2="196" stroke="currentColor" strokeWidth="1.5" />
          <line x1="115" y1="142" x2="285" y2="142" stroke="var(--accent)" strokeWidth="1.1" />
          {/* Left chair */}
          <path d="M58 196 L64 134 L94 134 L90 196" stroke="var(--accent)" strokeWidth="1.1" />
          <line x1="64" y1="134" x2="56" y2="86" stroke="var(--accent)" strokeWidth="1.2" />
          {/* Right chair */}
          <path d="M342 196 L336 134 L306 134 L310 196" stroke="var(--accent)" strokeWidth="1.1" />
          <line x1="336" y1="134" x2="344" y2="86" stroke="var(--accent)" strokeWidth="1.2" />
          {/* Overhead pendant lines */}
          <line x1="200" y1="16" x2="200" y2="56" stroke="currentColor" strokeWidth="0.9" opacity="0.65" />
          <path d="M174 72 C174 56 226 56 226 72 Z" stroke="currentColor" strokeWidth="1.1" opacity="0.85" />
          {/* Proportion guides */}
          <line x1="92" y1="210" x2="308" y2="210" stroke="currentColor" strokeWidth="0.6" opacity="0.4" />
          <line x1="92" y1="206" x2="92" y2="214" stroke="currentColor" strokeWidth="0.7" opacity="0.5" />
          <line x1="308" y1="206" x2="308" y2="214" stroke="currentColor" strokeWidth="0.7" opacity="0.5" />
        </svg>
      )}

      {variant === 'styling' && (
        <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Recessed shelving elevation & vessel composition */}
          <rect x="64" y="24" width="272" height="192" stroke="currentColor" strokeWidth="1.4" opacity="0.8" />
          <line x1="64" y1="88" x2="336" y2="88" stroke="currentColor" strokeWidth="1.2" opacity="0.75" />
          <line x1="64" y1="152" x2="336" y2="152" stroke="currentColor" strokeWidth="1.2" opacity="0.75" />
          {/* Top shelf: quiet stoneware vessel */}
          <path d="M116 88 C108 76 112 58 124 54 L124 46 L142 46 L142 54 C154 58 158 76 150 88" stroke="var(--accent)" strokeWidth="1.2" />
          {/* Top shelf: vertical books */}
          <rect x="266" y="44" width="10" height="44" stroke="currentColor" strokeWidth="1" opacity="0.65" />
          <rect x="279" y="50" width="12" height="38" stroke="currentColor" strokeWidth="1" opacity="0.65" />
          <rect x="294" y="40" width="11" height="48" stroke="currentColor" strokeWidth="1" opacity="0.65" />
          {/* Middle shelf: stacked monographs + bowl */}
          <rect x="96" y="138" width="68" height="14" stroke="currentColor" strokeWidth="1" opacity="0.7" />
          <rect x="104" y="126" width="52" height="12" stroke="currentColor" strokeWidth="1" opacity="0.7" />
          <path d="M236 152 C230 132 282 132 276 152" stroke="var(--accent)" strokeWidth="1.2" />
          {/* Bottom shelf: tall cylinder + low frame */}
          <rect x="118" y="168" width="30" height="48" stroke="currentColor" strokeWidth="1.1" opacity="0.7" />
          <rect x="210" y="172" width="84" height="44" stroke="var(--accent)" strokeWidth="1" opacity="0.85" />
          <rect x="220" y="182" width="64" height="24" stroke="currentColor" strokeWidth="0.7" opacity="0.45" />
        </svg>
      )}

      <div className="arch-plate-caption">
        <span>{title}</span>
        <span>{meta}</span>
      </div>
    </div>
  );
}
