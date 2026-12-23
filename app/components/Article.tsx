'use client';
/** Habillage d'un article : fil d'Ariane, titre, auteur, articles voisins. */
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { useLang } from '../lib/i18n';
import { UI, type T } from '../lib/site';

type Voisin = { href: string; titre: string } | null;
export function Article({ retour, titre, sousTitre, meta, avant, apres, children, lang = 'fr' }: {
  retour: { href: string; nom: string | T }; titre: string; sousTitre?: string; meta?: string; avant?: Voisin; apres?: Voisin; children: React.ReactNode; lang?: string;
}) {
  const { t } = useLang();
  return (
    <article className="page lecture">
      <p className="fil"><Link href={retour.href}><ArrowLeft size={18} className="fleche" />{typeof retour.nom === 'string' ? retour.nom : t(retour.nom)}</Link></p>
      <header className="page-tete" lang={lang}>
        <h1 style={{ fontSize: 'clamp(1.9rem,4vw,2.9rem)' }}>{titre}</h1>
        {sousTitre && <p>{sousTitre}</p>}
        {meta && <p className="meta">{meta}</p>}
      </header>
      {children}
      <Auteur />
      {(avant || apres) && (
        <nav className="voisins" aria-label="Articles">
          {avant ? <Link href={avant.href}><small>{t(UI.precedent)}</small>{avant.titre}</Link> : <span />}
          {apres ? <Link href={apres.href}><small>{t(UI.suivant)}</small>{apres.titre}</Link> : <span />}
        </nav>
      )}
    </article>
  );
}
export function Auteur() {
  const { t } = useLang();
  return (
    <div className="auteur">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/idriss-kriouile-sm.jpg" alt="" width={60} height={60} loading="lazy" />
      <p><b>Idriss Kriouile</b>{t(UI.roleLong)}</p>
    </div>
  );
}
