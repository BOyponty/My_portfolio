import SectionHeader from './SectionHeader';
import { useLang } from '../context/useLang';
import { translations } from '../data/translations';
import { FiAward, FiBriefcase } from 'react-icons/fi';

const EDUCATION = [
  {
    fr: {
      title: 'Licence en Architecture Logicielle',
      place: 'ESGIS Bénin',
      period: '2024 – 2027',
    },
    en: {
      title: 'Bachelor in Software Architecture',
      place: 'ESGIS Benin',
      period: '2024 – 2027',
    },
  },
  {
    fr: {
      title: "Licence en Histoire de l'Art (Art Numérique)",
      place: 'FASH/UAC',
      period: '2020 – 2023',
    },
    en: {
      title: 'Bachelor in Art History (Digital Art)',
      place: 'FASH/UAC',
      period: '2020 – 2023',
    },
  },
  {
    fr: {
      title: 'Baccalauréat, série D',
      place: 'CEG 1 Godomey',
      period: '2019 – 2020',
    },
    en: {
      title: 'High School Diploma, Science track (D)',
      place: 'CEG 1 Godomey',
      period: '2019 – 2020',
    },
  },
];

const EXPERIENCE = [
  {
    fr: {
      role: 'Stage — Développeur Full-Stack',
      company: 'Trellix',
      period: '06 Jan 2026 – 06 Jan 2027',
      points: [
        'Développement de fonctionnalités full-stack.',
        'Participation aux revues de code et à la qualité.',
        'Travail en équipe agile.',
      ],
    },
    en: {
      role: 'Internship — Full-Stack Developer',
      company: 'Trellix',
      period: 'Jan 06, 2026 – Jan 06, 2027',
      points: [
        'Full-stack feature development.',
        'Code reviews and quality participation.',
        'Agile team work.',
      ],
    },
  },
  {
    fr: {
      role: 'Expérience en environnement artistique et culturel',
      company: 'Atelier Coffi',
      period: '2023 – 2024',
      points: [
        'Gestion et valorisation de collections artistiques.',
        'Sensibilisation à l’expérience visiteur.',
        'conception des cartels et des expériences digitale pour les expositions.',
      ],
    },
    en: {
      role: 'Experience in an artistic and cultural environment',
      company: 'Atelier Coffi',
      period: '2023 – 2024',
      points: [
        'Management and promotion of art collections.',
        'Awareness of visitor experience.',
      ],
    },
  },
];

export default function Journey() {
  const { lang } = useLang();
  const t = translations[lang].journey;

  return (
    <section id="journey" className="section" aria-labelledby="journey-title">
      <SectionHeader number="02" label={t.label} title={t.title} />

      <div className="journey__grid">
        <div className="journey__col">
          <h3 className="journey__col-title">
            <FiAward /> {t.education}
          </h3>
          <ul className="journey__list">
            {EDUCATION.map((e, i) => {
              const item = e[lang];
              return (
                <li key={i}>
                  <strong>{item.title}</strong>
                  <span>{item.place} · {item.period}</span>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="journey__col">
          <h3 className="journey__col-title">
            <FiBriefcase /> {t.experience}
          </h3>
          <ol className="timeline">
            {EXPERIENCE.map((exp, i) => {
              const item = exp[lang];
              return (
                <li key={i} className="timeline__item">
                  <span className="timeline__dot" />
                  <div className="timeline__content">
                    <div className="timeline__head">
                      <strong>{item.role}</strong>
                      <span>{item.period}</span>
                    </div>
                    <p className="timeline__company">{item.company}</p>
                    <ul>
                      {item.points.map((p, j) => (
                        <li key={j}>{p}</li>
                      ))}
                    </ul>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}