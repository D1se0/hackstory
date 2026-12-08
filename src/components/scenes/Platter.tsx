/** El disco girando: el centro es el arranque; el anillo, el índice. */
export function Platter({ local, boot, index }: { local: number; boot: boolean; index: boolean }) {
  const arm = -24 + Math.sin(local * 2.1) * 7 + Math.sin(local * 5.3) * 2;
  return (
    <svg viewBox="0 0 100 100" className="cine-platter" aria-hidden="true">
      <circle className="cine-platter-body" cx="50" cy="50" r="48" />
      <g transform={`rotate(${local * 160} 50 50)`}>
        {[42, 36, 30, 18].map((r, i) => (
          <circle
            key={r}
            className="cine-track-ring"
            cx="50"
            cy="50"
            r={r}
            strokeDasharray={`${r * (2 + i)} ${r}`}
          />
        ))}
        <circle
          className="cine-sector"
          data-broken={index}
          cx="50"
          cy="50"
          r="24"
          strokeDasharray="14 5"
        />
      </g>
      <circle className="cine-sector" data-broken={boot} cx="50" cy="50" r="9" />
      <g transform={`rotate(${arm} 94 94)`}>
        <path className="cine-arm" d="M94 94 62 54" />
        <circle className="cine-arm-head" cx="62" cy="54" r="2.5" />
        <circle className="cine-arm-head" cx="94" cy="94" r="5" />
      </g>
    </svg>
  );
}
