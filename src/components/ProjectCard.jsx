import { FiArrowDownRight, FiExternalLink, FiGithub } from 'react-icons/fi';
import { useLang } from '../context/useLang';
import { translations } from '../data/translations';

export default function ProjectCard({ project, isOpen, onToggle }) {
  const { lang } = useLang();
  const t = translations[lang].projects;
  const title = project.title[lang];
  const subtitle = project.subtitle[lang];
  const need = project.need[lang];
  const built = project.built[lang];

  const panelId = `project-panel-${project.id}`;

  return (
    <article className={`project ${isOpen ? 'is-open' : ''}`}>
      <button
        className="project__header"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={panelId}
      >
        <span className="project__number">{project.number}</span>
        <span className="project__title-wrap">
          <span className="project__dot" style={{ background: project.color }} />
          <span className="project__title">{title}</span>
        </span>
        <span className="project__subtitle">{subtitle}</span>
        <FiArrowDownRight className="project__arrow" />
      </button>

      <div id={panelId} className="project__panel" hidden={!isOpen}>
        {(project.link || project.code) && (
          <div className="project__links">
            {project.link && (
              <a href={project.link} target="_blank" rel="noreferrer" className="btn btn--ghost btn--small">
                {t.viewProject} <FiExternalLink />
              </a>
            )}
            {project.code && (
              <a href={project.code} target="_blank" rel="noreferrer" className="btn btn--ghost btn--small">
                {t.viewCode} <FiGithub />
              </a>
            )}
          </div>
        )}

        <div className="project__details">
          <div>
            <h4>{t.need}</h4>
            <p>{need}</p>
          </div>
          <div>
            <h4>{t.built}</h4>
            <ul>
              {built.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4>{t.tech}</h4>
            <div className="project__tags">
              {project.tech.map((tech) => (
                <span key={tech} className="tag">{tech}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}