import type { MetadataRoute } from 'next';
import { articles } from './lib/articles';
import { catalog } from './lib/library';
import { APPS, COURS } from './lib/site';
export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', '/projets', '/formation', '/cv', '/articles', '/projects/sallycards', ...APPS.map((a) => `/projets/${a.slug}`), ...COURS.map((c) => `/formation/${c.cle}`), ...catalog.techIndex.map((t) => `/tech/${t.slug}`), ...articles().map((a) => a.href)].map((u) => ({ url: `https://salistar.com${u}` }));
}
