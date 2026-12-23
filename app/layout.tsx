import type { Metadata, Viewport } from 'next';
import './globals.css';
import { LanguageProvider } from './lib/i18n';

const titre = 'Idriss Kriouile, Ingénieur QA Senior et Tech Lead Automation';
const description =
  'Automatisation des tests, API, charge et qualité en CI/CD. Cinq outils QA en ligne et six formations gratuites en vidéo : ISTQB, QA, Playwright, Selenium, Robot Framework et Cypress.';

export const metadata: Metadata = {
  metadataBase: new URL('https://salistar.com'),
  title: { default: titre, template: '%s | Idriss Kriouile' },
  description,
  authors: [{ name: 'Idriss Kriouile', url: 'https://salistar.com' }],
  creator: 'Idriss Kriouile',
  openGraph: { title: titre, description, siteName: 'Idriss Kriouile', type: 'website', locale: 'fr_FR', images: [{ url: '/partage.jpg', width: 1200, height: 630, alt: titre }] },
  twitter: { card: 'summary_large_image', title: titre, description, images: ['/partage.jpg'] },
  robots: { index: true, follow: true },
  icons: { icon: '/favicon.svg' },
};
export const viewport: Viewport = { themeColor: '#0b1530', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" dir="ltr" suppressHydrationWarning>
      <body><LanguageProvider>{children}</LanguageProvider></body>
    </html>
  );
}
