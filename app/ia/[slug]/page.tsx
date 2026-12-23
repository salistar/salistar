import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { catalog, getAi } from '../../lib/library';
import { UI } from '../../lib/site';
import { Cadre } from '../../components/Cadre';
import { Article } from '../../components/Article';
import { ArticleRenderer } from '../../components/ArticleRenderer';

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => catalog.ai.map((a) => ({ slug: a.slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const a = catalog.ai.find((x) => x.slug === slug);
  return a ? { title: a.title, description: a.subtitle, alternates: { canonical: `/ia/${slug}` } } : {};
}
export default async function Page({ params }: P) {
  const { slug } = await params;
  const a = await getAi(slug);
  if (!a) notFound();
  const i = catalog.ai.findIndex((x) => x.slug === slug);
  const v = (k: number) => { const x = catalog.ai[k]; return x ? { href: `/ia/${x.slug}`, titre: x.title } : null; };
  return <Cadre><Article retour={{ href: '/articles', nom: UI.biblio }} titre={a.title} sousTitre={a.subtitle} avant={v(i - 1)} apres={v(i + 1)}><ArticleRenderer blocks={a.blocks} /></Article></Cadre>;
}
