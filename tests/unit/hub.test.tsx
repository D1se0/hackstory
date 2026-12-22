import { act, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from '../../src/app/App';
import { ATTACKS } from '../../src/content/attacks/catalog';
import i18n from '../../src/i18n';
import { en } from '../../src/i18n/locales/en';
import { es } from '../../src/i18n/locales/es';
import { INTRO_KEY, useHubStore } from '../../src/store/hubStore';

const renderAt = (path = '/') =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );

const marker = (id: string) => document.querySelector<HTMLElement>(`[data-marker="${id}"]`);
const panel = () => screen.getByRole('complementary');

// Todos los casos están publicados: para probar el estado «Próximamente» se le quita
// `load` a uno solo mientras dura cada prueba del bloque.
const simulated = ATTACKS.find((attack) => attack.id === 'xz') as { load?: unknown };
const realLoad = simulated.load;

describe('mapa', () => {
  beforeEach(() => {
    delete simulated.load;
    useHubStore.getState().closeIntro();
  });
  afterEach(() => {
    simulated.load = realLoad;
  });

  it('pinta un marcador accesible por caso y distingue los bloqueados', () => {
    renderAt();
    for (const attack of ATTACKS) expect(marker(attack.id)).toBeInTheDocument();
    expect(marker('wannacry')).toHaveAccessibleName(/WannaCry, 2017, Ransomware. Ver ficha/);
    expect(marker('xz')).toHaveAccessibleName(/Próximamente/);
  });

  it('abre la ficha de WannaCry con datos, fuentes y acceso a la cinemática', async () => {
    const user = userEvent.setup();
    renderAt();
    await user.click(marker('wannacry')!);

    expect(await within(panel()).findByText('+200.000')).toBeInTheDocument();
    expect(within(panel()).getByRole('heading', { level: 2 })).toHaveFocus();
    expect(within(panel()).getAllByRole('link', { name: /pestaña nueva/ })).toHaveLength(13);

    await user.click(within(panel()).getByRole('link', { name: es.panel.watch }));
    expect(await screen.findByRole('button', { name: es.player.continuous })).toBeInTheDocument();
  });

  it('una ficha bloqueada no ofrece cinemática y se cierra con Escape', async () => {
    const user = userEvent.setup();
    renderAt();
    await user.click(marker('xz')!);
    expect(within(panel()).getByText(es.panel.locked)).toBeInTheDocument();
    expect(within(panel()).queryByRole('link', { name: es.panel.watch })).not.toBeInTheDocument();

    await user.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('complementary')).not.toBeInTheDocument());
    await waitFor(() => expect(marker('xz')).toHaveFocus());
  });

  it('cambia de idioma con la ficha abierta sin cerrarla y reformatea las cifras', async () => {
    renderAt('/ataque/wannacry');
    await within(panel()).findByText('+200.000');
    const aside = panel();

    await act(() => i18n.changeLanguage('en'));

    expect(panel()).toBe(aside);
    expect(within(aside).getByText('200,000+')).toBeInTheDocument();
    expect(within(aside).getByRole('link', { name: en.panel.watch })).toBeInTheDocument();
  });

  it('filtra por categoría y permite quitar los filtros', async () => {
    const user = userEvent.setup();
    renderAt();
    const filters = screen.getByRole('group', { name: es.filters.label });
    await user.click(within(filters).getByRole('button', { name: es.categories.botnet }));

    expect(marker('mirai')).toBeInTheDocument();
    expect(marker('wannacry')).not.toBeInTheDocument();
    const botnets = ATTACKS.filter((a) => a.category === 'botnet').length;
    expect(screen.getByText(`${botnets} de ${ATTACKS.length} casos`)).toBeInTheDocument();

    act(() => useHubStore.getState().setYears(1988, 1990));
    await user.click(screen.getByRole('button', { name: es.filters.reset }));
    expect(marker('wannacry')).toBeInTheDocument();
  });

  it('ofrece la lista alternativa y la línea de tiempo para elegir un caso', async () => {
    const user = userEvent.setup();
    renderAt();
    await user.click(screen.getByRole('button', { name: es.hub.openList }));
    await user.click(within(screen.getByRole('dialog')).getByRole('button', { name: /NotPetya/ }));
    expect(within(panel()).getByRole('heading', { level: 2 })).toHaveTextContent('NotPetya');

    const timeline = screen.getByRole('region', { name: es.timeline.label });
    await user.click(within(timeline).getByRole('button', { name: /^XZ Utils 2024/ }));
    expect(within(panel()).getByRole('heading', { level: 2 })).toHaveTextContent('XZ Utils');
  });

  it('redirige un caso inexistente al mapa', () => {
    renderAt('/ataque/no-existe');
    expect(screen.queryByRole('complementary')).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(es.hub.title);
  });

  it('no deja fotogramas pendientes al desmontar', async () => {
    const pending = new Set<number>();
    const raf = window.requestAnimationFrame;
    const cancel = window.cancelAnimationFrame;
    vi.stubGlobal('requestAnimationFrame', (cb: FrameRequestCallback) => {
      const id = raf((now) => {
        pending.delete(id);
        cb(now);
      });
      pending.add(id);
      return id;
    });
    vi.stubGlobal('cancelAnimationFrame', (id: number) => {
      pending.delete(id);
      cancel(id);
    });
    useHubStore.getState().openIntro();
    const view = renderAt();
    view.unmount();
    expect(pending.size).toBe(0);
    vi.unstubAllGlobals();
  });
});

describe('intro', () => {
  it('aparece la primera vez, se puede saltar y recuerda la preferencia', async () => {
    const user = userEvent.setup();
    renderAt();
    const skip = screen.getByRole('button', { name: es.intro.skip });
    expect(skip).toHaveFocus();

    await user.click(skip);
    expect(screen.queryByRole('dialog', { name: es.intro.label })).not.toBeInTheDocument();
    expect(window.localStorage.getItem(INTRO_KEY)).toBe('seen');

    await user.click(screen.getByRole('button', { name: es.hub.replayIntro }));
    expect(screen.getByRole('dialog', { name: es.intro.label })).toBeInTheDocument();
  });

  it('permite cambiar de idioma sin reiniciarse', async () => {
    const user = userEvent.setup();
    renderAt();
    const dialog = screen.getByRole('dialog', { name: es.intro.label });
    await user.click(within(dialog).getByRole('button', { name: /^EN/ }));
    expect(screen.getByRole('dialog', { name: en.intro.label })).toBe(dialog);
    expect(within(dialog).getByText(en.intro.lead)).toBeInTheDocument();
  });

  it('no interrumpe a quien entra por un enlace directo', () => {
    renderAt('/ataque/wannacry');
    expect(screen.queryByRole('dialog', { name: es.intro.label })).not.toBeInTheDocument();
  });
});
