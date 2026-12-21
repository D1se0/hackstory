/** Las versiones extendidas son cinemáticas aparte con el id del ataque más este sufijo. */
const SUFFIX = '-extended';

export const extendedId = (id: string) => `${id}${SUFFIX}`;
export const isExtended = (id: string) => id.endsWith(SUFFIX);
export const baseAttackId = (id: string) => (isExtended(id) ? id.slice(0, -SUFFIX.length) : id);
