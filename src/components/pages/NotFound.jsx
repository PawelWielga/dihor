import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Seo from '../Seo.jsx';
import Prompt from '../ui/Prompt.jsx';
import TerminalWindow from '../ui/TerminalWindow.jsx';

function NotFound() {
  const { t } = useTranslation();
  const { pathname } = useLocation();

  return (
    <section className="not-found">
      <Seo title="404" description={t('notFound.seoDescription')} path={pathname} noIndex />
      <div className="container">
        <TerminalWindow title="bash">
          <span className="term-line">
            <Prompt />
            <span className="term-cmd">cd {pathname}</span>
          </span>
          <span className="term-line term-err">
            bash: cd: {pathname}: {t('notFound.error')}
          </span>
          <div className="term-gap" aria-hidden="true" />
          <h1 className="term-line term-out not-found-title">
            {t('notFound.title')} - {t('notFound.message')}
          </h1>
          <div className="not-found-actions">
            <Link to="/" className="btn btn-primary">
              {t('notFound.goHome')}
            </Link>
            <Link to="/blog" className="btn btn-ghost">
              {t('notFound.goBlog')}
            </Link>
          </div>
        </TerminalWindow>
      </div>
    </section>
  );
}

export default NotFound;
