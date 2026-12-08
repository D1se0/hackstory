import type { Cinematic } from '../../../engine/types';

/**
 * Plantilla de cinemática. Escenas y acciones disponibles: `engine/types.ts`.
 * Ejemplo completo con las siete escenas: `../demo/steps.ts`.
 */
export const cinematic: Cinematic = {
  id: 'plantilla',
  steps: [
    {
      id: 'context',
      duration: 8,
      scene: { type: 'terminal' },
      camera: [{ at: 0, zoom: 1 }],
      actions: [{ type: 'line', at: 0.5, duration: 2, key: 'example', prompt: true }],
      info: { technical: true, defense: true },
    },
  ],
  ending: {
    stats: [{ id: 'example', values: { n: 1 } }],
    lessons: ['first'],
    protections: ['first'],
    sources: [],
  },
};
