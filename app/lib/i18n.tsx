'use client';
/** Langue du site (FR, EN, AR), mémorisée dans le navigateur. L'arabe passe en RTL. */
import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { Lang } from './library';
import type { T } from './site';

interface Ctx { lang: Lang; dir: 'ltr' | 'rtl'; setLang: (l: Lang) => void; t: (x: T) => string }
const LangContext = createContext<Ctx>({ lang: 'fr', dir: 'ltr', setLang: () => {}, t: (x) => x.fr });
export const LANGS: { code: Lang; label: string; nom: string }[] = [
  { code: 'fr', label: 'FR', nom: 'Français' },
  { code: 'en', label: 'EN', nom: 'English' },
  { code: 'ar', label: 'ع', nom: 'العربية' },
];

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>('fr');
  useEffect(() => {
    try {
      const q = new URLSearchParams(location.search).get('lang') ?? localStorage.getItem('salistar-lang');
      if (q === 'fr' || q === 'en' || q === 'ar') setLangState(q);
    } catch {}
  }, []);
  const dir = lang === 'ar' ? 'rtl' : 'ltr';
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang, dir]);
  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try { localStorage.setItem('salistar-lang', l); } catch {}
  }, []);
  const t = useCallback((x: T) => x[lang] || x.fr, [lang]);
  return <LangContext.Provider value={{ lang, dir, setLang, t }}>{children}</LangContext.Provider>;
}
export const useLang = () => useContext(LangContext);
