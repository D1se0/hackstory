import { useTranslation } from 'react-i18next';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { cx } from '../../utils/cx';
import { LanguageSwitcher } from './LanguageSwitcher';
import { Logo } from './Logo';

const links = [
  { to: '/', key: 'nav.map' },
  { to: '/acerca', key: 'nav.about' },
] as const;

export function Hud() {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const onMap = pathname.startsWith('/ataque/') || pathname.startsWith('/cinematica/');
  const [first, ...rest] = t('common.brand').split(' ');

  return (
    <header className="hud relative z-20">
      <div
        className={cx(
          'flex items-center gap-3 px-3 py-3 sm:gap-5 sm:px-6',
          // En las páginas de lectura la cabecera sigue el ancho del texto.
          (pathname === '/diseno' || pathname === '/acerca') && 'mx-auto max-w-7xl sm:px-8',
        )}
      >
        <Link to="/" className="mr-auto flex min-h-11 items-center gap-3">
          <Logo />
          <span className="font-display text-xl leading-none max-md:sr-only">
            {first} <em className="text-muted">{rest.join(' ')}</em>
          </span>
        </Link>
        <nav aria-label={t('nav.label')}>
          <ul className="flex rounded-full border border-line bg-white/5 p-1 backdrop-blur-md">
            {links.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end
                  className={({ isActive }) =>
                    cx(
                      'inline-flex min-h-9 items-center rounded-full px-3 text-xs whitespace-nowrap sm:px-4 font-medium transition-colors duration-300',
                      isActive || (link.to === '/' && onMap)
                        ? 'bg-white/15 text-text'
                        : 'text-muted hover:text-text',
                    )
                  }
                >
                  {t(link.key)}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <LanguageSwitcher />
      </div>
    </header>
  );
}
