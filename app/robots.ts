/** robots.txt: follows the website's setting "Allow search engines" (settings.allowIndexing). */
import type { MetadataRoute } from 'next';
import { getSite } from '@/lib/snapshot';
import { siteUrl } from '@/lib/metadata';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  const allow = getSite().settings.allowIndexing !== false;
  const base = siteUrl();
  return {
    rules: allow ? { userAgent: '*', allow: '/' } : { userAgent: '*', disallow: '/' },
    sitemap: allow && base ? `${base}/sitemap.xml` : undefined,
  };
}
