import { FiArrowUp } from 'react-icons/fi';
import { useLang } from '../context/useLang';
import { translations } from '../data/translations';

export default function Footer() {
  const { lang } = useLang();
  const t = translations[lang].footer;

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <p>{t.copyright}</p>
      <button onClick={scrollTop} className="footer__top" aria-label={t.backToTop}>
        {t.backToTop} <FiArrowUp />
      </button>
    </footer>
  );
}