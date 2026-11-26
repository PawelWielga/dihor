import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Icon from '../ui/Icon.jsx';
import SectionHeader from '../ui/SectionHeader.jsx';
import { getExperienceYears } from '../../config/experience.js';
import skills from '../../config/skills.json';
import timeline from '../../config/timeline.json';

// Deterministyczny "hash commita" na potrzeby dekoracji git log.
function shortHash(text) {
  let hash = 0x811c9dc5;
  for (const char of String(text)) {
    hash ^= char.codePointAt(0);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return hash.toString(16).padStart(8, '0').slice(0, 7);
}

const STACK_TABS = ['commercial', 'home'];

function About() {
  const { t } = useTranslation();
  const [stackTab, setStackTab] = useState('commercial');

  const career = [...timeline].reverse();
  const stack = skills[stackTab] || [];

  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <SectionHeader
          id="about-title"
          index="01"
          title={t('about.title')}
          comment={t('about.comment')}
        />

        <div className="about-grid">
          <article className="file-card">
            <div className="file-tab">
              <Icon name="file" size={14} className="file-icon" />
              README.md
            </div>
            <div className="file-body readme">
              <h3 className="readme-h">
                <span className="md" aria-hidden="true">
                  #
                </span>
                {t('about.readmeTitle')}
              </h3>
              <p>{t('about.paragraph1', { years: getExperienceYears() })}</p>
              <p>{t('about.paragraph2')}</p>
              <p>{t('about.paragraph3')}</p>
            </div>
          </article>

          <div className="about-side">
            <div className="file-card">
              <div className="file-tab">
                <Icon name="branch" size={14} className="file-icon" />
                {t('about.gitlogTitle')}
              </div>
              <ol className="file-body gitlog">
                {career.map((entry, index) => {
                  const isHead = index === 0;
                  const date = String(entry.date).replace('...', t('about.present'));
                  return (
                    <li key={entry.company} className={`gitlog-item${isHead ? ' is-head' : ''}`}>
                      <span className="gitlog-node" aria-hidden="true" />
                      <div>
                        <span className="gitlog-hash" aria-hidden="true">
                          {shortHash(entry.company)}
                        </span>{' '}
                        {isHead ? (
                          <span className="gitlog-head" aria-hidden="true">
                            (HEAD -&gt; <span className="branch">main</span>)
                          </span>
                        ) : null}
                        <span className="gitlog-company">
                          {entry.website ? (
                            <a href={entry.website} target="_blank" rel="noopener noreferrer">
                              {entry.company}
                            </a>
                          ) : (
                            entry.company
                          )}
                        </span>
                        <span className="gitlog-date">{date}</span>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>

            <div className="file-card">
              <div className="file-tab">
                <Icon name="file" size={14} className="file-icon" />
                {t('about.stackTitle')}
                <div className="code-tabs" role="tablist" aria-label={t('about.stackTitle')}>
                  {STACK_TABS.map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      id={`stack-tab-${tab}`}
                      aria-selected={stackTab === tab}
                      aria-controls="stack-panel"
                      onClick={() => setStackTab(tab)}
                    >
                      {t(tab === 'commercial' ? 'about.tabCommercial' : 'about.tabHome')}
                    </button>
                  ))}
                </div>
              </div>
              <div
                id="stack-panel"
                role="tabpanel"
                aria-labelledby={`stack-tab-${stackTab}`}
                className="stack-code"
              >
                <span className="punct">{'{'}</span>
                {stack.map((group, groupIndex) => (
                  <div key={group.class} className="row">
                    <span className="term-key">&quot;{group.class}&quot;</span>
                    <span className="punct">: [</span>
                    {group.skills.map((skill, index) => (
                      <span key={skill}>
                        <span className="term-str">&quot;{skill}&quot;</span>
                        {index < group.skills.length - 1 ? <span className="punct">,</span> : null}
                      </span>
                    ))}
                    <span className="punct">]{groupIndex < stack.length - 1 ? ',' : ''}</span>
                  </div>
                ))}
                <span className="punct">{'}'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
