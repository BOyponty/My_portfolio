import { FiArrowRight, FiDownload, FiGithub, FiLinkedin } from 'react-icons/fi';
import { useLang } from '../context/useLang';
import { translations } from '../data/translations';
import photo from '../assets/images/profile.jpeg';
import cvFile from '../assets/documents/cv-leon-fadou.pdf';

export default function Hero() {
  const { lang } = useLang();
  const t = translations[lang].hero;

  return (
    <section id="about" className="hero" aria-labelledby="hero-title">
      <div className="hero__grid">
        <div className="hero__content">
          <h1 id="hero-title" className="hero__title">
            {t.greeting} <strong>{t.name}</strong>
            <br />
            {t.tagline}
          </h1>
          <p className="hero__description">{t.description}</p>

          <div className="hero__cta">
            <a href="#projects" className="btn btn--primary">
              {t.viewProjects} <FiArrowRight />
            </a>
            <a href={cvFile} download className="btn btn--ghost">
              {t.downloadCv} <FiDownload />
            </a>
            <a
              href="https://github.com/Oppynt"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="icon-link"
            >
              <FiGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/fc3a9-leon-fadou"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="icon-link"
            >
              <FiLinkedin />
            </a>
          </div>
        </div>

        <aside className="hero__side">
          <div className="hero__photo">
            <img src={photo} alt="Portrait de Léon K. FADOU" loading="eager" />
          </div>
          <dl className="hero__meta">
            <div><dt>{t.based}</dt><dd>{t.basedValue}</dd></div>
            <div><dt>{t.availability}</dt><dd>{t.availabilityValue}</dd></div>
            <div><dt>{t.education}</dt><dd>{t.educationValue}</dd></div>
            <div><dt>{t.languages}</dt><dd>{t.languagesValue}</dd></div>
          </dl>
        </aside>
      </div>
    </section>
  );
}