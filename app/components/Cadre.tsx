'use client';
/** En-tête, contenu et pied de page communs. */
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { LANGS, useLang } from '../lib/i18n';
import { CONTACT, UI } from '../lib/site';

const MENU = [
  { href: '/projets', nom: UI.projets },
  { href: '/formation', nom: UI.formation },
  { href: '/articles', nom: UI.biblio },
  { href: '/cv', nom: UI.cv },
  { href: '/#contact', nom: UI.contact },
];

export function Cadre({ children }: { children: React.ReactNode }) {
  const { lang, setLang, t } = useLang();
  const chemin = usePathname();
  const [ouvert, setOuvert] = useState(false);
  useEffect(() => setOuvert(false), [chemin]);
  useEffect(() => {
    if (!ouvert) return;
    const f = (e: KeyboardEvent) => e.key === 'Escape' && setOuvert(false);
    addEventListener('keydown', f);
    return () => removeEventListener('keydown', f);
  }, [ouvert]);
  const actif = (h: string) => chemin === h || chemin.startsWith(h + '/') || (h === '/articles' && /^\/(tech|ia|testing)/.test(chemin));

  return (
    <>
      <a className="saut" href="#contenu">{t(UI.contenu)}</a>
      <header className="entete">
        <div className="large">
          <Link href="/" className="marque">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/idriss-kriouile-sm.jpg" alt="" width={42} height={42} />
            <span><b>Idriss Kriouile</b><small>{t(UI.role)}</small></span>
          </Link>
          <nav id="menu" className={`nav${ouvert ? ' ouvert' : ''}`} aria-label={t(UI.menu)}>
            {MENU.map((m) => (
              <Link key={m.href} href={m.href} aria-current={actif(m.href) ? 'page' : undefined} onClick={() => setOuvert(false)}>{t(m.nom)}</Link>
            ))}
          </nav>
          <div className="langues" role="group" aria-label={t(UI.langue)}>
            {LANGS.map((l) => (
              <button key={l.code} type="button" lang={l.code} aria-label={l.nom} aria-pressed={lang === l.code} onClick={() => setLang(l.code)}>{l.label}</button>
            ))}
          </div>
          <button type="button" className="menu-btn" aria-expanded={ouvert} aria-controls="menu" aria-label={t(ouvert ? UI.fermer : UI.menu)} onClick={() => setOuvert(!ouvert)}>
            {ouvert ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>
      <main id="contenu" tabIndex={-1} style={{ outline: 'none' }}>{children}</main>
      <footer className="pied">
        <div className="large">
          <p>© {new Date().getFullYear()} Idriss Kriouile. {t(UI.droits)}</p>
          <nav aria-label="Liens">
            <a href={CONTACT.linkedin} rel="noopener">LinkedIn</a>
            <a href={CONTACT.github} rel="noopener">GitHub</a>
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          </nav>
        </div>
      </footer>
    </>
  );
}
