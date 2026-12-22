import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import * as colonial from '../../src/content/attacks/colonial';
import * as iloveyou from '../../src/content/attacks/iloveyou';
import * as xz from '../../src/content/attacks/xz';
import * as kaseya from '../../src/content/attacks/kaseya';
import * as spectre from '../../src/content/attacks/spectre';
import * as capitalone from '../../src/content/attacks/capitalone';
import * as triton from '../../src/content/attacks/triton';
import * as pegasus from '../../src/content/attacks/pegasus';
import * as bangladeshbank from '../../src/content/attacks/bangladeshbank';
import * as ukrainegrid from '../../src/content/attacks/ukrainegrid';
import * as mtgox from '../../src/content/attacks/mtgox';
import * as sony from '../../src/content/attacks/sony';
import * as target from '../../src/content/attacks/target';
import * as shamoon from '../../src/content/attacks/shamoon';
import * as aurora from '../../src/content/attacks/aurora';
import * as estonia from '../../src/content/attacks/estonia';
import * as slammer from '../../src/content/attacks/slammer';
import * as log4shell from '../../src/content/attacks/log4shell';
import * as morris from '../../src/content/attacks/morris';
import * as heartbleed from '../../src/content/attacks/heartbleed';
import * as solarwinds from '../../src/content/attacks/solarwinds';
import * as bluekeep from '../../src/content/attacks/bluekeep';
import * as mirai from '../../src/content/attacks/mirai';
import * as notpetya from '../../src/content/attacks/notpetya';
import * as stuxnet from '../../src/content/attacks/stuxnet';
import * as stuxnetExtended from '../../src/content/attacks/stuxnet/extended';
import * as wannacryExtended from '../../src/content/attacks/wannacry/extended';
import * as notpetyaExtended from '../../src/content/attacks/notpetya/extended';
import * as miraiExtended from '../../src/content/attacks/mirai/extended';
import * as bluekeepExtended from '../../src/content/attacks/bluekeep/extended';
import * as solarwindsExtended from '../../src/content/attacks/solarwinds/extended';
import * as heartbleedExtended from '../../src/content/attacks/heartbleed/extended';
import * as morrisExtended from '../../src/content/attacks/morris/extended';
import * as colonialExtended from '../../src/content/attacks/colonial/extended';
import * as log4shellExtended from '../../src/content/attacks/log4shell/extended';
import * as iloveyouExtended from '../../src/content/attacks/iloveyou/extended';
import * as slammerExtended from '../../src/content/attacks/slammer/extended';
import * as estoniaExtended from '../../src/content/attacks/estonia/extended';
import * as auroraExtended from '../../src/content/attacks/aurora/extended';
import * as shamoonExtended from '../../src/content/attacks/shamoon/extended';
import * as targetExtended from '../../src/content/attacks/target/extended';
import * as sonyExtended from '../../src/content/attacks/sony/extended';
import * as mtgoxExtended from '../../src/content/attacks/mtgox/extended';
import * as ukrainegridExtended from '../../src/content/attacks/ukrainegrid/extended';
import * as bangladeshbankExtended from '../../src/content/attacks/bangladeshbank/extended';
import * as pegasusExtended from '../../src/content/attacks/pegasus/extended';
import * as tritonExtended from '../../src/content/attacks/triton/extended';
import * as capitaloneExtended from '../../src/content/attacks/capitalone/extended';
import * as spectreExtended from '../../src/content/attacks/spectre/extended';
import * as kaseyaExtended from '../../src/content/attacks/kaseya/extended';
import * as xzExtended from '../../src/content/attacks/xz/extended';
import * as wannacry from '../../src/content/attacks/wannacry';
import manifest from '../../src/content/voices.json';
import { createPlayerStore } from '../../src/engine/playerStore';
import {
  audioTimeFor,
  clipFor,
  clipRate,
  hasVoice,
  MAX_FIT,
  SPEECH_START,
  voiceUrl,
} from '../../src/engine/voice';

describe('velocidad del audio', () => {
  it('es 1 si cabe en el paso y se acelera, con tope, si no', () => {
    expect(clipRate(7, 12, 1)).toBe(1);
    expect(clipRate(13, 12, 1)).toBeCloseTo(13 / 11.1, 2);
    expect(clipRate(40, 12, 1)).toBe(MAX_FIT);
  });

  it('sigue la velocidad del reproductor', () => {
    expect(clipRate(7, 12, 2)).toBe(2);
    expect(clipRate(7, 12, 0.5)).toBe(0.5);
  });

  it('coloca el audio donde toca tras buscar', () => {
    expect(audioTimeFor(SPEECH_START, 1)).toBe(0);
    expect(audioTimeFor(0, 1)).toBe(0);
    expect(audioTimeFor(5.3, 1.25)).toBeCloseTo(6.25, 5);
  });

  it('forma la ruta del archivo', () => {
    expect(voiceUrl('/hackstory/', 'mirai', 'es', 'things')).toBe(
      '/hackstory/voces/mirai/es/things.mp3',
    );
  });
});

