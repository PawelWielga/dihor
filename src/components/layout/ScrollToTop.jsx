import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import Icon from '../ui/Icon.jsx';

function ScrollToTop() {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(() => window.scrollY > 600);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <button
      type="button"
      className={`scroll-top${visible ? ' is-visible' : ''}`}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label={t('scrollTop')}
      tabIndex={visible ? 0 : -1}
    >
      <Icon name="arrowUp" size={18} />
    </button>
  );
}

export default ScrollToTop;
