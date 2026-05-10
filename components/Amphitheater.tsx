// Decorative SVG — a stylized half-amphitheater + Parthenon colonnade
// rendered as a single inline graphic so we never ship an image asset
// the client has to wait for. Sits behind the hero at low opacity.

export default function Amphitheater() {
  return (
    <svg
      viewBox="0 0 1200 700"
      preserveAspectRatio="xMidYMax slice"
      className="h-full w-full"
      aria-hidden
    >
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fbf8f1" stopOpacity="1" />
          <stop offset="100%" stopColor="#ece0c9" stopOpacity="0.4" />
        </linearGradient>
        <linearGradient id="stone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#dcc9a4" />
          <stop offset="100%" stopColor="#a89066" />
        </linearGradient>
      </defs>

      <rect width="1200" height="700" fill="url(#sky)" opacity="0.6" />

      {/* Sun */}
      <circle cx="980" cy="180" r="80" fill="#f5ede0" opacity="0.7" />
      <circle cx="980" cy="180" r="50" fill="#fbeee5" opacity="0.6" />

      {/* Concentric amphitheater rows — half ellipses */}
      <g fill="none" stroke="#7a6a4f" strokeWidth="1.2" opacity="0.35">
        {Array.from({ length: 16 }).map((_, i) => (
          <path
            key={i}
            d={`M ${100 - i * 20},620 A ${500 + i * 30},${180 + i * 18} 0 0 1 ${1100 + i * 20},620`}
          />
        ))}
      </g>

      {/* Parthenon colonnade silhouette, far hill */}
      <g transform="translate(740, 360)" opacity="0.55">
        <rect x="0" y="120" width="280" height="6" fill="#7a6a4f" />
        <rect x="0" y="20" width="280" height="6" fill="#7a6a4f" />
        <polygon points="-10,20 290,20 140,-20" fill="#7a6a4f" />
        {Array.from({ length: 8 }).map((_, i) => (
          <rect
            key={i}
            x={10 + i * 35}
            y="26"
            width="14"
            height="94"
            fill="url(#stone)"
          />
        ))}
      </g>

      {/* Single foreground column, suggesting depth */}
      <g transform="translate(60, 220)" opacity="0.7">
        <rect x="0" y="0" width="34" height="380" fill="url(#stone)" />
        <rect x="-6" y="0" width="46" height="14" fill="#7a6a4f" />
        <rect x="-6" y="378" width="46" height="14" fill="#7a6a4f" />
      </g>

      {/* Orchestra circle marker */}
      <ellipse cx="600" cy="630" rx="220" ry="38" fill="#dcc9a4" opacity="0.5" />
    </svg>
  );
}
