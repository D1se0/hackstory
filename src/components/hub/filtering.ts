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
