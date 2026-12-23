import type { Metadata } from 'next';
import { Cadre } from '../components/Cadre';
import { PageFormation } from '../components/Cours';

export const metadata: Metadata = {
  title: 'Six formations QA gratuites en vidéo', alternates: { canonical: '/formation' },
  description: 'ISTQB, QA, Playwright, Selenium, Robot Framework et Cypress : environ deux heures de vidéo par cours, travaux pratiques corrigés et support PDF.',
};
export default function Page() { return <Cadre><PageFormation /></Cadre>; }
