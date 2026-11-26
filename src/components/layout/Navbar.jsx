import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Icon from '../ui/Icon.jsx';
import LanguageSwitch from './LanguageSwitch.jsx';

const NAV_ITEMS = [
  { key: 'about', to: '/#about' },
  { key: 'projects', to: '/#projects' },
  { key: 'blog', to: '/blog' },
  { key: 'contact', to: '/#contact' },
];

function Navbar() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(() => window.scrollY > 8);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!open) {
      return undefined;
    }
    const handleKey = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open]);

  const toggle = useCallback(() => setOpen((prev) => !prev), []);
  const close = useCallback(() => setOpen(false), []);

  return (
    <header className={`navbar${scrolled ? ' is-scrolled' : ''}`}>
      <nav className="container navbar-inner" aria-label="Main">
        <Link
          to="/"
          onClick={close}
          className="navbar-logo"
          aria-label={`${t('nav.home')} - Paweł Wielga`}
        >
          <span className="tilde">~/</span>
          pawel-wielga
          <span className="cursor-block" aria-hidden="true" />
        </Link>

        <button
          type="button"
          className="navbar-toggle"
          onClick={toggle}
          aria-expanded={open}
          aria-controls="navbar-links"
          aria-label={open ? t('nav.menuClose') : t('nav.menuOpen')}
        >
          <Icon name={open ? 'close' : 'menu'} size={22} />
        </button>

        <div id="navbar-links" className={`navbar-links${open ? ' is-open' : ''}`}>
          {NAV_ITEMS.map((item) => (
            <Link key={item.key} to={item.to} onClick={close}>
              <span className="ext" aria-hidden="true">
                ./
              </span>
              {t(`nav.${item.key}`)}
            </Link>
          ))}
          <LanguageSwitch />
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
