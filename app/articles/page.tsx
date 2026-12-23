import type { Metadata } from 'next';
import { Cadre } from '../components/Cadre';
import { Biblio } from '../components/Biblio';
import { articles } from '../lib/articles';
export const metadata: Metadata = { title: 'Bibliothèque technique', alternates: { canonical: '/articles' }, description: 'Articles sur les tests automatisés, le CI/CD, Docker, Kubernetes, le cloud, la supervision et l’IA, avec recherche et filtre par thème.' };
export default function Page() { return <Cadre><Biblio lignes={articles()} /></Cadre>; }
