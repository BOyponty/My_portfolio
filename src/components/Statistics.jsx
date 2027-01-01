import { useLang } from '../context/useLang';
import { translations } from '../data/translations';

// Données vérifiables — modifiables ici uniquement.
// 25 projets listés dans data/projects.js, 3 ans d'expérience (2023-2026), 5 collaborations.
const STATS = [
  { value: '25', key: 'projects' },
  { value: '03', key: 'years' },
  { value: '05', key: 'collaborators' },
];

export default function Statistics() {
  const { lang } = useLang();
  const t = translations[lang].stats;

  return (
    <section className="stats" aria-label="Indicateurs professionnels">
      {STATS.map((s) => (
        <div key={s.key} className="stats__item">
          <span className="stats__value">{s.value}</span>
          <span className="stats__label">{t[s.key]}</span>
        </div>
      ))}
    </section>
  );
}