'use client';
/** Choix entre les deux versions d'une vidéo. Le choix est gardé pour les autres vidéos. */
import { useCallback, useEffect, useState } from 'react';
import { useLang } from '../lib/i18n';
import { UI } from '../lib/site';

export type V = 1 | 2;
export function useVersion(): [V, (v: V) => void] {
  const [v, setV] = useState<V>(2);
  useEffect(() => { try { if (localStorage.getItem('version-video') === '1') setV(1); } catch {} }, []);
  const changer = useCallback((x: V) => { setV(x); try { localStorage.setItem('version-video', String(x)); } catch {} }, []);
  return [v, changer];
}
export function ChoixVersion({ v, choisir }: { v: V; choisir: (v: V) => void }) {
  const { t } = useLang();
  return (
    <fieldset className="versions">
      <legend>{t(UI.version)}</legend>
      {([2, 1] as V[]).map((x) => (
        <label key={x}>
          <input type="radio" name="version" checked={v === x} onChange={() => choisir(x)} />
          <span><b>{t(x === 2 ? UI.version2 : UI.version1)}</b><small>{t(x === 2 ? UI.version2Texte : UI.version1Texte)}</small></span>
        </label>
      ))}
    </fieldset>
  );
}
