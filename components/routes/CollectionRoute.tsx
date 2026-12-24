/**
 * A collection or one of its categories: banner, text, the categories, then its entries in the collection's design
 * family (components/collections).
 */
import type { Json, Route, Site } from '@/lib/snapshot';
import { template } from '@/lib/templates/active';
import type { CollectionLayoutProps } from '@/lib/templates/types';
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
  const layout = String(root.templateLayoutName || data.rootModule?.templateLayoutName || '').toLowerCase();
  const family = familyOf(layout);
  const { opens } = familyContract(family);
  const entries: Json[] = route.entries ? readData<Json>(route.entries, {}).results ?? [] : [];
  const categories = categoryLinks(root, data, site, address);

  const Banner = template.Banner ?? DefaultBanner;
  const Layout = (opens === 'page' ? template.collectionLayouts?.[family] : undefined) ?? CollectionBody;
  return (
    <>
      <Banner item={data} />
      <section className={`section collection collection-${family || 'default'}`} data-layout={layout} data-opens={opens}>
        <div className="container">
          <Layout item={data} {...{ site, address, root, categories, entries, family, layout }} />
        </div>
      </section>
    </>
  );
}

/** Expand only the active branch so every level can reach its children and siblings. */
function categoryLinks(root: Json, item: Json, site: Site, address: string) {
  const parents: Json[] = Array.isArray(item.parents) ? item.parents : [];
  const active = new Set(parents.filter(p => p.type === 'collection-category').map(p => String(p.id)));
  const links: CollectionLayoutProps['categories'] = [];
  function visit(list: unknown, depth: number) {
    if (!Array.isArray(list)) return;
    for (const category of list) {
      const path = site.byId[`category-${category.id}`];
      if (!path || !text(category.title)) continue;
      links.push({ category, path, depth });
      if (path === address || active.has(String(category.id)) || address.startsWith(path + '/')) {
        visit(category.subMenu, depth + 1);
      }
    }
  }
  visit(root.subCategories, 0);
  return links;
}

function CollectionBody({ item, root, categories, site, address, entries, family, layout }: CollectionLayoutProps) {
  const rootAddress = site.byId[`collection-${root.id}`];
  const CategoryToggle = template.CategoryToggle;
  return (
    <>
      <Rich html={item.fullDesc} />
      {categories.length > 0 && (
        <nav className="chips" aria-label="Categories">
          {CategoryToggle && <CategoryToggle count={categories.length} />}
          {family !== 'faq' && rootAddress && (
            <a href={pageHref(rootAddress)} aria-current={rootAddress === address ? 'page' : undefined}>{text(root.title)}</a>
          )}
          {categories.map(({ category, path, depth }) => (
            <a key={path} href={pageHref(path)} data-depth={depth || undefined} aria-current={path === address ? 'page' : undefined}>
              {text(category.title)}
            </a>
          ))}
        </nav>
      )}
      {entries.length > 0 && <Entries entries={entries} site={site} kind="entry" family={family} layout={layout} />}
    </>
  );
}
