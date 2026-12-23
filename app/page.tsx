import type { Metadata } from 'next';
import { Cadre } from './components/Cadre';
import { Accueil } from './components/Accueil';
import { articles } from './lib/articles';
import { catalog } from './lib/library';

export const metadata: Metadata = { alternates: { canonical: '/' } };
const CHOIX = ['playwright', 'cypress', 'selenium', 'robot-framework', 'jmeter', 'postman', 'jenkins', 'gitlab-ci', 'github-actions', 'docker', 'kubernetes', 'sonarqube'];

export default function Page() {
  const technos = CHOIX.map((s) => catalog.techIndex.find((t) => t.slug === s)).filter((t) => t !== undefined).map((t) => ({ slug: t.slug, nom: t.name }));
  const personne = {
    '@context': 'https://schema.org', '@type': 'Person', name: 'Idriss Kriouile', url: 'https://salistar.com', image: 'https://salistar.com/idriss-kriouile.jpg',
    jobTitle: 'Tech Lead Automation & QA', worksFor: { '@type': 'Organization', name: 'ALTEN' }, sameAs: ['https://www.linkedin.com/in/idriss-kriouile', 'https://github.com/salistar'],
  };
  return (
    <Cadre>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personne) }} />
      <Accueil articles={articles().length} technos={technos} />
    </Cadre>
  );
}
