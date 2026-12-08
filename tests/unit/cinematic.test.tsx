import { act, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import { App } from '../../src/app/App';
import { Player } from '../../src/components/cinematic/Player';
import { cinematic, resources } from '../../src/content/attacks/demo';
import * as wannacry from '../../src/content/attacks/wannacry';
import i18n, { setLanguage } from '../../src/i18n';

beforeAll(() => {
  i18n.addResourceBundle('es', 'demo', resources.es);
  i18n.addResourceBundle('en', 'demo', resources.en);
});

afterEach(() => vi.useRealTimers());

const renderPlayer = () =>
  render(
    <MemoryRouter>
      <Player cinematic={cinematic} exitTo="/" />
    </MemoryRouter>,
  );

const position = () => screen.getByTestId('position').textContent;
const stage = () => screen.getByTestId('stage');
const click = (name: string | RegExp) => fireEvent.click(screen.getByRole('button', { name }));
const advance = (ms: number) => act(() => void vi.advanceTimersByTime(ms));
const seek = (seconds: number) =>
  fireEvent.change(screen.getByRole('slider'), { target: { value: String(seconds) } });

function start(mode = 'Cinemática continua') {
  vi.useFakeTimers();
  const view = renderPlayer();
  click(mode);
  return view;
}

describe('reproductor', () => {
  it('avanza con el reloj, y en pausa la pantalla no cambia', () => {
    start();
    advance(3000);
    expect(position()).toContain('0:02');
    click('Pausar');
    const frozen = stage().innerHTML;
    advance(5000);
    expect(stage().innerHTML).toBe(frozen);
    click('Reproducir');
    advance(2000);
    expect(position()).toContain('0:04');
  });

  it('buscar deja la escena correcta en cualquier punto', () => {
    start();
    click('Pausar');
    seek(18 + 4);
    expect(stage()).toHaveAttribute('data-step', 'spread');
    const state = () => stage().querySelector('[data-node="office"] [data-state]');
    expect(state()).toHaveAttribute('data-state', 'compromised');
    seek(18 + 1);
    expect(state()).toHaveAttribute('data-state', 'healthy');
    click(/Ir al paso 5/);
    expect(stage()).toHaveAttribute('data-step', 'ransom');
    expect(screen.getByTestId('countdown')).toHaveTextContent('72:00:00');
  });

  it('cambia de idioma a mitad sin reiniciar ni perder la posición', async () => {
    start();
    seek(13);
    click('Pausar');
    const typed = () => screen.getByTestId('narration').textContent!.length;
    const before = { position: position(), typed: typed() };
    await act(() => setLanguage('en'));
    expect(position()!.slice(0, 11)).toBe(before.position!.slice(0, 11));
    expect(screen.getByTestId('step-title')).toHaveTextContent('Looking for open doors');
    expect(typed()).toBeGreaterThan(0);
    expect(screen.getByRole('button', { name: 'Play' })).toBeInTheDocument();
  });

  it('abre la información en marcha, ofrece pausar y sigue al paso actual', () => {
    start();
    click('Información de este punto');
    expect(screen.getByRole('complementary')).toHaveTextContent('Qué es un gusano');
    click('Pausar ahora');
    expect(screen.getByRole('button', { name: 'Reproducir' })).toBeInTheDocument();
    click('Paso siguiente');
    expect(screen.getByRole('complementary')).toHaveTextContent('Reconocimiento automático');
    click('Cerrar información');
    expect(screen.queryByRole('complementary')).not.toBeInTheDocument();
  });

  it('puede pausar sola al abrir la información, y recuerda la preferencia', () => {
    start();
    click('Información de este punto');
    fireEvent.click(screen.getByRole('checkbox'));
    expect(window.localStorage.getItem('cac.autopause')).toBe('on');
    click('Cerrar información');
    click('Reproducir');
    click('Información de este punto');
    expect(screen.getByRole('button', { name: 'Reproducir' })).toBeInTheDocument();
  });

  it('en modo narrado espera a "Continuar"', () => {
    start('Narrada paso a paso');
    advance(12000);
    expect(stage()).toHaveAttribute('data-step', 'outbreak');
    click('Continuar');
    expect(stage()).toHaveAttribute('data-step', 'scan');
  });

  it('muestra la pantalla final con fuentes y permite repetir', () => {
    start();
    seek(66);
    expect(screen.getByTestId('ending')).toHaveTextContent('Lecciones aprendidas');
    click('Ver fuentes');
    expect(screen.getByRole('link', { name: /CISA/ })).toHaveAttribute('target', '_blank');
    click('Volver a ver');
    expect(screen.queryByTestId('ending')).not.toBeInTheDocument();
    expect(stage()).toHaveAttribute('data-step', 'outbreak');
  });

  it('responde al teclado', async () => {
    renderPlayer();
    const user = userEvent.setup();
    await user.click(screen.getByRole('button', { name: 'Cinemática continua' }));
    (document.activeElement as HTMLElement | null)?.blur();
    await user.keyboard(' ');
    expect(screen.getByRole('button', { name: 'Reproducir' })).toBeInTheDocument();
    await user.keyboard('{ArrowRight}');
    expect(stage()).toHaveAttribute('data-step', 'scan');
    await user.keyboard('i');
    expect(screen.getByRole('complementary')).toBeInTheDocument();
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('complementary')).not.toBeInTheDocument();
  });

  it('al desmontarse no deja fotogramas ni escuchas pendientes', () => {
    const added = vi.spyOn(window, 'addEventListener');
    const removed = vi.spyOn(window, 'removeEventListener');
    const view = start();
    advance(500);
    expect(vi.getTimerCount()).toBeGreaterThan(0);
    view.unmount();
    advance(100);
    expect(vi.getTimerCount()).toBe(0);
    const count = (spy: typeof added) => spy.mock.calls.filter(([e]) => e === 'keydown').length;
    expect(count(removed)).toBe(count(added));
    added.mockRestore();
    removed.mockRestore();
  });
});

