import type { ReactNode } from 'react';
import { defaultLanguage, getSite } from '@/lib/snapshot';
import Theme from '@/components/Theme';
import { palette, template } from '@/lib/templates/active';
import './globals.css';
import '@/components/templates/professional.css';
import '@sketchfront/template-styles';

/** The page frame: the website's language, its colours and fonts. Every page renders its menu, content and footer. */
export default function RootLayout({ children }: { children: ReactNode }) {
  const site = getSite();
  const colorScheme = { ...site.settings.colorScheme, ...palette };
  return (
    <html lang={defaultLanguage()} data-template={template.id} data-professional={template.professionalStyles ? "" : undefined} data-background={colorScheme.baseBackground === 'dark' ? 'dark' : 'light'}>
      <head>
        <Theme settings={{ ...site.settings, colorScheme }} />
      </head>
      <body>
        {children}
        {/* The owner is on the free trial: "Built with Sketchfront" (settings.showBadge; goes at the next build after they choose a plan). */}
        {site.settings.showBadge && <a className="sf-badge" href="https://sketchfront.io/?ref=badge" rel="noopener">Built with Sketchfront</a>}
      </body>
    </html>
  );
}
