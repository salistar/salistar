import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Cadre } from '../../components/Cadre';
import { Salle } from '../../components/Salle';
import { COURS } from '../../lib/site';

type P = { params: Promise<{ cle: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => COURS.map((c) => ({ cle: c.cle }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { cle } = await params;
  const c = COURS.find((x) => x.cle === cle);
  return c ? { title: `Formation ${c.titre}`, description: c.sousTitre, alternates: { canonical: `/formation/${cle}` }, openGraph: { images: [`/cours/${cle}.webp`] } } : {};
}
export default async function Page({ params }: P) {
  const { cle } = await params;
  const c = COURS.find((x) => x.cle === cle);
  if (!c) notFound();
  const donnees = {
    '@context': 'https://schema.org', '@type': 'Course', name: c.titre, description: c.sousTitre, inLanguage: 'fr', isAccessibleForFree: true,
    provider: { '@type': 'Person', name: 'Idriss Kriouile', url: 'https://salistar.com' },
  };
  return <Cadre><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(donnees) }} /><Salle cle={cle} /></Cadre>;
}
