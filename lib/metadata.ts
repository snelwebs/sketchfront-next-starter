/** The <head> of a page: title, description, indexing, canonical address, other languages, favicon. */
import type { Metadata } from 'next';
import type { Json, Site } from './snapshot';
import { addressIn, readData } from './snapshot';
import { pageHref, plain, text } from './content';

/** Where the site will be published (SITE_URL), for canonical links and the sitemap; null when not set. */
export function siteUrl(): string | null {
  const url = (process.env.SITE_URL || '').trim().replace(/\/+$/, '');
  return /^https?:\/\//i.test(url) ? url : null;
}

export function pageMetadata(site: Site, address: string): Metadata {
  const route = site.routes[address];
  const data = route ? readData<Json>(route.file, {}) : {};
  const siteName = text(site.settings.siteName) || site.website;
  const title = text(data.metaTitle) || text(data.title);
  const description = plain(data.metaDesc || data.shortDesc || site.settings.siteDescription, 300);
  const base = siteUrl();
  const languages: Record<string, string> = {};
  if (base && site.languages.length > 1) {
    for (const language of site.languages) languages[language.code] = base + pageHref(addressIn(site, address, language.code));
  }
  return {
    // The SEO title as the owner wrote it when it names the website already; else "<title> | <website>".
    title: !title ? siteName : title.toLowerCase().includes(siteName.toLowerCase()) ? title : `${title} | ${siteName}`,
    description: description || undefined,
    robots: site.settings.allowIndexing === false ? { index: false, follow: false } : undefined,
    icons: typeof site.settings.siteFavicon === 'string' && site.settings.siteFavicon ? { icon: site.settings.siteFavicon } : undefined,
    alternates: base ? { canonical: base + pageHref(address), languages: Object.keys(languages).length ? languages : undefined } : undefined,
  };
}