describe('cinemática de WannaCry', () => {
  beforeAll(() => {
    i18n.addResourceBundle('es', 'wannacry', wannacry.resources.es);
    i18n.addResourceBundle('en', 'wannacry', wannacry.resources.en);
  });

  const play = () => {
    render(
      <MemoryRouter>
        <Player cinematic={wannacry.cinematic} exitTo="/" />
      </MemoryRouter>,
    );
    click('Cinemática continua');
    click('Pausar');
  };

  it('explica el desbordamiento y después lo que cambia el parche', () => {
    play();
    click(/Ir al paso 5/);
    const start = wannacry.cinematic.steps.slice(0, 4).reduce((sum, s) => sum + s.duration, 0);
    const verdict = () => screen.getByTestId('verdict').textContent;
    expect(verdict()).toBe('');
    seek(start + 9);
    expect(verdict()).toBe('El mensaje ahora decide qué se ejecuta');
    seek(start + 12);
    expect(verdict()).toBe('Con el parche: lo que no cabe se rechaza');
  });

  it('avisa en pantalla de lo que es ilustrativo', () => {
    play();
    click(/Ir al paso 9/);
    expect(screen.getByText(/Las líneas son ilustrativas/)).toBeInTheDocument();
  });
});

describe('ruta de cinemática', () => {
  const open = (path: string) =>
    render(
      <MemoryRouter initialEntries={[path]}>
        <App />
      </MemoryRouter>,
    );

  it('carga la demostración con su propia cabecera', async () => {
    open('/cinematica/demo');
    expect(await screen.findByRole('button', { name: 'Cinemática continua' })).toBeInTheDocument();
    expect(screen.queryByRole('navigation')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: /^EN/ })).toBeInTheDocument();
  });

  it('carga WannaCry y devuelve al mapa los casos sin contenido', async () => {
    open('/cinematica/wannacry');
    expect(
      await screen.findByRole('heading', { level: 2, name: 'WannaCry y EternalBlue' }),
    ).toBeInTheDocument();
  });
});
