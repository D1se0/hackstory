import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { App } from '../../src/app/App';
import { Tooltip } from '../../src/components/ui/Tooltip';
import { en } from '../../src/i18n/locales/en';
import { es } from '../../src/i18n/locales/es';
import { useHubStore } from '../../src/store/hubStore';

const renderApp = (path = '/') =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );

describe('aplicación', () => {
  it('muestra el mapa en español por defecto', () => {
    renderApp();
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(es.hub.title);
  });

  it('cambia a inglés en caliente sin remontar la página', async () => {
    const user = userEvent.setup();
    renderApp('/diseno');
    const heading = await screen.findByRole('heading', { level: 1 });

    await user.click(screen.getByRole('button', { name: /^EN/ }));

    expect(heading).toHaveTextContent(en.design.title);
    expect(screen.getByRole('heading', { level: 1 })).toBe(heading);
    expect(screen.getByRole('button', { name: /^EN/ })).toHaveAttribute('aria-pressed', 'true');
  });

  it('conserva el estado abierto de la interfaz al cambiar de idioma', async () => {
    const user = userEvent.setup();
    renderApp('/diseno');
    await user.click(await screen.findByRole('button', { name: es.design.openModal }));
    const dialog = screen.getByRole('dialog');

    const { default: i18n } = await import('../../src/i18n');
    await act(() => i18n.changeLanguage('en'));

    expect(within(dialog).getByRole('heading')).toHaveTextContent(en.notice.title);
    await user.click(within(dialog).getByRole('button', { name: en.common.close }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('tiene una página "Acerca de" con el aviso educativo, enlazada en la cabecera', async () => {
    const user = userEvent.setup();
    renderApp();
    await user.click(screen.getByRole('link', { name: es.nav.about }));
    expect(
      await screen.findByRole('heading', { level: 1, name: es.about.title }),
    ).toBeInTheDocument();
    expect(screen.getByText(es.notice.noExploits)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: es.about.demo })).toBeInTheDocument();
  });

  it('redirige las rutas desconocidas al mapa', () => {
    useHubStore.getState().closeIntro();
    renderApp('/no-existe');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(es.hub.title);
  });
});

describe('Tooltip', () => {
  it('aparece con el foco, describe al control y se descarta con Escape', async () => {
    const user = userEvent.setup();
    render(
      <Tooltip content="ayuda">
        <button type="button">control</button>
      </Tooltip>,
    );
    await user.tab();
    const button = screen.getByRole('button', { description: 'ayuda' });
    expect(button).toHaveFocus();
    expect(screen.getByRole('tooltip')).not.toHaveClass('invisible');

    await user.keyboard('{Escape}');
    expect(screen.getByText('ayuda')).toHaveClass('invisible');
  });
});
