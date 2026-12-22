import { pageHref, text } from '@/lib/content';
import { readData, type Json, type Route, type Site } from '@/lib/snapshot';
import { Icon } from './Icons';

const kinds: Record<string, string> = { 'sub-page': 'page', 'collection-category': 'category' };

/** Entry URLs can be flat even when the CMS has several levels of categories. */
export default function Breadcrumbs({ site, route, address }: { site: Site; route: Route; address: string }) {
  const item = readData<Json>(route.file, {});
  const home = site.prefix || '/';
  const ancestors = new Map<string, string>();
  function add(path: string | undefined, label?: unknown) {
    if (!path || path === address || !site.routes[path] || ancestors.has(path)) return;
    const title = text(label) || text(readData<Json>(site.routes[path].file, {}).title);
    if (title) ancestors.set(path, title);
  }

  add(home);
  if (Array.isArray(item.parents) && item.parents.length) {
    for (const parent of item.parents) {
      add(site.byId[`${kinds[parent.type] ?? parent.type}-${parent.id}`], parent.title);
    }
  } else {
    // Older exports and previews have only route and category references.
    const parts = address.split('/');
    for (let i = 2; i < parts.length; i++) add(parts.slice(0, i).join('/'));
    if (route.page != null) add(site.byId[`page-${route.page}`]);
    const collection = route.collection ?? item.rootModule?.id;
    if (collection != null) add(site.byId[`collection-${collection}`]);
    if (item.catId != null) add(site.byId[`category-${item.catId}`], item.catTitle);
  }

  const title = text(item.title);
  if (!ancestors.size && !title) return null;
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <ol className="container">
        {Array.from(ancestors, ([path, label]) => (
          <li key={path}>
            <a href={pageHref(path)}>{path === home && <Icon name="home" />}{label}</a>
          </li>
        ))}
        {title && <li aria-current="page">{title}</li>}
      </ol>
    </nav>
  );
}
