import { describe, expect, it, vi } from 'vitest';
import { ATTACKS } from '../../src/content/attacks/catalog';
import * as template from '../../src/content/attacks/_template';
import { cinematic as templateCinematic } from '../../src/content/attacks/_template/cinematic';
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
import * as demo from '../../src/content/attacks/demo';
import * as wannacry from '../../src/content/attacks/wannacry';
import type { Cinematic } from '../../src/engine/types';
import i18n, { setLanguage } from '../../src/i18n';
import { detectLanguage, STORAGE_KEY } from '../../src/i18n/language';
import { en } from '../../src/i18n/locales/en';
import { es } from '../../src/i18n/locales/es';

function flatten(node: object, prefix = ''): Map<string, unknown> {
  const out = new Map<string, unknown>();
  for (const [key, value] of Object.entries(node)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (value && typeof value === 'object') {
      for (const [k, v] of flatten(value, path)) out.set(k, v);
    } else {
      out.set(path, value);
    }
  }
  return out;
}

const placeholders = (text: unknown) =>
  String(text)
    .match(/{{[^}]+}}/g)
    ?.sort() ?? [];

/** Claves cuyo texto es legítimamente idéntico en ambos idiomas. */
const SAME_IN_BOTH = new Set([
  'attacks.conticostarica.place',
  'common.brand',
  'nav.map',
  'design.states.vulnerable',
  'scene.state.vulnerable',
  'player.infoShort',
  'categories.ransomware',
  'categories.botnet',
  // Nombres propios de los ataques.
  ...ATTACKS.filter((a) => a.id !== 'morris').map((a) => `attacks.${a.id}.name`),
  'attacks.log4shell.place',
  'attacks.pegasus.place',
  'attacks.spectre.place',
]);

/** Claves de texto que el motor pedirá al reproducir una cinemática. */
function cinematicKeys({ steps, ending }: Cinematic): string[] {
  const keys = ['title', 'subtitle', 'intro'];
  for (const { id, scene, actions, info, note } of steps) {
    if (note) keys.push(`steps.${id}.note`);
    if (scene.type === 'memory') {
      const parts = ['incoming', 'reserved', 'adjacent', 'control', 'hijacked', 'patched'];
      keys.push(...parts.map((k) => `memory.${k}`));
    }
    keys.push(...['title', 'narration', 'heading', 'body'].map((k) => `steps.${id}.${k}`));
    if (info?.technical) keys.push(`steps.${id}.technical`);
    if (info?.defense) keys.push(`steps.${id}.defense`);
    for (const action of actions) {
      if (action.type === 'line') keys.push(`lines.${action.key}`);
      if (action.type === 'progress' && scene.type !== 'grid') keys.push(`progress.${action.key}`);
      if (action.type === 'counter') keys.push(`counters.${action.key}`);
    }
    if (scene.type === 'map') keys.push(...scene.places.map((p) => `places.${p.id}`));
    if (scene.type === 'network') keys.push(...scene.nodes.map((n) => `nodes.${n.id}`));
    if (scene.type === 'terminal') keys.push('terminal.title');
    if (scene.type === 'machine') {
      keys.push(...scene.files.map((f) => `files.${f.id}`));
      keys.push(...scene.processes.map((p) => `processes.${p}`));
    }
    if (scene.type === 'ransom') {
      keys.push('ransom.title', 'ransom.body', 'ransom.pay');
      if (scene.countdown !== undefined) keys.push('ransom.timer');
    }
    if (scene.type === 'disk') {
      keys.push(
        ...['boot', 'index', 'files', 'ok', 'noboot', 'lost', 'checking'].map((k) => `disk.${k}`),
      );
    }
    if (scene.type === 'botnet')
      keys.push(...['target', 'normal', 'saturated', 'recovered'].map((k) => `botnet.${k}`));
    if (scene.type === 'timeline') keys.push(...scene.milestones.map((m) => `milestones.${m.id}`));
    if (scene.type === 'defense') keys.push(...scene.measures.map((m) => `measures.${m}`));
    if (scene.type === 'layers') {
      for (const id of scene.layers) keys.push(`layers.${id}.name`, `layers.${id}.desc`);
    }
    if (scene.type === 'grid') {
      keys.push(`grid.${scene.id}.title`, ...scene.legend.map((l) => `grid.${scene.id}.${l}`));
    }
    if (scene.type === 'dossier') {
      for (const page of scene.pages) {
        keys.push(`docs.${page.id}.title`, `docs.${page.id}.stamp`);
        for (let n = 1; n <= page.lines; n++) keys.push(`docs.${page.id}.l${n}`);
      }
    }
    if (scene.type === 'chart') {
      keys.push(...['title', 'from', 'to'].map((k) => `charts.${scene.id}.${k}`));
      for (const mark of scene.marks ?? []) keys.push(`charts.${scene.id}.${mark.id}`);
    }
    if (scene.type === 'flow') {
      for (const id of scene.stages) keys.push(`flow.${id}.name`, `flow.${id}.desc`);
    }
    if (scene.type === 'inbox') {
      keys.push('inbox.title');
      for (const id of scene.messages) {
        keys.push(...['from', 'subject', 'preview'].map((k) => `inbox.${id}.${k}`));
      }
    }
    if (scene.type === 'card') {
      keys.push(...['kicker', 'main', 'caption'].map((k) => `cards.${scene.id}.${k}`));
    }
    if (scene.type === 'control') {
      keys.push('control.real', `control.${scene.metric}.label`, `control.${scene.metric}.unit`);
      if (scene.replayFrom !== undefined) {
        keys.push('control.screen', 'control.live', 'control.looping');
      }
    }
  }
  for (const stat of ending.stats) {
    keys.push(`ending.stats.${stat.id}.value`, `ending.stats.${stat.id}.label`);
  }
  keys.push(...ending.lessons.map((l) => `ending.lessons.${l}`));
  keys.push(...ending.protections.map((p) => `ending.protections.${p}`));
  keys.push(...ending.sources.map((s) => `sources.${s.id}`));
  return keys;
}

