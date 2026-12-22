import { pageHref, plain, text } from '@/lib/content';
import { readData, type Json, type Site } from '@/lib/snapshot';
import type { MenuItem, MenuProps } from '@/lib/templates/types';
import Diagram from './Diagram';
import { Icon } from './Icons';
import MenuList from './MenuList';

type Destination = MenuItem & { description: string; icon: string };
const fallbackIcons = ['zap', 'code', 'layers', 'hosting', 'book', 'layout', 'workflow'];

function describe(item: Json) {
  const copy = plain(item.shortDesc) || plain(item.subTitle) || plain(item.metaDesc);
  return copy.length > 120 ? plain(copy.split(' (')[0], 120) : copy;
}

function category(item: MenuItem, site: Site): Destination {
  const route = site.routes[item.address];
  const data = readData<Json>(route.file, {});
  let description = describe(data);
  if (!description && route.entries) {
    const entries: Json[] = readData<Json>(route.entries, {}).results ?? [];
    const titles = entries.map(entry => text(entry.title)).filter(title => title && title !== item.title);
    description = plain([...new Set(titles)].slice(0, 2).join(' · '), 90);
  }
  return { ...item, description, icon: text(data.icon) };
}

// For collections without menu children, preview published entries in CMS order,
// taking one per topic. Only link to entries with their own exported page.
function highlights(item: MenuItem, site: Site): Destination[] {
  const route = site.routes[item.address];
  const entries: Json[] = readData<Json>(route.entries, {}).results ?? [];
  const seen = new Set<string>();
  const links: Destination[] = [];
  for (const entry of entries) {
    const address = site.byId[`entry-${entry.id}`];
    const title = text(entry.title);
    const topic = site.byId[`category-${entry.catId}`];
    if (!address || !title || entry.showInNavigation === 'no' || seen.has(topic || address)) continue;
    seen.add(topic || address);
    const icon = text(entry.icon) || text(readData<Json>(site.routes[topic]?.file, {}).icon);
    links.push({ title, address, description: describe(entry), icon, children: [] });
    if (links.length === 6) break;
  }
  return links;
}

// Collection categories remain discoverable here even when omitted from the flat navigation.
function collectionCategories(list: unknown, site: Site): Destination[] {
  if (!Array.isArray(list)) return [];
  return list.flatMap((item: Json) => {
    const address = site.byId[`category-${item.id}`];
    if (!address || !text(item.title)) return [];
    return [category({ title: text(item.title), address,
      children: collectionCategories(item.subMenu, site) }, site)];
  });
}

function link(item: MenuItem, current: string) {
  return { href: pageHref(item.address), 'aria-current': item.address === current ? 'page' as const : undefined };
}

function SubLinks({ items, current }: Pick<MenuProps, 'items' | 'current'>) {
  if (!items.length) return null;
  return (
    <ul className="mega-sub">
      {items.map(item => (
        <li key={item.address}>
          <a {...link(item, current)}>{item.title}</a>
          <SubLinks items={item.children} current={current} />
        </li>
      ))}
    </ul>
  );
}

export default function MegaMenu({ items, current, site }: MenuProps) {
  return (
    <MenuList>
      {items.map(item => {
        const route = site.routes[item.address];
        const data = readData<Json>(route.file, {});
        const layout = String(data.templateLayoutName || '').toLowerCase();
        const preview = route.kind === 'collection' && /^(docs|tutorials?|directory)(style\d+)?$/.test(layout);
        const categories = preview ? collectionCategories(data.subCategories, site) : [];
        const links = categories.length ? categories
          : item.children.length ? item.children.map(child => category(child, site))
          : preview ? highlights(item, site) : [];
        if (!links.length) return <li key={item.address}><a {...link(item, current)}>{item.title}</a></li>;

        const summary = plain(data.shortDesc);
        const intro = summary && summary.length <= 120 ? summary : plain(data.subTitle, 120) || describe(data);
        const active = item.address === current || current.startsWith(item.address + '/');
        return (
          <li key={item.address}>
            <details name="main-menu">
              <summary className={active ? 'is-current' : undefined}>{item.title}</summary>
              <div className="mega-panel">
                <a className="mega-intro" {...link(item, current)}>
                  <span className="mega-heading">{item.title}<Icon name="arrow" /></span>
                  {intro && <span>{intro}</span>}
                  <span className="canvas"><Diagram motif={layout.startsWith('directory') ? 2 : layout === 'docsstyle2' ? 1 : 0} /></span>
                </a>
                <ul className="mega-grid">
                  {links.map((child, index) => (
                    <li key={child.address}>
                      <a className="mega-link" {...link(child, current)}>
                        <span className="mega-icon">
                          <Icon name={child.icon.replace(/^lucide/i, '') || fallbackIcons[index % fallbackIcons.length]} />
                        </span>
                        <span>
                          <strong>{child.title}</strong>
                          {child.description && <span className="mega-desc">{child.description}</span>}
                        </span>
                      </a>
                      <SubLinks items={child.children} current={current} />
                    </li>
                  ))}
                </ul>
              </div>
            </details>
          </li>
        );
      })}
    </MenuList>
  );
}
