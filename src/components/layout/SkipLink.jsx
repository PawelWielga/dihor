import { useTranslation } from 'react-i18next';

function SkipLink() {
  const { t } = useTranslation();
  return (
    <a href="#main-content" className="skip-link">
      {t('nav.skip')}
    </a>
  );
}

export default SkipLink;
