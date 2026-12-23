'use client';
import Link from 'next/link';
import { useLang } from '../lib/i18n';
import { COURS, COURS_I18N, UI, heures } from '../lib/site';

export function GrilleCours() {
  const { t, lang } = useLang();
  return (
    <div className="grille-cours">
      {COURS.map((c) => {
        const i = COURS_I18N[c.cle];
        return (
          <Link key={c.cle} href={`/formation/${c.cle}`} className="cours">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/cours/${c.cle}.webp`} alt="" width={960} height={540} loading="lazy" />
            <div>
              <h3>{lang === 'fr' ? c.titre : i[lang]}</h3>
              <p lang="fr">{c.sousTitre}</p>
              <p className="meta">
                {c.duree > 0 && <span><bdi dir="ltr">{heures(c.duree)}</bdi></span>}
                <span>{c.modules.length} {t(UI.modules)}</span>
                <span>{c.tp} {t(UI.tp)}</span>
              </p>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

export function PageFormation() {
  const { t } = useLang();
  return (
    <div className="page large">
      <header className="page-tete">
        <h1>{t(UI.formationTitre)}</h1>
        <p>{t(UI.formationTexte)}</p>
      </header>
      <GrilleCours />
      <div style={{ marginBlockStart: '3.5rem' }}><Formateur /></div>
      <p className="note">{t(UI.coursNote)}</p>
    </div>
  );
}

export function Formateur() {
  const { t } = useLang();
  return (
    <aside className="formateur">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/idriss-kriouile.jpg" alt="Idriss Kriouile" width={320} height={320} loading="lazy" />
      <div><h2>{t(UI.formateur)}</h2><p>{t(UI.formateurTexte)}</p></div>
    </aside>
  );
}
