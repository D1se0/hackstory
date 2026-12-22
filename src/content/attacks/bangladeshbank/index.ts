import type { Cinematic } from '../../../engine/types';
import type { AttackDetail } from '../types';
import { ending, steps } from './cinematic';
import { en } from './i18n/en';
import { es } from './i18n/es';

export const resources = { es, en };

export const detail: AttackDetail = {
  mapView: { center: [105, 18], zoom: 1.6 },
  history: ['spread', 'outbreak', 'aftermath'],
  affected: [
    { id: 'dhaka', location: [90.4, 23.8] },
    { id: 'manila', location: [120.98, 14.6] },
    { id: 'newyork', location: [-74, 40.7] },
  ],
  stats: [
    { id: 'orders', values: { n: 35 } },
    { id: 'attempted', values: { n: 951 } },
    { id: 'stolen', values: { n: 81 } },
    { id: 'recovered', values: { n: 15 } },
  ],
  sources: [
    { id: 'fortune1', url: 'https://fortune.com/2016/04/25/cyber-thieves-bangladesh-swift/' },
    { id: 'fortune2', url: 'https://fortune.com/2016/05/03/bangladesh-ny-fed-bank-heist/' },
    { id: 'fortune3', url: 'https://fortune.com/2016/03/20/swift-advisement-bangladesh-bank/' },
    { id: 'fortune4', url: 'https://fortune.com/2016/12/13/swift-bangladesh-2/' },
    { id: 'rfa', url: 'https://www.rfa.org/english/news/korea/sues-02042019143458.html' },
    { id: 'pcij', url: 'https://pcij.org/2020/09/21/what-went-before-the-bangladesh-bank-heist/' },
  ],
};

export const cinematic: Cinematic = {
  id: 'bangladeshbank',
  steps,
  ending: { ...ending, sources: detail.sources },
};
