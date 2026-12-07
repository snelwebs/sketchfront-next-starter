/**
 * A page: its sections in order. The page layout's contract (templateLayoutName in ./contracts.json "pages", else
 * "default") says how the page's own entries are shown (cards after the sections, or a list of their titles before
 * them; never left out) and whether its sub-pages are shown as cards. A page whose first section is not a header gets
 * a title banner (not the home page). docs/TEMPLATE_GUIDE.md, section 4.
 */
import type { Json, Route, Site } from '@/lib/snapshot';
import { template } from '@/lib/templates/active';
import { readData } from '@/lib/snapshot';
import { pageHref, plain, shown, text } from '@/lib/content';
import { Banner as DefaultBanner, Photo, Rich } from '@/components/parts';
import Section, { chooseSection } from '@/components/sections';
import Entries, { Faq } from '@/components/collections';
import contracts from './contracts.json';

type PageContract = { entries: 'cards' | 'list'; subPages: 'cards' | 'none'; sectionNav?: 'left' | 'right' | 'chapters' };
const PAGES = contracts.pages as unknown as Record<string, PageContract>;

export default function PageRoute({ route, site, address }: { route: Route; site: Site; address: string }) {
  const page = readData<Json>(route.file, {});
  const sections = shown(readData<Json[]>(route.sections, []));
  const layout = String(page.templateLayoutName ?? '');
  const isHome = address === (site.prefix || '/');
  const entries = route.entries ? readData<Json>(route.entries, {}).results ?? [] : [];
  const contract = PAGES[layout] ?? PAGES.default;
  // A dedicated FAQ uses its page entries as questions. An FAQ appended to another page keeps that page's entry layout.
  const primarySection = sections.find(({ subsectionType }) => subsectionType !== 'headers' && subsectionType !== 'cta');
  const inlineFaq = entries.length > 0 && primarySection?.subsectionType === 'faq';
  const asCards = contract.entries === 'cards';
  const subPages = contract.subPages === 'cards' ? childPages(site, address) : [];

  const Banner = template.Banner ?? DefaultBanner;
  return (
    <>
      <template data-page-contract={layout || 'default'} data-entries={inlineFaq ? 'inline' : contract.entries} data-sub-pages={contract.subPages} data-section-nav={contract.sectionNav ?? 'none'} />
      {!isHome && sections[0]?.subsectionType !== 'headers' && <Banner item={page} />}
      {entries.length > 0 && !inlineFaq && !asCards && (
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
      <SectionsWithNav sections={sections} site={site} nav={contract.sectionNav} label={text(page.title) || text(site.settings.siteName)} />
      {inlineFaq && (
        <section className="section" aria-label={text(page.title) || undefined}>
          <div className="container"><Faq entries={entries} site={site} kind="page-entry" /></div>
        </section>
      )}
      {entries.length > 0 && !inlineFaq && asCards && (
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

/**
 * The sections, with the page layout's section navigation when its contract has one (left, right, chapters): every
 * shown section with a title, linking to it. Without one (or with fewer than two to list), the sections alone.
 */
function SectionsWithNav({ sections, site, nav, label }: { sections: Json[]; site: Site; nav?: 'left' | 'right' | 'chapters'; label: string }) {
  const listed = nav ? sections.filter((section) => text(section.title) && chooseSection(section).show) : [];
  if (listed.length < 2) return <>{sections.map((section) => <Section key={section.id} section={section} site={site} />)}</>;
  return (
    <div className={`v-with-nav v-with-nav-${nav}`}>
      <aside className="v-section-nav">
        <nav aria-label={label}>
          <ol>
            {listed.map((section, i) => (
              <li key={section.id}>
                <a href={`#section-${section.id}`}>
                  {nav === 'chapters' && <span className="v-chapter" aria-hidden="true">{i + 1}</span>}
                  <span>{text(section.title)}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </aside>
      <div className="v-with-nav-main">{sections.map((section) => <Section key={section.id} section={section} site={site} />)}</div>
    </div>
  );
}
