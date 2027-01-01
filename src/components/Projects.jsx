import { useState } from 'react';
import SectionHeader from './SectionHeader';
import ProjectCard from './ProjectCard';
import { projects } from '../data/projects';
import { useLang } from '../context/useLang';
import { translations } from '../data/translations';

export default function Projects() {
  const { lang } = useLang();
  const t = translations[lang].projects;
  const [openId, setOpenId] = useState(projects[0]?.id ?? null);

  const toggle = (id) => setOpenId((cur) => (cur === id ? null : id));

  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <SectionHeader
        number="01"
        label={t.label}
        title={t.title}
        rightText={t.title}
      />
      <div className="projects__list">
        {projects.map((p) => (
          <ProjectCard
            key={p.id}
            project={p}
            isOpen={openId === p.id}
            onToggle={() => toggle(p.id)}
          />
        ))}
      </div>
    </section>
  );
}