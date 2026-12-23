import type { Metadata } from 'next';
import { Cadre } from './components/Cadre';
import { Perdu } from './components/Perdu';
export const metadata: Metadata = { title: 'Page introuvable' };
export default function Page() { return <Cadre><Perdu /></Cadre>; }
