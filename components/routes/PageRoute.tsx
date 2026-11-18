/**
 * A page: its sections in order. The page layout's contract (templateLayoutName in ./contracts.json "pages", else
 * "default") says how the page's own entries are shown (cards after the sections, or a list of their titles before
 * them; never left out) and whether its sub-pages are shown as cards. A page whose first section is not a header gets
 * a title banner (not the home page). docs/TEMPLATE_GUIDE.md, section 4.
 */
import type { Json, Route, Site } from '@/lib/snapshot';
import { readData } from '@/lib/snapshot';
import { pageHref, plain, shown, text } from '@/lib/content';
import { Banner, Photo, Rich } from '@/components/parts';
import Section from '@/components/sections';
import Entries from '@/components/collections';
import contracts from './contracts.json';

type PageContract = { entries: 'cards' | 'list'; subPages: 'cards' | 'none'; sectionNav?: boolean };
const PAGES = contracts.pages as unknown as Record<string, PageContract>;

export default function PageRoute({ route, site, address }: { route: Route; site: Site; address: string }) {
  const page = readData<Json>(route.file, {});
  const sections = shown(readData<Json[]>(route.sections, []));
  const layout = String(page.templateLayoutName ?? '');
  const isHome = address === (site.prefix || '/');
  const entries = route.entries ? readData<Json>(route.entries, {}).results ?? [] : [];
  const contract = PAGES[layout] ?? PAGES.default;
  const asCards = contract.entries === 'cards';
  const subPages = contract.subPages === 'cards' ? childPages(site, address) : [];

  return (
    <>
      <template data-page-contract={layout || 'default'} data-entries={contract.entries} data-sub-pages={contract.subPages} />
      {!isHome && sections[0]?.subsectionType !== 'headers' && <Banner item={page} />}
      {entries.length > 0 && !asCards && (
        <section className="section entry-nav-section">
          <div className="container">
            <nav className="entry-nav" aria-label={text(page.title)}>
              <ul>
                {entries.map((entry: Json) => (
                  <li key={entry.id}><a href={pageHref(site.byId[`page-entry-${entry.id}`] ?? '')}>{text(entry.title)}</a></li>
                ))}
              </ul>
            </nav>
          </div>
        </section>
      )}
      {text(page.fullDesc) && (
        <section className="section"><div className="container narrow"><Rich html={page.fullDesc} /></div></section>
      )}
      {sections.map((section) => <Section key={section.id} section={section} site={site} />)}
      {entries.length > 0 && asCards && (
        <section className="section"><div className="container"><Entries entries={entries} site={site} kind="page-entry" /></div></section>
      )}
      {subPages.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="grid cards">
              {subPages.map(({ address: child, data }) => (
                <a key={child} className="card link-card" href={pageHref(child)}>
                  <Photo item={data} />
                  <div className="card-body">
                    <h3>{text(data.title)}</h3>
                    {plain(data.shortDesc) && <p>{plain(data.shortDesc, 160)}</p>}
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

/** The pages one level under an address. */
function childPages(site: Site, address: string): { address: string; data: Json }[] {
  const base = `${address.replace(/\/$/, '')}/`;
  return Object.entries(site.routes)
    .filter(([child, route]) => route.kind === 'page' && child.startsWith(base) && !child.slice(base.length).includes('/'))
    .map(([child, route]) => ({ address: child, data: readData<Json>(route.file, {}) }));
}
