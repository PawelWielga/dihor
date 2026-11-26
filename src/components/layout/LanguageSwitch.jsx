import { useTranslation } from 'react-i18next';

const LANGUAGES = ['pl', 'en'];

function LanguageSwitch() {
  const { t, i18n } = useTranslation();
  const current = String(i18n.resolvedLanguage || i18n.language || 'pl').slice(0, 2);

  return (
    <div className="lang-switch" role="group" aria-label={t('nav.language')}>
      {LANGUAGES.map((lang) => (
        <button
          key={lang}
          type="button"
          lang={lang}
          aria-pressed={current === lang}
          onClick={() => i18n.changeLanguage(lang)}
        >
          {lang.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

export default LanguageSwitch;
