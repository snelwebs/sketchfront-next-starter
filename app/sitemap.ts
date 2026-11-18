/** sitemap.xml: every address, when SITE_URL says where the site is published. */
import type { MetadataRoute } from 'next';
import { allRoutes } from '@/lib/snapshot';
import { pageHref } from '@/lib/content';
import { siteUrl } from '@/lib/metadata';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  if (!base) return [];
  return Object.values(allRoutes()).flatMap((list) => Object.keys(list).map((address) => ({ url: base + pageHref(address) })));
}
