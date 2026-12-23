import { catalog } from './library';
import { ARTICLES_DETAIL } from './content';
import type { Ligne } from '../components/Biblio';

/** Les catégories du catalogue servent de clés : seul leur affichage est corrigé ici. */
const NOMS: Record<string, string> = { 'Securite DevSecOps': 'Sécurité', 'Tests automatises': 'Tests automatisés', 'Monitoring / Observ.': 'Supervision', 'IaC & Config': 'Infrastructure as code', 'Langages / Scripting': 'Langages et scripts' };
export const nomTheme = (c: string) => NOMS[c] ?? c;

export function articles(): Ligne[] {
  const tests = ARTICLES_DETAIL.filter((a) => a.body).map((a) => ({ href: `/testing/${a.id}`, titre: a.title.fr, sous: a.summary.fr, theme: 'Tests automatisés', outil: 'Méthode de test' }));
  const tech = catalog.techIndex.flatMap((t) => t.articles.map((a) => ({ href: `/tech/${t.slug}/${a.slug}`, titre: a.title, sous: a.subtitle, theme: nomTheme(t.category), outil: t.name })));
  const ia = catalog.ai.map((a) => ({ href: `/ia/${a.slug}`, titre: a.title, sous: a.subtitle, theme: 'IA', outil: 'IA' }));
  const estTest = (l: Ligne) => l.theme === 'Tests automatisés';
  return [...tests, ...tech.filter(estTest), ...tech.filter((l) => !estTest(l)), ...ia];
}
