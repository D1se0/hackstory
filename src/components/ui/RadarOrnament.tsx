/** Adorno decorativo de la portada. El mapa real llega en la Fase 1. */
const blips = [
  { x: 128, y: 132, color: 'var(--color-cyan)', delay: '0s' },
  { x: 262, y: 168, color: 'var(--color-magenta)', delay: '0.9s' },
  { x: 220, y: 286, color: 'var(--color-amber)', delay: '1.7s' },
  { x: 108, y: 238, color: 'var(--color-red)', delay: '2.4s' },
];

export function RadarOrnament() {
  return (
    <svg viewBox="0 0 400 400" className="h-auto w-full" aria-hidden="true">
      <defs>
        <linearGradient id="sweep" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#22e4ff" stopOpacity="0" />
          <stop offset="1" stopColor="#22e4ff" stopOpacity="0.35" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="var(--color-cyan)">
        {[60, 110, 160].map((r) => (
          <circle key={r} cx="200" cy="200" r={r} strokeOpacity="0.32" />
        ))}
        <circle cx="200" cy="200" r="186" strokeOpacity="0.5" strokeDasharray="2 9" />
        <path d="M200 14v372M14 200h372" strokeOpacity="0.14" />
        {/* Meridianos y paralelos que sugieren un globo */}
        <ellipse cx="200" cy="200" rx="70" ry="160" strokeOpacity="0.28" />
        <ellipse cx="200" cy="200" rx="160" ry="62" strokeOpacity="0.28" />
      </g>
      <path className="radar-sweep" d="M200 200V40a160 160 0 0 1 138.6 80Z" fill="url(#sweep)" />
      <g fill="none" stroke="var(--color-magenta)" strokeOpacity="0.55" strokeDasharray="5 6">
        <path d="M128 132Q205 80 262 168" />
        <path d="M262 168Q285 245 220 286" />
        <path d="M220 286Q145 300 108 238" />
      </g>
      {blips.map((blip) => (
        <g key={blip.delay} fill={blip.color}>
          <circle
            className="radar-blip"
            style={{ animationDelay: blip.delay }}
            cx={blip.x}
            cy={blip.y}
            r="5"
            fillOpacity="0.5"
          />
          <circle cx={blip.x} cy={blip.y} r="4" />
        </g>
      ))}
    </svg>
  );
}
