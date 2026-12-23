import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { catalog, getTech } from '../../../lib/library';
import { Cadre } from '../../../components/Cadre';
import { Article } from '../../../components/Article';
import { ArticleRenderer } from '../../../components/ArticleRenderer';

type P = { params: Promise<{ slug: string; article: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => catalog.techIndex.flatMap((t) => t.articles.map((a) => ({ slug: t.slug, article: a.slug })));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug, article } = await params;
  const a = catalog.techIndex.find((t) => t.slug === slug)?.articles.find((x) => x.slug === article);
  return a ? { title: a.title, description: a.subtitle, alternates: { canonical: `/tech/${slug}/${article}` } } : {};
}
export default async function Page({ params }: P) {
  const { slug, article } = await params;
  const tech = await getTech(slug);
  const i = tech?.articles.findIndex((x) => x.slug === article) ?? -1;
  if (!tech || i < 0) notFound();
  const a = tech.articles[i];
  const v = (k: number) => { const x = tech.articles[k]; return x ? { href: `/tech/${slug}/${x.slug}`, titre: x.title } : null; };
  return <Cadre><Article retour={{ href: `/tech/${slug}`, nom: tech.name }} titre={a.title} sousTitre={a.subtitle} avant={v(i - 1)} apres={v(i + 1)}><ArticleRenderer blocks={a.blocks} /></Article></Cadre>;
}
