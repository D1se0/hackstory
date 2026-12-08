import type { es } from './locales/es';

/** El español define la forma de todas las traducciones: si falta una clave en `en`, no compila. */
export type Translation = typeof es;
