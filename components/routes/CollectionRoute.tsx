/**
 * A collection or one of its categories: banner, text, the categories, then its entries in the collection's design
 * family (components/collections).
 */
import type { Json, Route, Site } from '@/lib/snapshot';
import { template } from '@/lib/templates/active';
import { readData } from '@/lib/snapshot';
import { pageHref, text } from '@/lib/content';
import { Banner as DefaultBanner, Rich } from '@/components/parts';
import Entries, { familyContract, familyOf } from '@/components/collections';

export default function CollectionRoute({ route, site, address }: { route: Route; site: Site; address: string }) {
  const data = readData<Json>(route.file, {});
  let root = data;
  if (route.kind === 'category' && data.rootModule?.id) {
    root = readData<Json>(`${site.lang}/collections/${data.rootModule.id}.json`, data);
  }
  const family = familyOf(root.templateLayoutName || data.rootModule?.templateLayoutName);
  const entries: Json[] = route.entries ? readData<Json>(route.entries, {}).results ?? [] : [];
  const rootAddress = site.byId[`collection-${root.id}`];
  const categories: Json[] = Array.isArray(root.subCategories) ? root.subCategories : [];

  const Banner = template.Banner ?? DefaultBanner;
  return (
    <>
      <Banner item={data} />
      <section className={`section collection collection-${family || 'default'}`} data-opens={familyContract(family).opens}>
        <div className="container">
          <Rich html={data.fullDesc} />
          {categories.length > 0 && (
            <nav className="chips" aria-label="Categories">
              {rootAddress && <a href={pageHref(rootAddress)} aria-current={rootAddress === address ? 'page' : undefined}>{text(root.title)}</a>}
              {categories.map((category) => {
                const target = site.byId[`category-${category.id}`];
                return target ? (
                  <a key={category.id} href={pageHref(target)} aria-current={target === address ? 'page' : undefined}>{text(category.title)}</a>
                ) : null;
              })}
            </nav>
          )}
          {entries.length > 0 ? <Entries entries={entries} site={site} kind="entry" family={family} /> : null}
        </div>
      </section>
    </>
  );
}
