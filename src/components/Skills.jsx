import SectionHeader from './SectionHeader';
import { skills } from '../data/skills';
import { useLang } from '../context/useLang';
import { translations } from '../data/translations';

export default function Skills() {
  const { lang } = useLang();
  const t = translations[lang].skills;

  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <SectionHeader number="03" label={t.label} title={t.title} />

      <div className="skills__groups">
        {skills.map((group) => (
          <div key={group.category} className="skills__group">
            <h3>{t.categories[group.category]}</h3>
            <div className="skills__badges">
              {group.items.map((item) => (
                <span key={item} className="badge">{item}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}