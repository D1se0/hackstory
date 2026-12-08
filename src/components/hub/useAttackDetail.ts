import { useEffect, useState } from 'react';
import type { AttackMeta } from '../../content/attacks/catalog';
import type { AttackDetail } from '../../content/attacks/types';
import i18n from '../../i18n';

type State = { id: string; detail?: AttackDetail; failed?: boolean };

/** Carga bajo demanda el detalle de un ataque y registra sus textos (namespace = id). */
export function useAttackDetail(attack: AttackMeta | undefined) {
  const [state, setState] = useState<State | null>(null);

  useEffect(() => {
    if (!attack?.load) return;
    let active = true;
    attack.load().then(
      ({ detail, resources }) => {
        // Se registran los dos idiomas a la vez para poder cambiar en caliente.
        i18n.addResourceBundle('es', attack.id, resources.es);
        i18n.addResourceBundle('en', attack.id, resources.en);
        if (active) setState({ id: attack.id, detail });
      },
      () => active && setState({ id: attack.id, failed: true }),
    );
    return () => {
      active = false;
    };
  }, [attack]);

  const current = state && state.id === attack?.id ? state : null;
  return { detail: current?.detail, failed: current?.failed ?? false };
}
