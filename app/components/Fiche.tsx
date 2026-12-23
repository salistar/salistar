'use client';
/** Contenus rédigés en français et en anglais : fiche de projet et article de test. */
import { useLang } from '../lib/i18n';
import { ARTICLES_DETAIL, PROJECTS } from '../lib/content';
import { UI } from '../lib/site';
import { Article } from './Article';

export function FicheProjet({ slug }: { slug: string }) {
  const { lang } = useLang();
  const l = lang === 'fr' ? 'fr' : 'en';
  const p = PROJECTS.find((x) => x.slug === slug)!;
  return (
    <Article retour={{ href: '/projets', nom: UI.tousProjets }} titre={p.name} sousTitre={p.tagline[l]} lang={l}>
      <div className="texte" lang={l}>
        <p className="chapo">{p.hero[l]}</p>
        <ul className="env">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
        {p.sections.map((s) => (
          <section key={s.title.fr}><h2>{s.title[l]}</h2>{s.body[l].split('\n\n').map((x, i) => <p key={i} style={{ marginBlockStart: '1rem', whiteSpace: 'pre-line' }}>{x}</p>)}</section>
        ))}
        {p.links && <ul className="actions">{p.links.map((x) => <li key={x.href}><a className="btn vide" href={x.href} rel="noopener">{x.label}</a></li>)}</ul>}
      </div>
    </Article>
  );
}
export function FicheTest({ id }: { id: number }) {
  const { lang } = useLang();
  const l = lang === 'fr' ? 'fr' : 'en';
  const a = ARTICLES_DETAIL.find((x) => x.id === id)!;
  return (
    <Article retour={{ href: '/articles', nom: UI.biblio }} titre={a.title[l]} sousTitre={a.summary[l]} lang={l}>
      <div className="texte" lang={l}>{(a.body?.[l] ?? '').split('\n\n').map((x, i) => <p key={i} style={{ whiteSpace: 'pre-line' }}>{x}</p>)}</div>
    </Article>
  );
}
