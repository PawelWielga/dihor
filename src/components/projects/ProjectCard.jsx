import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Icon from '../ui/Icon.jsx';

function toDirName(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/\s+/g, '-');
}

function ProjectCard({ project }) {
  const { t } = useTranslation();
  const dir = project.company ? toDirName(project.company) : t('projects.homeDir');
  const detailsUrl = `/project/${project.id}`;

  return (
    <article className="project-card">
      <div className="project-path">
        <span className="path">
          <span className="dir">{dir}/</span>
          {project.id}
        </span>
        <span className="kind">{project.type}</span>
      </div>

      <h3 className="project-title">
        {project.hasDetails ? <Link to={detailsUrl}>{project.title}</Link> : project.title}
      </h3>
      <p className="project-desc">{project.description}</p>

      {project.tech?.length ? (
        <ul className="tag-list" aria-label="Stack">
          {project.tech.map((tech) => (
            <li key={tech} className="tag">
              {tech}
            </li>
          ))}
        </ul>
      ) : null}

      <div className="project-links">
        {project.hasDetails ? (
          <Link to={detailsUrl} className="text-link">
            {t('projects.details')}
            <Icon name="arrowRight" size={15} />
          </Link>
        ) : null}
        {project.productUrl ? (
          <a
            href={project.productUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            {t('projects.product')}
            <Icon name="external" size={14} />
          </a>
        ) : null}
      </div>
    </article>
  );
}

export default ProjectCard;
