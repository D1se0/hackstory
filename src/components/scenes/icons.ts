import type { NodeKind } from '../../engine/types';

/** Trazos en un lienzo de 24 × 24. */
export const NODE_ICONS: Record<NodeKind, string> = {
  pc: 'M3 4h18v12H3z M9 20h6 M12 16v4',
  server: 'M4 4h16v7H4z M4 13h16v7H4z M7 7.5h2 M7 16.5h2',
  router: 'M3 13h18v7H3z M7 16.5h1 M12 13V9 M8.5 7.5a5 5 0 0 1 7 0 M6 5a9 9 0 0 1 12 0',
  hospital: 'M5 21V5h14v16 M3 21h18 M12 8v6 M9 11h6 M10 21v-4h4v4',
  internet: 'M12 3a9 9 0 1 0 .01 0z M3 12h18 M12 3c-6 5-6 13 0 18 M12 3c6 5 6 13 0 18',
  file: 'M6 3h8l4 4v14H6z M14 3v4h4 M9 12h6 M9 16h6',
  key: 'M8 8a4.5 4.5 0 1 0 .01 0z M11.5 15.5L20 7 M16.5 10.5l2.5 2.5',
  usb: 'M8 10h8v11H8z M9.5 10V4h5v6 M11 6.5h.5 M13 6.5h.5',
  plc: 'M4 5h16v14H4z M9 5v14 M12 9h5 M12 12h5 M12 15h2 M6 9h.5 M6 12h.5',
  camera: 'M3 8h13v9H3z M16 11l5-3v9l-5-3 M7 12h2',
  rotor:
    'M8 5c0-2.5 8-2.5 8 0v14c0 2.5-8 2.5-8 0z M8 5c0 2.5 8 2.5 8 0 M8 10c0 2.5 8 2.5 8 0 M8 15c0 2.5 8 2.5 8 0',
};

export const LOCK_ICON = 'M6 11h12v9H6z M8.5 11V8a3.5 3.5 0 0 1 7 0v3 M12 14.5v2';
export const FILE_ICON = 'M6 3h8l4 4v14H6z M14 3v4h4';
export const SHIELD_ICON = 'M12 2l8 3v6c0 5-3.4 9.2-8 11-4.6-1.8-8-6-8-11V5z';
export const CHECK_ICON = 'M7 12.5l3.5 3.5L17.5 9';
