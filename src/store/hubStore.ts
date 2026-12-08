import { create } from 'zustand';
import { FIRST_YEAR, LAST_YEAR } from '../content/attacks/catalog';
import type { Category } from '../content/attacks/types';
import { readStorage, writeStorage } from '../utils/storage';

export const INTRO_KEY = 'cac.intro';

interface HubState {
  /** Vacío = todas las categorías. */
  categories: readonly Category[];
  years: readonly [number, number];
  introOpen: boolean;
  toggleCategory: (category: Category) => void;
  clearCategories: () => void;
  setYears: (from: number, to: number) => void;
  resetFilters: () => void;
  closeIntro: () => void;
  openIntro: () => void;
}

export const initialHubState = () => ({
  categories: [] as readonly Category[],
  years: [FIRST_YEAR, LAST_YEAR] as const,
  introOpen: readStorage(INTRO_KEY) !== 'seen',
});

export const useHubStore = create<HubState>()((set) => ({
  ...initialHubState(),
  toggleCategory: (category) =>
    set(({ categories }) => ({
      categories: categories.includes(category)
        ? categories.filter((c) => c !== category)
        : [...categories, category],
    })),
  clearCategories: () => set({ categories: [] }),
  setYears: (from, to) => set({ years: [Math.min(from, to), Math.max(from, to)] }),
  resetFilters: () => set({ categories: [], years: [FIRST_YEAR, LAST_YEAR] }),
  closeIntro: () => {
    writeStorage(INTRO_KEY, 'seen');
    set({ introOpen: false });
  },
  openIntro: () => set({ introOpen: true }),
}));
