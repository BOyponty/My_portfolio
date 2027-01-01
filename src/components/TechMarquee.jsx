import { techMarquee } from '../data/skills';

export default function TechMarquee() {
  const items = [...techMarquee, ...techMarquee]; // duplication pour boucle continue

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {items.map((tech, i) => (
          <span key={i} className="marquee__item">
            {tech} <span className="marquee__dot">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}