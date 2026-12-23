'use client';
import Link from 'next/link';
import { useLang } from '../lib/i18n';
import { UI } from '../lib/site';
export function Perdu() {
  const { t } = useLang();
  return <div className="page lecture" style={{ minHeight: '60vh' }}><h1 className="h2" style={{ marginBlockEnd: '1.5rem' }}>{t(UI.introuvable)}</h1><Link className="btn plein" href="/">{t(UI.retourAccueil)}</Link></div>;
}
