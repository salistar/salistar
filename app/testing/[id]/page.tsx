import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ARTICLES_DETAIL } from '../../lib/content';
import { Cadre } from '../../components/Cadre';
import { FicheTest } from '../../components/Fiche';

type P = { params: Promise<{ id: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => ARTICLES_DETAIL.filter((a) => a.body).map((a) => ({ id: String(a.id) }));
const lire = async (p: P['params']) => { const { id } = await p; return ARTICLES_DETAIL.find((a) => String(a.id) === id); };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const a = await lire(params);
  return a ? { title: a.title.fr, description: a.summary.fr, alternates: { canonical: `/testing/${a.id}` } } : {};
}
export default async function Page({ params }: P) {
  const a = await lire(params);
  if (!a) notFound();
  return <Cadre><FicheTest id={a.id} /></Cadre>;
}
