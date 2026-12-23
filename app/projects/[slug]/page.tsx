import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PROJECTS } from '../../lib/content';
import { Cadre } from '../../components/Cadre';
import { FicheProjet } from '../../components/Fiche';

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => PROJECTS.map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const p = PROJECTS.find((x) => x.slug === slug);
  return p ? { title: p.name, description: p.tagline.fr, alternates: { canonical: `/projects/${slug}` } } : {};
}
export default async function Page({ params }: P) {
  const { slug } = await params;
  if (!PROJECTS.some((p) => p.slug === slug)) notFound();
  return <Cadre><FicheProjet slug={slug} /></Cadre>;
}
