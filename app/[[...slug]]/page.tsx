/**
 * Every web address of the website, in every language (snapshot/routes.json): "/", "/about", "/blog/my-post",
 * "/nl/over-ons". Each is built once, as a static page (out/<address>/index.html).
 */
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { allRoutes, findRoute, getSite, hasSnapshot } from '@/lib/snapshot';
import { pageMetadata } from '@/lib/metadata';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import RouteView from '@/components/routes';

type Props = { params: Promise<{ slug?: string[] }> };

export const dynamicParams = false;

export function generateStaticParams(): { slug: string[] }[] {
  const addresses = new Set<string>(['/']);
  for (const list of Object.values(allRoutes())) for (const address of Object.keys(list)) addresses.add(address);
  return [...addresses].map((address) => ({ slug: address.split('/').filter(Boolean) }));
}

const addressOf = (slug?: string[]) => `/${(slug ?? []).map(decodeURIComponent).join('/')}`;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const address = addressOf((await params).slug);
  const found = findRoute(address);
  return found ? pageMetadata(getSite(found.lang), address) : {};
}

export default async function Page({ params }: Props) {
  const address = addressOf((await params).slug);
  if (!hasSnapshot()) return <NoContent />;
  const found = findRoute(address);
  if (!found) notFound();
  const site = getSite(found.lang);
  return (
    <div lang={site.lang}>
      <a className="skip" href="#main">Skip to content</a>
      <Nav site={site} current={address} />
      <main id="main"><RouteView route={found.route} site={site} address={address} /></main>
      <Footer site={site} />
    </div>
  );
}

/** Before the first fetch: how to get the content. */
function NoContent() {
  return (
    <main className="container notice">
      <h1>No content yet</h1>
      <p>Run <code>npm run fetch</code> (with <code>SKETCHFRONT_SITE</code> set), or copy the <code>api/</code> folder of the website download to <code>snapshot/</code>. Then build again.</p>
    </main>
  );
}
