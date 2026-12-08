import { describe, expect, it } from 'vitest';
import { between, GlobeController } from '../../src/components/globe/controller';
import { frameGlobe } from '../../src/components/globe/frame';
import {
  angleBetween,
  centroid,
  isVisible,
  projector,
  slerp,
  toLonLat,
  toVec,
} from '../../src/components/globe/math';
import { createPacer } from '../../src/components/globe/pace';
import { directedCenter, isSpread, unwrap } from '../../src/components/scenes/mapDirector';
import { pop } from '../../src/components/scenes/motion';

const view = { lon: 30, lat: 20, cx: 500, cy: 400, radius: 200 };

describe('globo', () => {
  it('el centro de la vista cae en el centro del disco y de frente', () => {
    const p = projector(view)(toVec([30, 20]));
    expect([p.x, p.y, p.z].map((n) => Math.round(n * 100) / 100)).toEqual([500, 400, 1]);
  });

  it('lo que está al este y al norte se dibuja a la derecha y arriba', () => {
    const p = projector(view)(toVec([50, 40]));
    expect(p.x).toBeGreaterThan(500);
    expect(p.y).toBeLessThan(400);
  });

  it('las antípodas quedan ocultas, salvo que asomen por fuera del disco', () => {
    const project = projector(view);
    expect(isVisible(view, project(toVec([-150, -20])))).toBe(false);
    expect(isVisible(view, project(toVec([125, 20]), 1.3))).toBe(true);
  });

  it('interpola por el círculo máximo y calcula centros', () => {
    const [lon] = toLonLat(slerp(toVec([0, 0]), toVec([90, 0]), 0.5));
    expect(lon).toBeCloseTo(45);
    expect(
      centroid([
        [170, 0],
        [-170, 0],
      ])[0],
    ).toBeCloseTo(180);
  });

  it('un vuelo empieza y acaba exacto y se aleja a mitad', () => {
    const target = { lon: 120, lat: 30, cx: 300, cy: 300, radius: 200 };
    expect(between(view, target, 0).lon).toBeCloseTo(30);
    expect(between(view, target, 1)).toMatchObject({ radius: 200, cx: 300 });
    expect(between(view, target, 0.5).radius).toBeLessThan(200);
  });

  it('el disco se centra en la zona que no tapa la interfaz', () => {
    const framed = frameGlobe({
      width: 1200,
      height: 800,
      top: 80,
      bottom: 120,
      left: 0,
      right: 440,
    });
    expect(framed.cx).toBe(380);
    expect(framed.cy).toBe(380);
    expect(framed.radius).toBeLessThanOrEqual(300);
  });
});

describe('dirección de las escenas de globo', () => {
  const places = new Map<string, [number, number]>([
    ['usa', [-77, 39]],
    ['china', [116, 40]],
  ]);
  const actions = [{ type: 'state', at: 5, target: 'china', state: 'compromised' }] as const;

  it('gira hacia el lugar cuando le pasa algo, y siempre igual para el mismo segundo', () => {
    expect(isSpread([...places.values()])).toBe(true);
    const china = toVec([116, 40]);
    const before = angleBetween(toVec(directedCenter(places, actions, 0)), china);
    const after = angleBetween(toVec(directedCenter(places, actions, 5.5)), china);
    expect(after).toBeLessThan(before);
    expect(directedCenter(places, actions, 5.5)).toEqual(directedCenter(places, actions, 5.5));
  });

  it('no da la vuelta larga al cruzar el antimeridiano', () => {
    expect(unwrap(-170, 175)).toBe(190);
  });
});

describe('vuelos encadenados', () => {
  it('un vuelo nuevo parte del destino del anterior, no del punto intermedio', () => {
    const controller = new GlobeController();
    const target = { lon: 10, lat: 0, cx: 900, cy: 400, radius: 300 };
    controller.flyTo(target);
    expect(controller.view.cx).not.toBe(900);
    expect(controller.destination).toEqual(target);
    controller.stop();
    expect(controller.destination).toEqual(controller.view);
  });
});

describe('entrada con rebote', () => {
  it('nunca da un tamaño negativo', () => {
    for (let local = 0; local <= 2; local += 0.01) {
      expect(pop(local, 0.1, false)).toBeGreaterThanOrEqual(0);
    }
  });
});

describe('cadencia de repintado', () => {
  it('pinta cada fotograma si va fluido, se espacia si cuesta y se para si no puede', () => {
    const pacer = createPacer();
    pacer.painted(100, 0);
    expect(pacer.due(116)).toBe(true);

    for (let i = 0; i < 20; i++) pacer.painted(200, 24);
    expect(pacer.due(216)).toBe(false);
    expect(pacer.due(300)).toBe(true);
    expect(pacer.tooSlow).toBe(false);

    for (let i = 0; i < 20; i++) pacer.painted(400, 90);
    expect(pacer.tooSlow).toBe(true);
  });
});
