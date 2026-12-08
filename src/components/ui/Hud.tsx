import { useTranslation } from 'react-i18next';
import { Link, NavLink } from 'react-router-dom';
import { cx } from '../../utils/cx';
import { LanguageSwitcher } from './LanguageSwitcher';
import { Logo } from './Logo';

const links = [
  { to: '/', key: 'nav.home' },
  { to: '/diseno', key: 'nav.design' },
] as const;

export function Hud() {
  const { t } = useTranslation();

  return (
    <header className="border-b border-line bg-bg/70 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-3 gap-y-2 sm:gap-x-6 px-4 py-3 sm:px-8">
        <Link to="/" className="mr-auto flex min-h-11 items-center gap-2 sm:gap-3">
          <Logo />
          <span className="font-display text-[0.7rem] leading-snug font-bold tracking-[0.14em] uppercase max-sm:max-w-36 sm:text-sm sm:tracking-[0.18em]">
            {t('common.brand')}
          </span>
        </Link>
        <nav aria-label={t('nav.label')} className="order-last w-full sm:order-none sm:w-auto">
          <ul className="flex gap-6">
            {links.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end
                  className={({ isActive }) =>
                    cx(
                      'inline-flex min-h-9 items-center border-b-2 font-mono text-xs tracking-widest uppercase transition-colors',
                      isActive
                        ? 'border-cyan text-cyan'
                        : 'border-transparent text-muted hover:text-text',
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
