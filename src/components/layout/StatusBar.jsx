import { useTranslation } from 'react-i18next';
import Icon from '../ui/Icon.jsx';
import { GITHUB_URL } from '../../config/site.js';

// Stopka w formie paska statusu edytora.
function StatusBar() {
  const { t, i18n } = useTranslation();
  const lang = String(i18n.resolvedLanguage || i18n.language || 'pl').toUpperCase();
  const year = new Date().getFullYear();

  return (
    <footer className="statusbar">
      <div className="container statusbar-inner">
        <span className="branch">
          <Icon name="branch" size={13} />
          main
        </span>
        <span className="ok">✓ 0 errors</span>
        <span>UTF-8</span>
        <span>{lang}</span>
        <span className="spacer" />
        <span>
          © {year} {t('footer.rights')}
        </span>
        <span>
          {t('footer.built')} ·{' '}
          <a href={`${GITHUB_URL}/dihor`} target="_blank" rel="noopener noreferrer">
            source
          </a>
        </span>
      </div>
    </footer>
  );
}

export default StatusBar;
