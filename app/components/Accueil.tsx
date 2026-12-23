'use client';
import Link from 'next/link';
import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { useLang } from '../lib/i18n';
import { COMPETENCES, CONTACT, POSTES, RESULTATS, UI } from '../lib/site';
import { Vitrine } from './Projets';
import { GrilleCours } from './Cours';
import { ContactForm } from './ContactForm';

export function Postes({ liste = POSTES, titre = 'h3' }: { liste?: typeof POSTES; titre?: 'h3' }) {
  const { t } = useLang();
  const H = titre;
  return (
    <div className="postes">
      {liste.map((p) => (
        <article key={p.societe} className="poste">
          <p className="quand"><b>{p.societe}</b>{t(p.periode)}<br />{t(p.lieu)}</p>
          <div>
            <H>{t(p.role)}</H>
            <ul className="puces">{p.points.map((x) => <li key={x.fr}>{t(x)}</li>)}</ul>
            <ul className="env">{p.env.map((e) => <li key={e}>{e}</li>)}</ul>
          </div>
        </article>
      ))}
    </div>
  );
}
export function Savoirs() {
  const { t } = useLang();
  return (
    <div className="savoirs">
      {COMPETENCES.map((c) => <div key={c.titre.fr}><h3>{t(c.titre)}</h3><ul className="env">{c.items.map((x) => <li key={x}>{x}</li>)}</ul></div>)}
    </div>
  );
}

export function Accueil({ articles, technos }: { articles: number; technos: { slug: string; nom: string }[] }) {
  const { t, lang } = useLang();
  return (
    <>
      <section className="hero">
        <div className="large">
          <div>
            <h1>{t(UI.heroTitre)}</h1>
            <p className="intro">{t(UI.heroTexte)}</p>
            <div className="actions">
              <Link className="btn plein" href="/projets">{t(UI.voirProjets)}</Link>
              <Link className="btn vide" href="/formation">{t(UI.voirCours)}</Link>
              <a className="btn vide" href={`/cv-idriss-kriouile-${lang}.pdf`}><Download size={18} />{t(UI.telechargerCv)}</a>
            </div>
            <p className="dispo">{t(UI.dispo)}</p>
          </div>
          <figure className="portrait">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/idriss-kriouile.jpg" alt="Portrait d’Idriss Kriouile" width={640} height={640} fetchPriority="high" />
            <figcaption><b>Idriss Kriouile</b>{t(UI.roleLong)}</figcaption>
          </figure>
        </div>
      </section>
      <Vitrine />
      <section className="bande">
        <div className="large">
          <div className="tete"><h2>{t(UI.resultats)}</h2></div>
          <dl className="resultats">
            {RESULTATS.map((r) => (
              <div key={r.texte.fr}><dt>{t(r.texte)}</dt><dd className="chiffre"><bdi dir="ltr">{t(r.valeur)}</bdi></dd><dd className="ou">{r.lieu}</dd></div>
            ))}
          </dl>
        </div>
      </section>
      <section className="bande" style={{ background: 'var(--pale)' }}>
        <div className="large">
          <div className="tete"><h2>{t(UI.formationTitre)}</h2><p>{t(UI.formationTexte)}</p></div>
          <GrilleCours />
        </div>
      </section>
      <section className="bande">
        <div className="large">
          <div className="tete"><h2>{t(UI.parcoursTitre)}</h2><p>{t(UI.parcoursTexte)}</p></div>
          <Postes liste={POSTES.slice(0, 5)} />
          <p style={{ marginBlockStart: '1.5rem' }}><Link className="lien" href="/cv">{t(UI.cvComplet)}<ArrowRight size={18} className="fleche" /></Link></p>
        </div>
      </section>
      <section className="bande" style={{ background: 'var(--pale)' }}>
        <div className="large deux">
          <div><div className="tete" style={{ marginBlockEnd: '2rem' }}><h2 style={{ fontSize: 'clamp(1.6rem,2.8vw,2.2rem)' }}>{t(UI.competences)}</h2></div><Savoirs /></div>
          <div>
            <div className="tete" style={{ marginBlockEnd: '1.5rem' }}><h2 style={{ fontSize: 'clamp(1.6rem,2.8vw,2.2rem)' }}>{t(UI.biblioTitre)}</h2><p>{t(UI.biblioTexte)}</p></div>
            <div className="technos" style={{ gridTemplateColumns: 'repeat(auto-fill,minmax(11rem,1fr))' }}>
              {technos.map((x) => <Link key={x.slug} href={`/tech/${x.slug}`}>{x.nom}<ArrowRight size={17} className="fleche" aria-hidden /></Link>)}
            </div>
            <p style={{ marginBlockStart: '1.25rem' }}><Link className="lien" href="/articles">{t(UI.parcourir)} ({articles})<ArrowRight size={18} className="fleche" /></Link></p>
          </div>
        </div>
      </section>
      <section id="contact" className="nuit bande">
        <div className="large deux">
          <div>
            <div className="tete" style={{ marginBlockEnd: 0 }}><h2>{t(UI.contactTitre)}</h2><p>{t(UI.contactTexte)}</p></div>
            <div className="coordonnees">
              <a className="lien" href={`mailto:${CONTACT.email}`}><Mail size={19} />{CONTACT.email}</a>
              <a className="lien" href={CONTACT.linkedin} rel="noopener"><Linkedin size={19} />LinkedIn</a>
              <a className="lien" href={CONTACT.github} rel="noopener"><Github size={19} />GitHub</a>
            </div>
          </div>
          <ContactForm site="salistar.com" langue={lang} />
        </div>
      </section>
    </>
  );
}
