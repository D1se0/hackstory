import { useTranslation } from 'react-i18next';
import { stateOf } from '../../engine/timeline';
import { curveAt, curveTurns, replayValue } from './control';
import { floating } from './motion';
import type { SceneProps } from './types';

const CHART = { width: 240, height: 56, samples: 60 };

function Trace({ values, max }: { values: readonly number[]; max: number }) {
  const points = values
    .map((value, i) => {
      const x = (i / CHART.samples) * CHART.width;
      const y = CHART.height - 2 - (value / max) * (CHART.height - 4);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');
  return (
    <svg viewBox={`0 0 ${CHART.width} ${CHART.height}`} aria-hidden="true">
      {[0.25, 0.5, 0.75].map((k) => (
        <line
          key={k}
          className="cine-trace-grid"
          x1="0"
          x2={CHART.width}
          y1={CHART.height * k}
          y2={CHART.height * k}
        />
      ))}
      <polyline className="cine-trace" points={points} />
    </svg>
  );
}

export function ControlScene({ step, scene, local, text, reduced }: SceneProps<'control'>) {
  const { i18n } = useTranslation();
  const { curve, max, metric, replayFrom } = scene;
  const nominal = curve[0]![1];
  const real = curveAt(curve, local);
  const alarm = Math.abs(real - nominal) > nominal * 0.1;
  const format = (value: number) => Math.round(value).toLocaleString(i18n.language);
  const unit = text(`control.${metric}.unit`);
  // Muestras desde el inicio del paso hasta ahora: la gráfica se dibuja sola.
  const times = Array.from({ length: CHART.samples + 1 }, (_, i) => (i / CHART.samples) * local);
  const looping = replayFrom !== undefined && local >= replayFrom;
  const shown = (time: number) => replayValue(curve, time, replayFrom);
  // El giro es la integral de la velocidad; con la presión, las máquinas giran igual.
  const turns = reduced ? 0 : metric === 'speed' ? curveTurns(curve, local) / nominal : local;

  return (
    <div className="cine-room">
      <section data-alarm={alarm} style={floating(local, reduced, 1)}>
        <h2>{text('control.real')}</h2>
        <p className="cine-room-value">
          {format(real)}
          <small>{unit}</small>
        </p>
        <p className="cine-room-status">{text(`control.${metric}.label`)}</p>
        <Trace values={times.map((time) => curveAt(curve, time))} max={max} />
        <svg viewBox={`0 0 ${scene.rotors * 24} 52`} aria-hidden="true">
          {Array.from({ length: scene.rotors }, (_, i) => {
            const id = `rotor${i + 1}`;
            const { state } = stateOf(step.actions, local, id);
            const broken = state === 'compromised';
            const shake =
              !reduced && alarm && !broken
                ? Math.sin(local * 38 + i * 2) * 1.2 * Math.min(1, Math.abs(real - nominal) / 100)
                : 0;
            const phase = ((turns * 2.4 + i * 0.3) % 1) * 11;
            return (
              <g
                key={id}
                className="cine-rotor"
                data-state={state}
                data-rotor={id}
                transform={`translate(${i * 24 + 5 + shake} 4) ${broken ? 'rotate(9 7 40)' : ''}`}
              >
                <rect width="14" height="44" rx="6" />
                {[0, 1, 2].map((band) => (
                  <path key={band} d={`M0 ${8 + band * 11 + (broken ? 0 : phase)}h14`} />
                ))}
                {broken && <path d="M3 6l8 10-6 8 7 12" />}
                {broken &&
                  !reduced &&
                  [0, 1, 2, 3, 4].map((spark) => {
                    const phase = (local * 1.4 + spark * 0.21) % 1;
                    const angle = spark * 1.4 - 2.6;
                    return (
                      <circle
                        key={spark}
                        className="cine-ember"
                        cx={7 + Math.cos(angle) * phase * 14}
                        cy={18 + Math.sin(angle) * phase * 14 + phase * phase * 18}
                        r={1}
                        opacity={1 - phase}
                      />
                    );
                  })}
              </g>
            );
          })}
        </svg>
      </section>

      {replayFrom !== undefined && (
        <section data-alarm={false} style={floating(local, reduced, -1)}>
          <h2>{text('control.screen')}</h2>
          <p className="cine-room-value">
            {format(shown(local))}
            <small>{unit}</small>
          </p>
          <p className="cine-room-status" data-testid="replay">
            {text(looping ? 'control.looping' : 'control.live')}
          </p>
          <Trace values={times.map(shown)} max={max} />
        </section>
      )}
    </div>
  );
}
