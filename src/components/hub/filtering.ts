import type { AttackMeta } from '../../content/attacks/catalog';
import type { Category } from '../../content/attacks/types';

export function filterAttacks(
  attacks: readonly AttackMeta[],
  categories: readonly Category[],
  [from, to]: readonly [number, number],
): AttackMeta[] {
  return attacks.filter(
    (attack) =>
      attack.year >= from &&
      attack.year <= to &&
      (categories.length === 0 || categories.includes(attack.category)),
  );
}

/**
 * Reparte puntos de la línea de tiempo en carriles para que no se solapen.
 * `years` debe venir ordenado; devuelve el carril de cada uno.
 */
export function assignLanes(years: readonly number[], pxPerYear: number, minPx: number): number[] {
  const lastInLane: number[] = [];
  return years.map((year) => {
    let lane = lastInLane.findIndex((last) => (year - last) * pxPerYear >= minPx);
    if (lane === -1) lane = lastInLane.length;
    lastInLane[lane] = year;
    return lane;
  });
}
