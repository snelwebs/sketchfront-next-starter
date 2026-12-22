import { linkProps } from '@/lib/links';
import type { ReactNode } from 'react';
import { defaultLanguage, getSite } from '@/lib/snapshot';
import { appearanceScript } from '@/lib/appearance';
import Theme from '@/components/Theme';
import { palette, template } from '@/lib/templates/active';
import './globals.css';
import '@/components/templates/professional.css';
import '@sketchfront/template-styles';

/** The page frame: the website's language, its colours and fonts. Every page renders its menu, content and footer. */
export default function RootLayout({ children }: { children: ReactNode }) {
  const site = getSite();
  const colorScheme = { ...site.settings.colorScheme, ...palette };
  const background = colorScheme.baseBackground === 'dark' ? 'dark' : 'light';
  return (
    <html
      lang={defaultLanguage()}
      data-template={template.id}
      data-professional={template.professionalStyles ? "" : undefined}
      data-site-background={background}
      data-background={background}
      suppressHydrationWarning={template.appearanceControl}
    >
      <head>
        {template.appearanceControl && <script dangerouslySetInnerHTML={{ __html: appearanceScript }} />}
        <Theme settings={{ ...site.settings, colorScheme }} />
      </head>
      <body>
        {children}
        {/* The owner is on the free trial: "Built with Sketchfront" (settings.showBadge; goes at the next build after they choose a plan). */}
        {site.settings.showBadge && <a className="sf-badge" {...linkProps('https://sketchfront.io/?ref=badge')}>Built with Sketchfront</a>}
      </body>
    </html>
  );
}
