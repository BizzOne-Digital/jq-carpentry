type Props = { variant?: "dark" | "light"; className?: string };

/** Original SVG wordmark: roofline + hammer, navy type with gold detailing. */
export function Logo({ variant = "dark", className }: Props) {
  const ink = variant === "dark" ? "#101E2C" : "#FFFFFF";
  return (
    <svg viewBox="0 0 260 64" className={className} role="img" aria-label="JQ Carpentry LLC">
      {/* roofline */}
      <path d="M6 30 L40 8 L74 30" fill="none" stroke={ink} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M58 19.5 V11 h7 v13" fill="none" stroke={ink} strokeWidth="4" strokeLinejoin="round" />
      {/* window */}
      <g fill="#B58A3C">
        <rect x="36" y="20" width="3.5" height="3.5" />
        <rect x="40.5" y="20" width="3.5" height="3.5" />
        <rect x="36" y="24.5" width="3.5" height="3.5" />
        <rect x="40.5" y="24.5" width="3.5" height="3.5" />
      </g>
      {/* hammer */}
      <g transform="rotate(-28 92 14)">
        <rect x="80" y="9" width="22" height="7" rx="1.5" fill={ink} />
        <path d="M80 9 q-6 3.5 0 7" fill={ink} />
        <rect x="89" y="16" width="4" height="22" rx="1.5" fill="#B58A3C" />
      </g>
      <text x="10" y="56" fontFamily="var(--font-manrope), Manrope, sans-serif" fontWeight="800" fontSize="27" fill={ink} letterSpacing="-0.5">JQ</text>
      <text x="56" y="55" fontFamily="var(--font-manrope), Manrope, sans-serif" fontWeight="800" fontSize="20" fill={ink} letterSpacing="-0.3">CARPENTRY</text>
      <text x="180" y="55" fontFamily="var(--font-manrope), Manrope, sans-serif" fontWeight="800" fontSize="20" fill="#B58A3C">LLC</text>
      <path d="M56 60 Q150 54 222 60" fill="none" stroke="#B58A3C" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
