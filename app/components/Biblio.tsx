'use client';
/** Tous les articles, avec recherche et filtre par thème. */
import Link from 'next/link';
import { useDeferredValue, useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { useLang } from '../lib/i18n';
import { UI, type T } from '../lib/site';

export interface Ligne { href: string; titre: string; sous: string; theme: string; outil: string }
const TOUT: T = { fr: 'Tout', en: 'All', ar: 'الكل' };
const CHERCHER: T = { fr: 'Rechercher un article ou un outil', en: 'Search an article or a tool', ar: 'ابحث عن مقال أو أداة' };
const RIEN: T = { fr: 'Aucun article ne correspond. Essayez un autre mot.', en: 'No article matches. Try another word.', ar: 'لا يوجد مقال مطابق. جرب كلمة أخرى.' };
const PLUS: T = { fr: 'Afficher plus d’articles', en: 'Show more articles', ar: 'عرض المزيد من المقالات' };
const sans = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

export function Biblio({ lignes }: { lignes: Ligne[] }) {
  const { t } = useLang();
  const [q, setQ] = useState('');
  const [theme, setTheme] = useState('');
  const [max, setMax] = useState(40);
  const mot = useDeferredValue(sans(q.trim()));
  const themes = useMemo(() => [...new Set(lignes.map((l) => l.theme))], [lignes]);
  const vues = useMemo(() => lignes.filter((l) => (!theme || l.theme === theme) && (!mot || sans(`${l.titre} ${l.sous} ${l.outil}`).includes(mot))), [lignes, theme, mot]);
  return (
    <div className="page large">
      <header className="page-tete"><h1>{t(UI.biblioTitre)}</h1><p>{t(UI.biblioTexte)}</p></header>
      <div className="filtres">
        <div className="recherche"><Search size={19} aria-hidden /><input type="search" value={q} onChange={(e) => { setQ(e.target.value); setMax(40); }} placeholder={t(CHERCHER)} aria-label={t(CHERCHER)} /></div>
        <div className="choix">
          {['', ...themes].map((x) => <button key={x} type="button" aria-pressed={theme === x} onClick={() => { setTheme(x); setMax(40); }}>{x || t(TOUT)}</button>)}
        </div>
      </div>
      <p className="note" role="status" style={{ marginBlock: '0 1rem' }}>{vues.length} {t(UI.articles)}</p>
      {vues.length ? (
        <div className="liste" lang="fr">{vues.slice(0, max).map((l) => <Link key={l.href} href={l.href} prefetch={false}><b>{l.titre}</b><small>{l.outil}</small><span>{l.sous}</span></Link>)}</div>
      ) : <p>{t(RIEN)}</p>}
      {vues.length > max && <p style={{ marginBlockStart: '2rem' }}><button type="button" className="btn vide" onClick={() => setMax(max + 60)}>{t(PLUS)}</button></p>}
    </div>
  );
}
