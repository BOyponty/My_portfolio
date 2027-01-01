import { useState } from 'react';
import {
  FiMail, FiPhone, FiLinkedin, FiGithub, FiCopy, FiCheck, FiDownload,
} from 'react-icons/fi';
import SectionHeader from './SectionHeader';
import { useLang } from '../context/useLang';
import { translations } from '../data/translations';
import cvFile from '../assets/documents/cv-leon-fadou.pdf';

const EMAIL = 'leon.koffifadou2000@gmail.com';
const WHATSAPP = 'https://wa.me/2290145000000'; // à adapter avec le vrai numéro
const LINKEDIN = 'https://www.linkedin.com/in/fc3a9-leon-fadou';
const GITHUB = 'https://github.com/Oppynt';

export default function Contact() {
  const { lang } = useLang();
  const t = translations[lang].contact;
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* fallback silencieux */
    }
  };

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <SectionHeader number="04" label={t.label} title={t.title} />

      <p className="contact__subtitle">{t.subtitle}</p>

      <div className="contact__email-row">
        <a href={`mailto:${EMAIL}`} className="contact__email">
          <FiMail /> {EMAIL}
        </a>
        <button className="btn btn--tiny" onClick={copyEmail}>
          {copied ? <FiCheck /> : <FiCopy />} {copied ? t.copied : t.copy}
        </button>
      </div>

      <a href={cvFile} download className="btn btn--primary">
        {t.downloadCv} <FiDownload />
      </a>

      <div className="contact__cards">
        <a href={WHATSAPP} target="_blank" rel="noreferrer" className="contact__card">
          <FiPhone /> <span>WhatsApp</span>
          <small>06 05 57 41</small>
        </a>
        <a href={LINKEDIN} target="_blank" rel="noreferrer" className="contact__card">
          <FiLinkedin /> <span>LinkedIn</span>
          <small>linkedin.com/in/fc3a9-leon-fadou</small>
        </a>
        <a href={GITHUB} target="_blank" rel="noreferrer" className="contact__card">
          <FiGithub /> <span>GitHub</span>
          <small>github.com/Oppynt</small>
        </a>
      </div>
    </section>
  );
}