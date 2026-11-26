import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import MarkdownRenderer from '../MarkdownRenderer.jsx';
import Seo from '../Seo.jsx';
import Breadcrumb from '../ui/Breadcrumb.jsx';
import Icon from '../ui/Icon.jsx';
import { localizeProject, projectDetailsMap, projectMap } from '../../data/projects/index.js';
import NotFound from './NotFound.jsx';

function ProjectDetails() {
  const { id } = useParams();
  const { t, i18n } = useTranslation();
  const rawProject = projectMap[id];

  if (!rawProject) {
    return <NotFound />;
  }

  const project = localizeProject(rawProject, i18n.resolvedLanguage || i18n.language);
  const details = projectDetailsMap[id];
  const description = details?.seoDescription || project.description;
  const meta = [project.company, project.type].filter(Boolean).join(' · ');

  return (
    <article className="page">
      <Seo title={project.title} description={description} path={`/project/${project.id}`} />
      <div className="container--narrow">
        <Breadcrumb
          items={[{ label: t('nav.projects'), to: '/#projects' }, { label: project.id }]}
        />

        <header>
          <h1 className="page-title">{project.title}</h1>
          {meta ? <div className="page-meta">{meta}</div> : null}
          <p className="page-lead">{project.description}</p>
          {project.tech?.length ? (
            <ul className="tag-list page-tags" aria-label={t('projectDetails.stack')}>
              {project.tech.map((tech) => (
                <li key={tech} className="tag">
                  {tech}
                </li>
              ))}
            </ul>
          ) : null}
        </header>

        {details?.contentBlocks?.length ? (
          <>
            <div className="page-divider" aria-hidden="true" />
            <MarkdownRenderer blocks={details.contentBlocks} />
          </>
        ) : null}

        <div className="page-actions">
          <Link to="/#projects" className="btn btn-ghost">
            <Icon name="arrowLeft" size={16} />
            {t('projectDetails.back')}
          </Link>
          {project.productUrl ? (
            <a
              href={project.productUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              {t('projectDetails.openProduct')}
              <Icon name="external" size={15} />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export default ProjectDetails;
