import { afterEach, describe, expect, it, vi } from 'vitest';
import { assignLanes, filterAttacks } from '../../src/components/hub/filtering';
import { declutter } from '../../src/components/map/declutter';
import { project } from '../../src/components/map/geo';
import { clampCamera, homeCamera, insetsFor } from '../../src/components/map/views';
import { ATTACKS } from '../../src/content/attacks/catalog';
import { CameraController, focusOn, toScreen, toWorld, zoomAt } from '../../src/engine/camera';
import { typedText, typingProgress } from '../../src/engine/typewriter';

const size = { width: 1200, height: 600 };
const camera = { x: 500, y: 250, scale: 1.5 };

describe('cámara', () => {
  it('convierte entre mundo y pantalla de forma reversible', () => {
    const point = { x: 123, y: 456 };
    const back = toWorld(camera, size, toScreen(camera, size, point));
    expect(back.x).toBeCloseTo(point.x);
    expect(back.y).toBeCloseTo(point.y);
  });

  it('hace zoom manteniendo fijo el punto bajo el cursor', () => {
    const anchor = { x: 100, y: 80 };
    const before = toWorld(camera, size, anchor);
    const after = toWorld(zoomAt(camera, size, anchor, 4), size, anchor);
    expect(after.x).toBeCloseTo(before.x);
    expect(after.y).toBeCloseTo(before.y);
  });

  it('centra el objetivo en la zona que el panel deja libre', () => {
    const target = { x: 300, y: 200 };
    const view = focusOn(target, 3, { right: 400, bottom: 0 });
    const at = toScreen(view, size, target);
    expect(at.x).toBeCloseTo(400);
    expect(at.y).toBeCloseTo(300);
  });

  it('limita el zoom y el desplazamiento', () => {
    const clamped = clampCamera({ x: -999, y: 9999, scale: 1000 }, size);
    expect(clamped.x).toBe(0);
    expect(clamped.y).toBe(500);
    expect(clamped.scale).toBeLessThan(20);
  });

  it('usa hoja inferior en pantallas estrechas', () => {
    expect(insetsFor(size, 700, 800).right).toBeGreaterThan(0);
    // Móvil: la hoja empieza en el 45 % de la ventana; el mapa acaba en y=700 de 800.
    expect(insetsFor({ width: 390, height: 500 }, 700, 800).bottom).toBeCloseTo(340);
    expect(homeCamera({ width: 390, height: 600 }).scale).toBeGreaterThan(0.8);
  });
});

describe('CameraController', () => {
  afterEach(() => vi.unstubAllGlobals());

  function fakeFrames() {
    const queue = new Map<number, FrameRequestCallback>();
    let id = 0;
    vi.stubGlobal('requestAnimationFrame', (cb: FrameRequestCallback) => {
      queue.set(++id, cb);
      return id;
    });
    vi.stubGlobal('cancelAnimationFrame', (handle: number) => queue.delete(handle));
    return {
      queue,
      run(now: number) {
        const callbacks = [...queue.values()];
        queue.clear();
        callbacks.forEach((cb) => cb(now));
      },
    };
  }

  it('vuela hasta terminar exactamente en el destino y deja de pedir fotogramas', () => {
    const frames = fakeFrames();
    const controller = new CameraController();
    controller.resize(size);
    controller.set(camera);
    const target = { x: 200, y: 100, scale: 5 };
    controller.flyTo(target);
    frames.run(0);
    frames.run(400);
    expect(controller.camera).not.toEqual(target);
    frames.run(5000);
    expect(controller.camera).toEqual(target);
    expect(frames.queue.size).toBe(0);
    expect(controller.moving).toBe(false);
  });

  it('al desecharse cancela el fotograma pendiente y suelta los suscriptores', () => {
    const frames = fakeFrames();
    const controller = new CameraController();
    const listener = vi.fn();
    controller.resize(size);
    controller.subscribe(listener);
    controller.flyTo({ x: 1, y: 1, scale: 2 });
    controller.dispose();
    expect(frames.queue.size).toBe(0);
    listener.mockClear();
    controller.set(camera);
    expect(listener).not.toHaveBeenCalled();
  });
});

describe('tecleo', () => {
  const slot = { start: 100, duration: 1000 };

  it('avanza siempre y termina completo', () => {
    let previous = -1;
    for (let t = 0; t <= 1200; t += 20) {
      const progress = typingProgress(t, slot);
      expect(progress).toBeGreaterThanOrEqual(previous);
      previous = progress;
    }
    expect(previous).toBe(1);
  });

  it('conserva la posición relativa al cambiar de texto (idioma)', () => {
    expect(typedText('abcdefghij', 0.5)).toBe('abcde');
    expect(typedText('abcdefghijklmnopqrst', 0.5)).toBe('abcdefghij');
  });
});

describe('separación de marcadores', () => {
  it('separa puntos solapados, incluso idénticos', () => {
    const points = [
      { x: 10, y: 10 },
      { x: 10, y: 10 },
      { x: 14, y: 12 },
    ];
    const out = declutter(points, 30);
    for (let i = 0; i < out.length; i++) {
      for (let j = i + 1; j < out.length; j++) {
        const d = Math.hypot(out[i]!.x - out[j]!.x, out[i]!.y - out[j]!.y);
        expect(d).toBeGreaterThan(28);
      }
    }
  });

  it('no mueve los que ya están separados', () => {
    const points = [
      { x: 0, y: 0 },
      { x: 100, y: 100 },
    ];
    expect(declutter(points, 30)).toEqual(points);
  });

  it('proyecta dentro del lienzo todos los casos', () => {
    for (const attack of ATTACKS) {
      const [x, y] = project(attack.location);
      expect(x).toBeGreaterThan(0);
      expect(x).toBeLessThan(1000);
      expect(y).toBeGreaterThan(0);
      expect(y).toBeLessThan(500);
    }
  });
});

describe('filtros y línea de tiempo', () => {
  it('combina categorías y rango de años', () => {
    const ids = (list: typeof ATTACKS) => list.map((a) => a.id);
    expect(filterAttacks(ATTACKS, [], [1988, 2026])).toHaveLength(ATTACKS.length);
    expect(ids(filterAttacks(ATTACKS, ['ransomware'], [1988, 2018]))).toEqual(['wannacry']);
    expect(ids(filterAttacks(ATTACKS, ['worm', 'botnet'], [1988, 2026]))).toEqual([
      'morris',
      'mirai',
    ]);
  });

  it('apila en carriles los puntos que se tocarían', () => {
    expect(assignLanes([2000, 2000, 2001, 2010], 10, 24)).toEqual([0, 1, 2, 0]);
  });
});
