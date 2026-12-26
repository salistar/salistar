'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { ChoixVersion, useVersion } from './Version';
import { useLang } from '../lib/i18n';
import { APPS, AUTRES, UI, PROJETS_MA_VOIX } from '../lib/site';

const img = (s: string, f: string) => `/apps/${s}/${f}.webp`;

/** Sélecteur des cinq outils QA (accueil et page des projets). */
export function Vitrine({ niveau = 2 }: { niveau?: 1 | 2 }) {
  const { t } = useLang();
  const [i, setI] = useState(0);
  const a = APPS[i];
  const H = niveau === 1 ? 'h1' : 'h2';
  function clavier(e: React.KeyboardEvent) {
    const d = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const k = (i + d + APPS.length) % APPS.length;
    setI(k);
    document.getElementById(`onglet-${k}`)?.focus();
  }
  return (
    <section className="nuit bande">
      <div className="large">
        <div className="tete"><H className="h2">{t(UI.outilsQa)}</H><p>{t(UI.outilsQaTexte)}</p></div>
        <div className="vitrine">
          <div className="vitrine-liste" role="tablist" aria-orientation="vertical" aria-label={t(UI.outilsQa)} onKeyDown={clavier}>
            {APPS.map((x, k) => (
              <button key={x.slug} id={`onglet-${k}`} type="button" role="tab" aria-selected={k === i} aria-controls="apercu" tabIndex={k === i ? 0 : -1} onClick={() => setI(k)}>
                <b>{x.nom}</b><span>{t(x.ligne)}</span>
              </button>
            ))}
          </div>
          <div id="apercu" role="tabpanel" aria-labelledby={`onglet-${i}`}>
            <Link href={`/projets/${a.slug}`} className="fenetre" style={{ display: 'block' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img key={a.slug} className="fondu" src={img(a.slug, a.shots[1].f)} alt={`${a.nom}. ${a.shots[1].t}`} width={1600} height={900} />
            </Link>
            <div className="vitrine-bas">
              <p>{t(a.resume)}</p>
              <div className="actions">
                <Link className="btn plein" href={`/projets/${a.slug}`}>{t(UI.decouvrir)}</Link>
                <a className="btn vide" href={a.url} rel="noopener">{t(UI.ouvrirApp)}<ArrowUpRight size={18} /></a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function PageProjets() {
  const { t } = useLang();
  return (
    <>
      <Vitrine niveau={1} />
      <section className="bande">
        <div className="large">
          <div className="tete"><h2>{t(UI.autresProjets)}</h2><p>{t(UI.autresTexte)}</p></div>
          <div className="produits">
            {AUTRES.map((p) => (
              <article key={p.slug} className="produit">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {p.image && <img src={p.image} alt="" width={1200} height={675} loading="lazy" />}
                <h3>{p.nom}</h3>
                <p className="sous">{t(p.ligne)}</p>
                <p>{t(p.texte)}</p>
                <ul className="env">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
                <div className="actions">
                  {p.url && <a className="lien" href={p.url} rel="noopener">{t(UI.ouvrirSite)}<span className="sr"> {p.nom}</span><ArrowUpRight size={18} /></a>}
                  {p.fiche && <Link className="lien" href={p.fiche}>{t(UI.decouvrir)}<span className="sr"> {p.nom}</span><ArrowRight size={18} className="fleche" /></Link>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function PageApp({ slug }: { slug: string }) {
  const { t } = useLang();
  const k = APPS.findIndex((x) => x.slug === slug);
  const a = APPS[k];
  const [vue, setVue] = useState<number | null>(null);
  const [choix, setV] = useVersion();
  const moi = PROJETS_MA_VOIX.includes(slug);
  const v = choix === 3 && !moi ? 2 : choix;
  const fichier = `/media/apps/${slug}${['', '-v3', '-v4'][v - 1]}`;
  const boite = useRef<HTMLDialogElement>(null);
  const toutes = a.shots;
  const larges = toutes.filter((s) => !s.mobile);
  const mobiles = toutes.filter((s) => s.mobile);
  useEffect(() => {
    const d = boite.current;
    if (!d) return;
    if (vue !== null && !d.open) d.showModal();
    if (vue === null && d.open) d.close();
  }, [vue]);
  const bouger = (d: number) => setVue((v) => (v === null ? v : (v + d + toutes.length) % toutes.length));
  const avant = APPS[(k + APPS.length - 1) % APPS.length];
  const apres = APPS[(k + 1) % APPS.length];
  return (
    <>
      <section className="nuit app-tete">
        <div className="large">
          <p className="fil"><Link href="/projets"><ArrowLeft size={18} className="fleche" />{t(UI.tousProjets)}</Link></p>
          <h1>{a.nom}</h1>
          <p className="ligne">{t(a.ligne)}</p>
          <p className="resume">{t(a.resume)}</p>
          <div className="actions" style={{ marginBlockEnd: '2.75rem' }}>
            <a className="btn plein" href={a.url} rel="noopener">{t(UI.ouvrirApp)}<ArrowUpRight size={18} /></a>
            <a className="btn vide" href="#images">{t(UI.captures)}</a>
          </div>
          <h2 className="sr">{t(UI.video)}</h2>
          <ChoixVersion v={v} choisir={setV} moi={moi} />
          <div className="lecteur">
            <video key={fichier} controls playsInline preload="metadata" poster={v > 1 ? `${fichier}.jpg` : img(slug, toutes[1].f)} aria-label={`${a.nom}. ${t(UI.video)}`}>
              <source src={`${fichier}.mp4${v === 3 ? '?r=2' : ''}`} type="video/mp4" />
              <track kind="captions" srcLang="fr" label="Français" src={`${fichier}.fr.vtt${v === 3 ? '?r=2' : ''}`} default />
            </video>
          </div>
          <p className="note">{t(UI.videoNote)}</p>
        </div>
      </section>
      <section className="bande">
        <div className="large deux">
          <div style={{ display: 'grid', gap: '2.25rem', alignContent: 'start' }}>
            <div><h2 style={{ fontSize: '1.65rem', marginBlockEnd: '.8rem' }}>{t(UI.probleme)}</h2><p>{t(a.probleme)}</p></div>
            <div><h2 style={{ fontSize: '1.65rem', marginBlockEnd: '.8rem' }}>{t(UI.reponse)}</h2><p>{t(a.reponse)}</p></div>
          </div>
          <div>
            <h2 style={{ fontSize: '1.65rem', marginBlockEnd: '1rem' }}>{t(UI.fait)}</h2>
            <ul className="puces">{a.points.map((p) => <li key={p.fr}>{t(p)}</li>)}</ul>
            <h3 style={{ fontSize: '1.1rem', marginBlockStart: '2rem' }}>{t(UI.pile)}</h3>
            <ul className="env" style={{ marginBlockStart: '.7rem' }}>{a.stack.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
        </div>
      </section>
      <section id="images" style={{ paddingBlockEnd: 'clamp(4rem,8vw,7rem)' }}>
        <div className="large">
          <div className="tete"><h2>{t(UI.captures)}</h2><p>{t(UI.demoNote)}</p></div>
          <ul className="galerie">
            {larges.map((s, i) => (
              <li key={s.f}>
                <button type="button" onClick={() => setVue(i)} aria-label={`${t(UI.capture)} ${i + 1}. ${s.t}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img(slug, s.f)} alt="" width={1600} height={900} loading="lazy" />
                </button>
                <p lang="fr">{s.t}</p>
              </li>
            ))}
          </ul>
          <div className="mobiles">
            {mobiles.map((s, i) => (
              <div key={s.f}>
                <button type="button" onClick={() => setVue(larges.length + i)} aria-label={`${t(UI.capture)} ${larges.length + i + 1}. ${s.t}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img(slug, s.f)} alt="" width={780} height={1688} loading="lazy" />
                </button>
                <p lang="fr">{s.t}</p>
              </div>
            ))}
          </div>
          <div className="suite" style={{ marginBlockStart: '4rem' }}>
            <Link className="lien" href={`/projets/${avant.slug}`}><ArrowLeft size={18} className="fleche" />{avant.nom}</Link>
            <Link className="lien" href={`/projets/${apres.slug}`}>{apres.nom}<ArrowRight size={18} className="fleche" /></Link>
          </div>
        </div>
      </section>
      <dialog ref={boite} className="vue nuit" aria-label={t(UI.captures)} onClose={() => setVue(null)}
        onClick={(e) => e.target === e.currentTarget && setVue(null)}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') bouger(1); if (e.key === 'ArrowLeft') bouger(-1); }}>
        {vue !== null && (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img(slug, toutes[vue].f)} alt={toutes[vue].t} />
            <div className="vue-bas">
              <button type="button" className="rond" onClick={() => bouger(-1)} aria-label={t(UI.precedent)}><ChevronLeft className="fleche" /></button>
              <p lang="fr" aria-live="polite">{toutes[vue].t} ({vue + 1}/{toutes.length})</p>
              <button type="button" className="rond" onClick={() => bouger(1)} aria-label={t(UI.suivant)}><ChevronRight className="fleche" /></button>
              <button type="button" className="rond" onClick={() => setVue(null)} aria-label={t(UI.fermer)}><X /></button>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
