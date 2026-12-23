import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Cadre } from '../../components/Cadre';
import { PageApp } from '../../components/Projets';
import { APPS } from '../../lib/site';

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => APPS.map((a) => ({ slug: a.slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const b = APPS.find((x) => x.slug === slug);
  if (!b) return {};
  return { title: `${b.nom} : ${b.ligne.fr.charAt(0).toLowerCase()}${b.ligne.fr.slice(1)}`, description: b.resume.fr, alternates: { canonical: `/projets/${slug}` }, openGraph: { images: [`/apps/${slug}/01-accueil.webp`] } };
}
export default async function Page({ params }: P) {
  const { slug } = await params;
  if (!APPS.some((a) => a.slug === slug)) notFound();
  return <Cadre><PageApp slug={slug} /></Cadre>;
}