const contentModules = [
  ['iloveyou', iloveyou, iloveyou.cinematic],
  ['xz', xz, xz.cinematic],
  ['kaseya', kaseya, kaseya.cinematic],
  ['spectre', spectre, spectre.cinematic],
  ['capitalone', capitalone, capitalone.cinematic],
  ['triton', triton, triton.cinematic],
  ['pegasus', pegasus, pegasus.cinematic],
  ['bangladeshbank', bangladeshbank, bangladeshbank.cinematic],
  ['ukrainegrid', ukrainegrid, ukrainegrid.cinematic],
  ['mtgox', mtgox, mtgox.cinematic],
  ['sony', sony, sony.cinematic],
  ['target', target, target.cinematic],
  ['shamoon', shamoon, shamoon.cinematic],
  ['aurora', aurora, aurora.cinematic],
  ['estonia', estonia, estonia.cinematic],
  ['slammer', slammer, slammer.cinematic],
  ['log4shell', log4shell, log4shell.cinematic],
  ['colonial', colonial, colonial.cinematic],
  ['morris', morris, morris.cinematic],
  ['heartbleed', heartbleed, heartbleed.cinematic],
  ['solarwinds', solarwinds, solarwinds.cinematic],
  ['bluekeep', bluekeep, bluekeep.cinematic],
  ['mirai', mirai, mirai.cinematic],
  ['notpetya', notpetya, notpetya.cinematic],
  ['stuxnet', stuxnet, stuxnet.cinematic],
  ['wannacry', wannacry, wannacry.cinematic],
  ['_template', template, templateCinematic],
] as const;

describe('paridad ES/EN', () => {
  const spanish = flatten(es);
  const english = flatten(en);

  it('tienen exactamente las mismas claves', () => {
    expect([...english.keys()].sort()).toEqual([...spanish.keys()].sort());
  });

  it('no hay textos vacíos', () => {
    for (const [key, value] of [...spanish, ...english]) {
      expect(String(value).trim(), key).not.toBe('');
    }
  });

  it('no quedan textos sin traducir', () => {
    const untranslated = [...spanish.keys()].filter(
      (key) => !SAME_IN_BOTH.has(key) && spanish.get(key) === english.get(key),
    );
    expect(untranslated).toEqual([]);
  });

  it('usan los mismos marcadores de interpolación', () => {
    for (const [key, value] of spanish) {
      expect(placeholders(english.get(key)), key).toEqual(placeholders(value));
    }
  });
});

