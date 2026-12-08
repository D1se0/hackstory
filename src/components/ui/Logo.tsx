export function Logo() {
  return (
    <svg viewBox="0 0 32 32" className="size-8 shrink-0" aria-hidden="true">
      <path
        d="M16 3 27.3 9.5v13L16 29 4.7 22.5v-13Z"
        fill="none"
        stroke="var(--color-cyan)"
        strokeWidth="1.8"
      />
      <path d="M16 8.5 22.5 12v8L16 23.5 9.5 20v-8Z" fill="rgb(34 228 255 / 0.12)" />
      <circle cx="16" cy="16" r="3.2" fill="var(--color-magenta)" className="status-dot" />
    </svg>
  );
}
