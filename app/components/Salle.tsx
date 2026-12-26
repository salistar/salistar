'use client';
/** Page d'un cours : lecteur, modules, chapitres et supports. */
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, FileText, FolderDown } from 'lucide-react';
import { useLang } from '../lib/i18n';
import { COURS, COURS_I18N, UI, heures, mmss } from '../lib/site';
import { Formateur } from './Cours';
import { ChoixVersion, useVersion } from './Version';

export function Salle({ cle }: { cle: string }) {
  const { t, lang } = useLang();
  const c = COURS.find((x) => x.cle === cle)!;
  const [n, setN] = useState(1);
  const [vus, setVus] = useState<number[]>([]);
  const video = useRef<HTMLVideoElement>(null);
  const lire = useRef(false);
  const m = c.modules.find((x) => x.n === n) ?? c.modules[0];
  const suivant = c.modules.find((x) => x.n === n + 1);
  const base = `/media/cours/${cle}`;
  const [choix, setV] = useVersion();
  /** version réellement disponible pour un module, avec sa durée */
  const dispo = (x: typeof m) => (choix === 3 && x.duree3 > 0 ? 3 : choix > 1 && x.duree2 > 0 ? 2 : 1);
  const temps = (x: typeof m) => [x.duree, x.duree2, x.duree3][dispo(x) - 1];
  const v = dispo(m);
  const fichier = `${base}/${['', 'v3/', 'v4/'][v - 1]}${m.slug}`;
  /** « Ma voix » : la durée dans l'adresse fait charger la vidéo corrigée, pas celle gardée par le navigateur */
  const neuf = v === 3 ? `?d=${m.duree3}` : '';
  const total = c.modules.reduce((s, x) => s + temps(x), 0);
  const chapitres = [m.chapitres, m.chapitres2, m.chapitres3][v - 1];

  useEffect(() => {
    const q = Number(new URLSearchParams(location.search).get('module'));
    if (c.modules.some((x) => x.n === q)) setN(q);
    try { const v = JSON.parse(localStorage.getItem(`cours-${cle}`) || '[]'); if (Array.isArray(v)) setVus(v); } catch {}
  }, [cle, c.modules]);

  const noter = useCallback((k: number) => setVus((v) => {
    if (v.includes(k)) return v;
    const s = [...v, k];
    try { localStorage.setItem(`cours-${cle}`, JSON.stringify(s)); } catch {}
    return s;
  }), [cle]);

  function choisir(k: number) {
    lire.current = true;
    setN(k);
    const u = new URL(location.href);
    u.searchParams.set('module', String(k));
    history.replaceState(null, '', u);
    if (window.innerWidth < 1000) document.getElementById('lecteur')?.scrollIntoView({ block: 'start' });
  }
  useEffect(() => {
    if (!lire.current) return;
    video.current?.play().catch(() => {});
  }, [n]);
  function aller(s: number) {
    const v = video.current;
    if (!v) return;
    v.currentTime = s;
    v.play().catch(() => {});
  }

  return (
    <>
      <section className="nuit app-tete">
        <div className="large">
          <p className="fil"><Link href="/formation"><ArrowLeft size={18} className="fleche" />{t(UI.formation)}</Link></p>
          <h1 style={{ fontSize: 'clamp(2rem,4.4vw,3.3rem)' }}>{lang === 'fr' ? c.titre : COURS_I18N[cle][lang]}</h1>
          <p className="ligne" lang="fr" style={{ marginBlockEnd: '.9rem' }}>{c.sousTitre}</p>
          <p className="meta" style={{ marginBlockEnd: '2rem' }}>
            {total > 0 && <span><bdi dir="ltr">{heures(total)}</bdi></span>}<span>{c.modules.length} {t(UI.modules)}</span><span>{c.tp} {t(UI.tp)}</span><span lang="fr">{c.niveau}</span>
          </p>
          <div className="salle" id="lecteur">
            <div>
              {m.duree2 > 0 && <ChoixVersion v={v} moi={m.duree3 > 0} choisir={(x) => { lire.current = false; setV(x); }} />}
              <div className="lecteur">
                {m.duree > 0 ? (
                <video key={fichier} ref={video} controls playsInline preload="metadata" poster={`${fichier}.jpg`} onEnded={() => noter(m.n)} aria-label={m.titre}>
                  <source src={`${fichier}.mp4${neuf}`} type="video/mp4" />
                  <track kind="captions" srcLang="fr" label="Français" src={`${fichier}.fr.vtt${neuf}`} default />
                </video>
                ) : (
                  <div className="bientot">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/cours/${cle}.webp`} alt="" width={960} height={540} />
                    <p><b>{t(UI.bientot)}</b><span>{t(UI.bientotTexte)}</span></p>
                  </div>
                )}
              </div>
              <div className="sous-lecteur">
                <div lang="fr"><h2>{m.n}. {m.titre}</h2><p>{m.objectif}</p></div>
                <div className="actions">
                  {!vus.includes(m.n) && <button type="button" className="btn vide" onClick={() => noter(m.n)}><Check size={18} />{t(UI.marquer)}</button>}
                  {suivant && <button type="button" className="btn plein" onClick={() => { noter(m.n); choisir(suivant.n); }}>{t(UI.moduleSuivant)}<ArrowRight size={18} className="fleche" /></button>}
                </div>
              </div>
              {chapitres.length > 0 && (
                <div className="chapitres">
                  <h3>{t(UI.chapitres)}</h3>
                  <ol lang="fr">{chapitres.map(([s, nom], i) => <li key={i}><button type="button" onClick={() => aller(s)}><time dir="ltr">{mmss(s)}</time><span>{nom}</span></button></li>)}</ol>
                </div>
              )}
            </div>
            <div>
              <h2 style={{ fontSize: '1.15rem' }}>{t(UI.programme)}</h2>
              <div className="avance" role="progressbar" aria-label={t(UI.progression)} aria-valuemin={0} aria-valuemax={c.modules.length} aria-valuenow={vus.length}><i style={{ width: `${(100 * vus.length) / c.modules.length}%` }} /></div>
              <p className="note" style={{ marginBlock: '0 .9rem' }}>{vus.length} / {c.modules.length} {t(UI.progression)}</p>
              <ol className="modules" lang="fr" tabIndex={-1}>
                {c.modules.map((x) => (
                  <li key={x.n}>
                    <button type="button" aria-current={x.n === n ? 'true' : undefined} onClick={() => choisir(x.n)}>
                      <span>{vus.includes(x.n) ? <><Check size={16} aria-hidden /><span className="sr">{t(UI.vu)}</span></> : x.n}</span>
                      <span>{x.titre}</span>{x.duree > 0 && <time dir="ltr">{mmss(temps(x))}</time>}
                    </button>
                  </li>
                ))}
              </ol>
              <div className="actions" style={{ marginBlockStart: '1.1rem' }}>
                <a className="btn vide" href={`${base}/cours-${cle}.pdf`} style={{ flex: '1 1 100%' }}><FileText size={18} />{t(UI.supportPdf)}{c.pages > 0 && ` (${c.pages} p.)`}</a>
                <a className="btn vide" href={`${base}/tp-${cle}.zip`} style={{ flex: '1 1 100%' }}><FolderDown size={18} />{t(UI.tpZip)}</a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="bande">
        <div className="large deux">
          <div><h2 className="h2" style={{ marginBlockEnd: '1.4rem', fontSize: '1.75rem' }}>{t(UI.acquis)}</h2><ul className="puces" lang="fr">{c.acquis.map((x) => <li key={x}>{x}</li>)}</ul></div>
          <div><h2 className="h2" style={{ marginBlockEnd: '1.4rem', fontSize: '1.75rem' }}>{t(UI.prerequis)}</h2><ul className="puces" lang="fr">{c.prerequis.map((x) => <li key={x}>{x}</li>)}</ul></div>
        </div>
        <div className="large" style={{ marginBlockStart: '3.5rem' }}>
          <Formateur />
          <p className="note">{t(UI.coursNote)} {cle === 'istqb' && t(UI.istqbNote)}</p>
        </div>
      </section>
    </>
  );
}
