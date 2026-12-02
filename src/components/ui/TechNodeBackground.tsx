export function TechNodeBackground() {
  return (
    <div
      className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 overflow-hidden opacity-45 lg:block"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 560 420"
        fill="none"
        className="h-full w-full object-cover"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="nodeGlow" cx="65%" cy="45%" r="55%">
            <stop offset="0%" stopColor="var(--accent-primary)" stopOpacity="0.16" />
            <stop offset="100%" stopColor="var(--accent-primary)" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="560" height="420" fill="url(#nodeGlow)" />

        {/* Subtle geometric graph edges */}
        <g stroke="var(--border-strong)" strokeWidth="1" strokeDasharray="3 4">
          <line x1="180" y1="90" x2="310" y2="140" />
          <line x1="310" y1="140" x2="430" y2="95" />
          <line x1="310" y1="140" x2="365" y2="245" />
          <line x1="180" y1="90" x2="215" y2="220" />
          <line x1="215" y1="220" x2="365" y2="245" />
          <line x1="365" y1="245" x2="475" y2="290" />
          <line x1="215" y1="220" x2="285" y2="335" />
          <line x1="365" y1="245" x2="285" y2="335" />
          <line x1="430" y1="95" x2="490" y2="190" />
          <line x1="490" y1="190" x2="475" y2="290" />
        </g>

        {/* Coordinate rings */}
        <circle
          cx="340"
          cy="200"
          r="135"
          stroke="var(--border-subtle)"
          strokeWidth="1"
        />
        <circle
          cx="340"
          cy="200"
          r="80"
          stroke="var(--border-subtle)"
          strokeWidth="1"
          strokeDasharray="2 5"
        />

        {/* Nodes */}
        {[
          { cx: 180, cy: 90, r: 4, accent: false },
          { cx: 310, cy: 140, r: 6, accent: true },
          { cx: 430, cy: 95, r: 4, accent: false },
          { cx: 215, cy: 220, r: 4.5, accent: false },
          { cx: 365, cy: 245, r: 6.5, accent: true },
          { cx: 490, cy: 190, r: 4, accent: false },
          { cx: 475, cy: 290, r: 4.5, accent: false },
          { cx: 285, cy: 335, r: 4, accent: false },
        ].map((node, idx) => (
          <g key={idx}>
            {node.accent && (
              <circle
                cx={node.cx}
                cy={node.cy}
                r={node.r + 7}
                fill="var(--accent-primary-soft)"
                stroke="var(--accent-primary-border)"
                strokeWidth="1"
              />
            )}
            <circle
              cx={node.cx}
              cy={node.cy}
              r={node.r}
              fill={node.accent ? 'var(--accent-primary)' : 'var(--bg-elevated)'}
              stroke={node.accent ? 'var(--accent-primary)' : 'var(--border-strong)'}
              strokeWidth="1.5"
            />
          </g>
        ))}

        {/* Coordinate annotations */}
        <text
          x="324"
          y="132"
          fill="var(--text-muted)"
          fontSize="10"
          fontFamily="JetBrains Mono, monospace"
        >
          f(x) → ŷ
        </text>
        <text
          x="378"
          y="250"
          fill="var(--text-muted)"
          fontSize="10"
          fontFamily="JetBrains Mono, monospace"
        >
          sim(u, v)
        </text>
      </svg>
    </div>
  );
}