const modules = [
  ['iloveyou', iloveyou],
  ['xz', xz],
  ['kaseya', kaseya],
  ['spectre', spectre],
  ['capitalone', capitalone],
  ['triton', triton],
  ['pegasus', pegasus],
  ['bangladeshbank', bangladeshbank],
  ['ukrainegrid', ukrainegrid],
  ['mtgox', mtgox],
  ['sony', sony],
  ['target', target],
  ['shamoon', shamoon],
  ['aurora', aurora],
  ['estonia', estonia],
  ['slammer', slammer],
  ['log4shell', log4shell],
  ['colonial', colonial],
  ['morris', morris],
  ['heartbleed', heartbleed],
  ['solarwinds', solarwinds],
  ['bluekeep', bluekeep],
  ['mirai', mirai],
  ['notpetya', notpetya],
  ['stuxnet', stuxnet],
  ['stuxnet-extended', stuxnetExtended],
  ['wannacry-extended', wannacryExtended],
  ['notpetya-extended', notpetyaExtended],
  ['mirai-extended', miraiExtended],
  ['bluekeep-extended', bluekeepExtended],
  ['solarwinds-extended', solarwindsExtended],
  ['heartbleed-extended', heartbleedExtended],
  ['morris-extended', morrisExtended],
  ['colonial-extended', colonialExtended],
  ['log4shell-extended', log4shellExtended],
  ['iloveyou-extended', iloveyouExtended],
  ['slammer-extended', slammerExtended],
  ['estonia-extended', estoniaExtended],
  ['aurora-extended', auroraExtended],
  ['shamoon-extended', shamoonExtended],
  ['target-extended', targetExtended],
  ['sony-extended', sonyExtended],
  ['mtgox-extended', mtgoxExtended],
  ['ukrainegrid-extended', ukrainegridExtended],
  ['bangladeshbank-extended', bangladeshbankExtended],
  ['pegasus-extended', pegasusExtended],
  ['triton-extended', tritonExtended],
  ['capitalone-extended', capitaloneExtended],
  ['spectre-extended', spectreExtended],
  ['kaseya-extended', kaseyaExtended],
  ['xz-extended', xzExtended],
  ['wannacry', wannacry],
] as const;

describe.each(modules)('voz de %s', (id, module) => {
  it.each(['es', 'en'] as const)('tiene un audio al día para cada paso en %s', (language) => {
    expect(hasVoice(id, language)).toBe(true);
    const voice = manifest.voices[language];
    for (const step of module.cinematic.steps) {
      const text = (
        module.resources[language] as never as {
          steps: Record<string, { narration: string }>;
        }
      ).steps[step.id]!.narration;
      const clip = clipFor(id, language, step.id);
      const hash = createHash('sha1').update(`${voice}|${text}`).digest('hex').slice(0, 10);
      // Si falla: el texto cambió; regenera con `node scripts/generar-voces.mjs`.
      expect(clip?.h, `${id}/${language}/${step.id}`).toBe(hash);
      expect(existsSync(`public/voces/${id}/${language}/${step.id}.mp3`)).toBe(true);
      // El audio debe caber en el paso, aun acelerado como mucho al máximo.
      expect(clip!.d / MAX_FIT, `${id}/${language}/${step.id}`).toBeLessThan(step.duration);
    }
  });
});

describe('reloj con la voz', () => {
  it('espera al final del paso mientras el audio siga sonando', () => {
    const store = createPlayerStore([10, 10]);
    let busy = true;
    store.setHold(() => busy);
    store.getState().play();
    for (let i = 0; i < 50; i++) store.getState().tick(0.25);
    expect(store.getState().holding).toBe(true);
    expect(store.timeline.locate(store.getState().time).index).toBe(0);

    busy = false;
    store.getState().tick(0.25);
    store.getState().tick(0.25);
    expect(store.getState().holding).toBe(false);
    expect(store.timeline.locate(store.getState().time).index).toBe(1);
  });

  it('buscar suelta la espera', () => {
    const store = createPlayerStore([10, 10]);
    store.setHold(() => true);
    store.getState().play();
    for (let i = 0; i < 50; i++) store.getState().tick(0.25);
    store.getState().seek(3);
    expect(store.getState().holding).toBe(false);
  });
});
