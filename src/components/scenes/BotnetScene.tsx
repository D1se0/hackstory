import { useTranslation } from 'react-i18next';
import { progressOf, stateOf, actionsOf } from '../../engine/timeline';
import { NODE_ICONS } from './icons';
import { pop } from './motion';
import type { SceneProps } from './types';
import { useNarrow } from './useNarrow';

const GOLDEN = 2.399963;
/** Un primo respecto a cualquier cantidad razonable de dispositivos: reparte el orden de contagio. */
const SHUFFLE = 61;

/** Posición fija de cada dispositivo: una espiral alrededor del objetivo. */
function place(index: number, total: number, narrow: boolean) {
  const radius = 8 + 21 * Math.sqrt((index + 0.5) / total);
  const angle = index * GOLDEN;
  const wide = Math.cos(angle) * radius * 1.62;
  const tall = Math.sin(angle) * radius;
  return narrow ? { x: 32 + tall, y: 50 + wide * 0.9 } : { x: 50 + wide, y: 32 + tall };
}

export function BotnetScene({ step, scene, local, text, reduced }: SceneProps<'botnet'>) {
  const { t } = useTranslation();
  const narrow = useNarrow();
  const center = narrow ? { x: 32, y: 50 } : { x: 50, y: 32 };
  const infect = actionsOf(step.actions, 'progress').find((a) => a.key === 'infect');
  const lit = Math.round((infect ? progressOf(local, infect.at, infect.duration) : 1) * scene.bots);
  const target = stateOf(step.actions, local, 'target');
  const attacking = target.state === 'compromised';
  const recovered = target.state === 'protected';
  const status = attacking ? 'saturated' : recovered ? 'recovered' : 'normal';
  const pulse = reduced || !attacking ? 0 : Math.sin(local * 9) * 0.5 + 0.5;

  return (
    <svg
      className={narrow ? 'cine-botnet is-narrow' : 'cine-botnet'}
      viewBox={narrow ? '0 0 64 100' : '0 0 100 64'}
      role="img"
      aria-label={t('scene.botnet')}
    >
      {Array.from({ length: scene.bots }, (_, i) => {
        const rank = (i * SHUFFLE) % scene.bots;
        const on = rank < lit;
        const { x, y } = place(i, scene.bots, narrow);
        const beam = attacking && on && i % 2 === 0;
        const delay = (rank / scene.bots) * 0.9;
        return (
          <g key={i}>
            {beam && target.age > delay && (
              <line
                className="cine-beam"
                x1={x}
                y1={y}
                x2={center.x}
                y2={center.y}
                strokeDashoffset={reduced ? 0 : -local * 9 - i}
              />
            )}
            <circle
              className="cine-bot"
              data-on={on}
              cx={x}
              cy={y}
              r={0.95 * pop(local, 0.05 + (i % 20) * 0.02, reduced)}
            />
          </g>
        );
      })}

      <g
        transform={`translate(${center.x} ${center.y})`}
        data-state={attacking ? 'compromised' : recovered ? 'protected' : 'healthy'}
      >
        <g className="cine-node">
          <circle className="cine-node-halo" r={9 + pulse * 3} opacity={attacking ? 0.16 : 0.07} />
          {attacking && !reduced && (
            <circle
              className="cine-wave"
              r={6 + ((local * 6) % 8)}
              opacity={1 - ((local * 6) % 8) / 8}
            />
          )}
          <circle className="cine-node-body" r={5.4} />
          <path
            className="cine-node-icon"
            d={NODE_ICONS.server}
            transform="translate(-3.6 -3.6) scale(0.3)"
          />
          <text className="cine-node-name" y={10.4}>
            {text('botnet.target')}
          </text>
          <text className="cine-node-state" y={-8.2} data-testid="botnet-status">
            {text(`botnet.${status}`)}
          </text>
        </g>
      </g>
    </svg>
  );
}
