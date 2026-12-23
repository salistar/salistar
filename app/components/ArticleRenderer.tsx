/** Affiche les blocs d'un article (chapô, titres, texte, listes, code, commandes). */
import type { Block } from '../lib/library';

export function Commandes({ items }: { items: { cmd: string; desc: string }[] }) {
  return <ul className="commandes">{items.map((it, j) => <li key={j}><code>{it.cmd}</code><span>{it.desc}</span></li>)}</ul>;
}
export function ArticleRenderer({ blocks }: { blocks: Block[] }) {
  const out: React.ReactNode[] = [];
  let puces: string[] = [];
  const vider = (k: string) => {
    if (puces.length) out.push(<ul key={k} className="puces">{puces.map((t, i) => <li key={i}>{t}</li>)}</ul>);
    puces = [];
  };
  blocks.forEach((b, i) => {
    if (b.type === 'li') return void puces.push(b.text);
    vider(`u${i}`);
    if (b.type === 'lead') out.push(<p key={i} className="chapo">{b.text}</p>);
    else if (b.type === 'h2') out.push(<h2 key={i}>{b.text}</h2>);
    else if (b.type === 'p') out.push(<p key={i}>{b.text}</p>);
    else if (b.type === 'code') out.push(<pre key={i} className="bloc-code" tabIndex={0}><code>{b.lines.join('\n')}</code></pre>);
    else if (b.type === 'cmds') out.push(<Commandes key={i} items={b.items} />);
  });
  vider('fin');
  return <div className="texte" lang="fr">{out}</div>;
}
