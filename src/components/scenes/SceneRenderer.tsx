import { cameraAt, IMPACT_SECONDS, impactAt } from '../../engine/timeline';
import type { Scene, Step } from '../../engine/types';
import { BotnetScene } from './BotnetScene';
import { CardScene } from './CardScene';
import { ChartScene } from './ChartScene';
import { ControlScene } from './ControlScene';
import { DefenseScene } from './DefenseScene';
import { DiskScene } from './DiskScene';
import { DossierScene } from './DossierScene';
import { FlowScene } from './FlowScene';
import { GlobalMapScene } from './GlobalMapScene';
import { InboxScene } from './InboxScene';
import { GridScene } from './GridScene';
import { LayersScene } from './LayersScene';
import { MachineScene } from './MachineScene';
import { MemoryScene } from './MemoryScene';
import { NetworkScene } from './NetworkScene';
import { RansomScreenScene } from './RansomScreenScene';
import { TerminalScene } from './TerminalScene';
import { TimelineScene } from './TimelineScene';
import type { SceneProps } from './types';
import { useNarrow } from './useNarrow';

type Common = Omit<SceneProps<Scene['type']>, 'scene'>;

function renderScene(scene: Scene, props: Common) {
  switch (scene.type) {
    case 'map':
      return <GlobalMapScene {...props} scene={scene} />;
    case 'network':
      return <NetworkScene {...props} scene={scene} />;
    case 'terminal':
      return <TerminalScene {...props} scene={scene} />;
    case 'machine':
      return <MachineScene {...props} scene={scene} />;
    case 'ransom':
      return <RansomScreenScene {...props} scene={scene} />;
    case 'timeline':
      return <TimelineScene {...props} scene={scene} />;
    case 'defense':
      return <DefenseScene {...props} scene={scene} />;
    case 'memory':
      return <MemoryScene {...props} scene={scene} />;
    case 'control':
      return <ControlScene {...props} scene={scene} />;
    case 'disk':
      return <DiskScene {...props} scene={scene} />;
    case 'botnet':
      return <BotnetScene {...props} scene={scene} />;
    case 'layers':
      return <LayersScene {...props} scene={scene} />;
    case 'grid':
      return <GridScene {...props} scene={scene} />;
    case 'dossier':
      return <DossierScene {...props} scene={scene} />;
    case 'card':
      return <CardScene {...props} scene={scene} />;
    case 'chart':
      return <ChartScene {...props} scene={scene} />;
    case 'flow':
      return <FlowScene {...props} scene={scene} />;
    case 'inbox':
      return <InboxScene {...props} scene={scene} />;
  }
}

/** Posición normalizada (0..1) de un elemento dentro de su escena, para enfocarlo. */
function focusPoint(scene: Scene, focus: string | undefined, narrow: boolean) {
  if (scene.type === 'network') {
    const node = scene.nodes.find((n) => n.id === focus);
    if (node) {
      const x = node.x / 100;
      const y = node.y / 64;
      return narrow ? { x: y, y: x } : { x, y };
    }
  }
  return { x: 0.5, y: 0.5 };
}

const ENTER_SECONDS = 0.7;

interface Props extends Common {
  step: Step;
  /** Tiempo global, para la "respiración" continua de la cámara. */
  time: number;
  lite: boolean;
}

/** Cámara, transición "zoom-through" y golpes de efecto alrededor de la escena. */
export function SceneRenderer({ time, lite, ...props }: Props) {
  const { step, local, reduced } = props;
  const { scene } = step;
  const narrow = useNarrow();
  const enter = Math.min(1, local / ENTER_SECONDS);
  const eased = 1 - (1 - enter) ** 3;
  const impact = reduced ? 0 : impactAt(step.actions, local);
  const shake = impact * impact * 10;
  const phase = (1 - impact) * IMPACT_SECONDS * 70;
  const breathe = reduced || lite ? 1 : 1 + Math.sin(time * 0.8) * 0.006;

  // El mapa mueve su propia cámara; el resto de escenas se transforman enteras.
  let camera = '';
  if (scene.type !== 'map') {
    const view = cameraAt(step.camera, local, (focus) => focusPoint(scene, focus, narrow), reduced);
    camera = `translate(${(0.5 - view.x) * view.zoom * 100}%, ${(0.5 - view.y) * view.zoom * 100}%) scale(${view.zoom}) rotate(${view.rotate}deg)`;
  }

  return (
    <div
      className="cine-layer"
      style={{
        opacity: 0.35 + eased * 0.65,
        transform: reduced
          ? undefined
          : `translate(${Math.sin(phase) * shake}px, ${Math.cos(phase * 1.3) * shake * 0.6}px) scale(${(1 + (1 - eased) * 0.1) * breathe})`,
      }}
    >
      <div className="cine-camera" style={{ transform: camera || undefined }}>
        {renderScene(scene, props)}
      </div>
      {impact > 0 && <div className="cine-glitch" style={{ opacity: impact * 0.55 }} />}
    </div>
  );
}
