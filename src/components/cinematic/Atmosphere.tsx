import { clamp01 } from '../../engine/timeline';

const DUST = Array.from({ length: 22 }, (_, i) => ({
  x: (i * 61.8) % 100,
  y: (i * 37.3) % 100,
  speed: 0.5 + (i % 5) * 0.35,
  size: 1 + (i % 3),
}));

interface AtmosphereProps {
  /** Tiempo global: la ambientación no se corta entre pasos. */
  time: number;
  local: number;
  chapter: number;
  impact: number;
  reduced: boolean;
  /** En equipos lentos: sin polvo y con las luces quietas. */
  lite: boolean;
}

/** Luz, polvo, número de capítulo y destellos alrededor de las escenas. */
export function Atmosphere(props: AtmosphereProps) {
  const { time, local, chapter, impact, reduced, lite } = props;
  const t = reduced || lite ? 0 : time;
  const sweep = clamp01(local / 1.1);
  const wave = 1 - impact;
  return (
    <div className="cine-atmosphere" aria-hidden="true">
      <div
        className="cine-aurora"
        style={{
          transform: `translate(${Math.sin(t * 0.17) * 8}cqw, ${Math.cos(t * 0.13) * 6}cqh)`,
        }}
      />
      <div
        className="cine-aurora is-cold"
        style={{
          transform: `translate(${Math.cos(t * 0.11) * -10}cqw, ${Math.sin(t * 0.19) * 7}cqh)`,
        }}
      />
      <p
        className="cine-numeral"
        style={{
          transform: `translateX(${reduced ? 0 : (1 - clamp01(local / 2) ** 0.35) * 12 - local * 0.25}cqw)`,
        }}
      >
        {String(chapter).padStart(2, '0')}
      </p>
      {(lite ? [] : DUST).map((dust, i) => (
        <span
          key={i}
          className="cine-dust"
          style={{
            width: dust.size,
            height: dust.size,
            transform: `translate(${dust.x + Math.sin(t * 0.3 + i) * 1.5}cqw, ${
              (((dust.y - t * dust.speed) % 100) + 100) % 100
            }cqh)`,
          }}
        />
      ))}
      {!reduced && sweep < 1 && (
        <div
          className="cine-sweep"
          style={{
            opacity: Math.sin(Math.PI * sweep),
            transform: `translateX(${-60 + sweep * 220}cqw) skewX(-18deg)`,
          }}
        />
      )}
      {impact > 0 && (
        <div
          className="cine-shockwave"
          style={{ opacity: impact, transform: `scale(${0.2 + wave * 3})` }}
        />
      )}
    </div>
  );
}
