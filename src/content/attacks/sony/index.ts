import type { Cinematic } from '../../../engine/types';
import type { AttackDetail } from '../types';
import { ending, steps } from './cinematic';
import { en } from './i18n/en';
import { es } from './i18n/es';

export const resources = { es, en };

export const detail: AttackDetail = {
  mapView: { center: [-118.4, 34.0], zoom: 2.2 },
  history: ['spread', 'outbreak', 'aftermath'],
  affected: [
    { id: 'culver', location: [-118.4, 34.0] },
    { id: 'korea', location: [125.75, 39.03] },
    { id: 'world', location: [-98, 38] },
  ],
  stats: [
    { id: 'days', values: { n: 25 } },
    { id: 'employees', values: { n: 6000 } },
    { id: 'executives', values: { n: 17 } },
    { id: 'years', values: { n: 4 } },
  ],
  sources: [
    {
      id: 'techcrunch',
      url: 'https://techcrunch.com/2014/12/19/the-fbi-blames-north-korea-for-sony-hack/',
    },
    {
      id: 'cbs',
      url: 'https://www.cbsnews.com/amp/news/fbi-north-korean-government-behind-sony-pictures-hack',
    },
    {
      id: 'rte',
      url: 'https://www.rte.ie/news/special-reports/2014/1218/667686-sony-cyber-attack-key-events',
    },
    {
      id: 'cfr',
      url: 'https://www.cfr.org/blog/top-five-cyber-policy-developments-2014-sony-pictures-entertainment-and-north-korea',
    },
    { id: 'treasury', url: 'https://home.treasury.gov/news/press-releases/jl9733' },
    {
      id: 'pbs',
      url: 'https://www.pbs.org/newshour/nation/north-korean-programmer-charged-in-sony-hack-wannacry-attack',
    },
  ],
};

export const cinematic: Cinematic = {
  id: 'sony',
  steps,
  ending: { ...ending, sources: detail.sources },
};
