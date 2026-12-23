import type { Metadata } from 'next';
import { Cadre } from '../components/Cadre';
import { Cv } from '../components/Cv';
export const metadata: Metadata = { title: 'CV, Ingénieur QA Senior', alternates: { canonical: '/cv' }, description: 'CV d’Idriss Kriouile en français, anglais et arabe : automatisation des tests, API, charge et qualité en CI/CD en banque, monétique, ERP et retail.' };
export default function Page() { return <Cadre><Cv /></Cadre>; }
