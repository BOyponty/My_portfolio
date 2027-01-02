import { useState, useEffect, useRef } from 'react';
import { FiDownload, FiMenu, FiX } from 'react-icons/fi';
import { useLang } from '../context/useLang';
import { translations } from '../data/translations';
import cvFile from '../assets/documents/cv-leon-fadou.pdf';

const NAV_ITEMS = [
  { id: 'about', key: 'about' },
  { id: 'projects', key: 'projects' },
  { id: 'journey', key: 'journey' },
  { id: 'skills', key: 'skills' },
  { id: 'contact', key: 'contact' },
];

export default function Navbar() {
  const { lang, toggleLang } = useLang();
  const t = translations[lang].nav;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState(NAV_ITEMS[0].id);
  const menuButtonRef = useRef(null);
  const menuRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);

      const marker = window.innerHeight * 0.3;
      let currentSection = NAV_ITEMS[0].id;

      NAV_ITEMS.forEach(({ id }) => {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= marker) {
          currentSection = id;
        }
      });

      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    menuRef.current?.querySelector('a')?.focus();

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const closeOnDesktopResize = () => {
      if (window.innerWidth > 768) setOpen(false);
    };

    document.addEventListener('keydown', closeOnEscape);
    window.addEventListener('resize', closeOnDesktopResize);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', closeOnEscape);
      window.removeEventListener('resize', closeOnDesktopResize);
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`} aria-label="Navigation principale">
      <div className="navbar__inner">
        <a href="#top" className="navbar__logo" onClick={closeMenu}>
          <strong>FADOU</strong> Léon K.
        </a>

        <ul
          ref={menuRef}
          id="navbar-menu"
          className={`navbar__links ${open ? 'is-open' : ''}`}
        >
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={closeMenu}
                className={activeSection === item.id ? 'is-active' : ''}
                aria-current={activeSection === item.id ? 'location' : undefined}
              >
                {t[item.key]}
              </a>
            </li>
          ))}
        </ul>

        <div className="navbar__actions">
          <button
            className="lang-toggle"
            onClick={toggleLang}
            aria-label="Changer de langue"
          >
            <span className={lang === 'fr' ? 'active' : ''}>FR</span>
            <span className={lang === 'en' ? 'active' : ''}>AN</span>
          </button>

          <a href={cvFile} download className="btn btn--small" aria-label={t.cv}>
            <FiDownload size={14} /> <span className="navbar__cv-label">{t.cv}</span>
          </a>

          <button
            ref={menuButtonRef}
            className="navbar__burger"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={open}
            aria-controls="navbar-menu"
          >
            {open ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </div>
    </nav>
  );
}