import type { ReactNode } from 'react';
import { defaultLanguage, getSite } from '@/lib/snapshot';
import Theme from '@/components/Theme';
import './globals.css';

/** The page frame: the website's language, its colours and fonts. Every page renders its menu, content and footer. */
export default function RootLayout({ children }: { children: ReactNode }) {
  const site = getSite();
  return (
    <html lang={defaultLanguage()} data-background={site.settings.colorScheme?.baseBackground === 'dark' ? 'dark' : 'light'}>
      <head>
        <Theme settings={site.settings} />
      </head>
      <body>
        {children}
        {/* The owner is on the free trial: "Built with Sketchfront" (settings.showBadge; goes at the next build after they choose a plan). */}
        {site.settings.showBadge && <a className="sf-badge" href="https://sketchfront.io/?ref=badge" rel="noopener">Built with Sketchfront</a>}
      </body>
    </html>
  );
}
