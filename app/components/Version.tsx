'use client';
/** Choix entre les versions d'une vidéo. Le choix est gardé pour les autres vidéos. */
import { useCallback, useEffect, useState } from 'react';
import { useLang } from '../lib/i18n';
import { UI } from '../lib/site';

export type V = 1 | 2 | 3;
const TEXTES = { 1: [UI.version1, UI.version1Texte], 2: [UI.version2, UI.version2Texte], 3: [UI.version3, UI.version3Texte] } as const;
export function useVersion(): [V, (v: V) => void] {
  const [v, setV] = useState<V>(2);
  useEffect(() => { try { const x = Number(localStorage.getItem('version-video')); if (x === 1 || x === 3) setV(x); } catch {} }, []);
  const changer = useCallback((x: V) => { setV(x); try { localStorage.setItem('version-video', String(x)); } catch {} }, []);
  return [v, changer];
}
export function ChoixVersion({ v, choisir, moi }: { v: V; choisir: (v: V) => void; moi: boolean }) {
  const { t } = useLang();
  return (
    <fieldset className="versions">
      <legend>{t(UI.version)}</legend>
      {((moi ? [2, 3, 1] : [2, 1]) as V[]).map((x) => (
        <label key={x}>
          <input type="radio" name="version" checked={v === x} onChange={() => choisir(x)} />
          <span><b>{t(TEXTES[x][0])}</b><small>{t(TEXTES[x][1])}</small></span>
        </label>
      ))}
    </fieldset>
  );
}