describe.each([
  ['la demostración', demo.cinematic, demo.resources],
  ['la plantilla', templateCinematic, template.resources],
])('textos de la cinemática de %s', (_name, cinematic, resources) => {
  const spanish = flatten(resources.es);
  const english = flatten(resources.en);

  it('tienen paridad ES/EN, sin vacíos y con los mismos marcadores', () => {
    expect([...english.keys()].sort()).toEqual([...spanish.keys()].sort());
    for (const [key, value] of spanish) {
      expect(String(value).trim(), key).not.toBe('');
      expect(String(english.get(key)).trim(), key).not.toBe('');
      expect(placeholders(english.get(key)), key).toEqual(placeholders(value));
    }
  });

  it('cubren todas las claves que piden los datos de la cinemática', () => {
    const missing = cinematicKeys(cinematic).filter((key) => !spanish.has(key));
    expect(missing).toEqual([]);
  });
});

describe.each(contentModules)('contenido de %s', (_name, { detail, resources }, cinematic) => {
  const spanish = flatten(resources.es);
  const english = flatten(resources.en);

  it('tiene paridad ES/EN, sin vacíos y con los mismos marcadores', () => {
    expect([...english.keys()].sort()).toEqual([...spanish.keys()].sort());
    for (const [key, value] of spanish) {
      expect(String(value).trim(), key).not.toBe('');
      expect(String(english.get(key)).trim(), key).not.toBe('');
      expect(placeholders(english.get(key)), key).toEqual(placeholders(value));
    }
  });

  it('define todos los textos que piden sus datos', () => {
    const needed = [
      ...detail.history.map((id) => `history.${id}`),
      ...detail.affected.map((a) => `affected.${a.id}`),
      ...detail.stats.flatMap((s) => [`stats.${s.id}.value`, `stats.${s.id}.label`]),
      ...detail.sources.map((s) => `sources.${s.id}`),
      ...(cinematic ? cinematicKeys(cinematic) : []),
    ];
    // El mapa y la cinemática comparten claves (las fuentes).
    expect([...spanish.keys()].sort()).toEqual([...new Set(needed)].sort());
    for (const source of detail.sources) expect(source.url).toMatch(/^https:/);
  });
});

const extendedModules = [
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
] as const;

describe.each(extendedModules)('contenido de %s', (_name, module) => {
  const spanish = flatten(module.resources.es);
  const english = flatten(module.resources.en);

  it('tiene paridad ES/EN y todas las claves que piden sus escenas', () => {
    expect([...english.keys()].sort()).toEqual([...spanish.keys()].sort());
    for (const [key, value] of spanish) {
      expect(String(value).trim(), key).not.toBe('');
      expect(placeholders(english.get(key)), key).toEqual(placeholders(value));
    }
    const needed = cinematicKeys(module.cinematic);
    expect([...spanish.keys()].sort()).toEqual([...new Set(needed)].sort());
  });
});

describe('catálogo', () => {
  it('tiene ids únicos y textos para cada caso', () => {
    expect(new Set(ATTACKS.map((a) => a.id)).size).toBe(ATTACKS.length);
    expect(Object.keys(es.attacks).sort()).toEqual(ATTACKS.map((a) => a.id).sort());
  });
});

describe('detección de idioma', () => {
  it('prioriza la preferencia guardada', () => {
    expect(detectLanguage('en', ['es-ES'])).toBe('en');
  });

  it('usa el primer idioma del navegador que esté soportado', () => {
    expect(detectLanguage(null, ['fr-FR', 'en-GB', 'es'])).toBe('en');
    expect(detectLanguage(null, ['es-AR'])).toBe('es');
  });

  it('cae en español si no hay coincidencias o el valor guardado es inválido', () => {
    expect(detectLanguage(null, ['de-DE'])).toBe('es');
    expect(detectLanguage('xx', [])).toBe('es');
  });
});

describe('cambio de idioma', () => {
  it('persiste la elección y actualiza el documento', () => {
    document.head.innerHTML =
      '<meta name="description" content=""><meta property="og:locale" content="">';
    setLanguage('en');

    expect(i18n.language).toBe('en');
    expect(window.localStorage.getItem(STORAGE_KEY)).toBe('en');
    expect(document.documentElement.lang).toBe('en');
    expect(document.title).toBe(en.meta.title);
    expect(document.querySelector('meta[name="description"]')).toHaveAttribute(
      'content',
      en.meta.description,
    );
    expect(document.querySelector('meta[property="og:locale"]')).toHaveAttribute(
      'content',
      'en_US',
    );
  });

  it('sigue funcionando si localStorage está bloqueado', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('blocked');
    });
    expect(() => setLanguage('en')).not.toThrow();
    expect(i18n.language).toBe('en');
  });
});
