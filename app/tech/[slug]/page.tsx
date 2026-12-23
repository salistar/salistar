import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { catalog, findTechMeta, getTech } from '../../lib/library';
import { UI } from '../../lib/site';
import { Cadre } from '../../components/Cadre';
import { Article } from '../../components/Article';
import { Commandes } from '../../components/ArticleRenderer';

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => catalog.techIndex.map((t) => ({ slug: t.slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const m = findTechMeta(slug);
  return m ? { title: `${m.name} : commandes et articles`, description: m.role.slice(0, 155), alternates: { canonical: `/tech/${slug}` } } : {};
}
export default async function Page({ params }: P) {
  const { slug } = await params;
  const tech = await getTech(slug);
  if (!tech) notFound();
  return (
    <Cadre>
      <Article retour={{ href: '/articles', nom: UI.biblio }} titre={tech.name}>
        <div className="texte" lang="fr">
          <p className="chapo">{tech.role}</p>
          <h2>Articles</h2>
          <div className="liste">{tech.articles.map((a) => <Link key={a.slug} href={`/tech/${slug}/${a.slug}`}><b>{a.title}</b><span>{a.subtitle}</span></Link>)}</div>
          <h2>Commandes essentielles</h2>
          <Commandes items={tech.commands} />
        </div>
      </Article>
    </Cadre>
  );
}
