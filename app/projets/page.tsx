import type { Metadata } from 'next';
import { Cadre } from '../components/Cadre';
import { PageProjets } from '../components/Projets';

export const metadata: Metadata = {
  title: 'Projets : cinq outils QA et mes autres produits', alternates: { canonical: '/projets' },
  description: 'StoryTest, TestShift, PickTest, SelectorFix et QA Mensuel : cinq outils QA en ligne, avec vidéo et captures. Et les autres produits de SallyStar.',
};
export default function Page() { return <Cadre><PageProjets /></Cadre>; }
