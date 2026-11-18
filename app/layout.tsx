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
      <body>{children}</body>
    </html>
  );
}
