/** Un globo reducido a tres trazos y un punto de impacto. */
export function Logo() {
  return (
    <svg viewBox="0 0 32 32" className="size-8 shrink-0" aria-hidden="true" fill="none">
      <g stroke="var(--color-text)" strokeWidth="1.2">
        <circle cx="16" cy="16" r="13" />
        <ellipse cx="16" cy="16" rx="6" ry="13" />
        <path d="M3.6 12h24.8M3.6 20h24.8" opacity="0.5" />
      </g>
      <circle cx="21.5" cy="11" r="3.2" fill="#ff6b45" className="status-dot" />
    </svg>
  );
}
