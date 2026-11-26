import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import ProjectCard from '../projects/ProjectCard.jsx';
import SectionHeader from '../ui/SectionHeader.jsx';
import { localizeProject, projectList } from '../../data/projects/index.js';

const FILTERS = [
  { id: 'all', labelKey: 'projects.filterAll' },
  { id: 'commercial', labelKey: 'projects.filterCommercial' },
  { id: 'home', labelKey: 'projects.filterHome' },
];

function Projects() {
  const { t, i18n } = useTranslation();
  const [filter, setFilter] = useState('all');

  const visible = projectList
    .filter((project) => filter === 'all' || project.category === filter)
    .map((project) => localizeProject(project, i18n.resolvedLanguage || i18n.language));

  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeader
          id="projects-title"
          index="02"
          title={t('projects.title')}
          comment={t('projects.comment')}
        >
          <div className="filter-bar" role="group" aria-label={t('projects.title')}>
            {FILTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={filter === item.id}
                onClick={() => setFilter(item.id)}
              >
                <span className="flag" aria-hidden="true">
                  --
                </span>
                {t(item.labelKey)}
              </button>
            ))}
          </div>
        </SectionHeader>

        {visible.length === 0 ? (
          <p className="projects-empty">{t('projects.empty')}</p>
        ) : (
          <div className="projects-grid">
            {visible.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default Projects;
