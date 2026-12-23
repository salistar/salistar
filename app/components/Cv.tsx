'use client';
import { Download } from 'lucide-react';
import { useLang } from '../lib/i18n';
import { CONTACT, ETUDES, LANGUES, PROFIL, UI, type T } from '../lib/site';
import { Postes, Savoirs } from './Accueil';

const L: Record<string, T> = {
  profil: { fr: 'Profil', en: 'Profile', ar: 'نبذة' },
  exp: { fr: 'Expérience', en: 'Experience', ar: 'الخبرة' },
  etudes: { fr: 'Études', en: 'Education', ar: 'التعليم' },
  langues: { fr: 'Langues', en: 'Languages', ar: 'اللغات' },
};
export function Cv() {
  const { t, lang } = useLang();
  return (
    <div className="page large">
      <header className="cv-tete">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/idriss-kriouile.jpg" alt="Portrait d’Idriss Kriouile" width={320} height={320} />
        <div>
          <h1>Idriss Kriouile</h1>
          <p className="titre">{t(UI.roleLong)}</p>
          <p><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>, <a href={CONTACT.linkedin} rel="noopener">linkedin.com/in/idriss-kriouile</a>, <a href="https://salistar.com">salistar.com</a></p>
          <p>{t(UI.dispo)}</p>
          <div className="actions" style={{ marginBlockStart: '1.2rem' }}><a className="btn plein" href={`/cv-idriss-kriouile-${lang}.pdf`}><Download size={18} />{t(UI.telechargerCv)} (PDF)</a></div>
        </div>
      </header>
      <section className="cv-section"><h2>{t(L.profil)}</h2><p style={{ maxWidth: '58rem' }}>{t(PROFIL)}</p></section>
      <section className="cv-section"><h2>{t(UI.competences)}</h2><Savoirs /></section>
      <section className="cv-section"><h2>{t(L.exp)}</h2><Postes /></section>
      <section className="cv-section deux">
        <div><h2 style={{ fontSize: '1.4rem', marginBlockEnd: '1rem' }}>{t(L.etudes)}</h2>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <ul className="ecoles">{ETUDES.map((e) => <li key={e.nom}><img src={e.logo} alt="" width={52} height={52} /><p><b>{e.nom}</b>{t(e.texte)}</p></li>)}</ul></div>
        <div><h2 style={{ fontSize: '1.4rem', marginBlockEnd: '1rem' }}>{t(L.langues)}</h2><p>{t(LANGUES)}</p></div>
      </section>
    </div>
  );
}
