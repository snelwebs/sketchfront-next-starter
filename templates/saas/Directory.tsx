import { linkProps } from '@/lib/links';
import { Photo, Rich } from '@/components/parts';
import { fieldHref, image, pageHref, plain, text } from '@/lib/content';
import { readData, type Json, type Site } from '@/lib/snapshot';
import type { CollectionLayoutProps } from '@/lib/templates/types';
import { Icon } from './Icons';
import LibrarySearch, { CategoryToggle } from './LibrarySearch';

/** Decorative connected tools for a directory that has no cover image. */
export function DirectoryArt() {
  return (
    <div className="directory-art" aria-hidden="true">
      <svg viewBox="0 0 360 160" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M44 28h45q20 0 20 20v12q0 20 20 20h102q20 0 20-20V48q0-20 20-20h45"/>
        <path d="M44 132h45q20 0 20-20v-12q0-20 20-20h102q20 0 20 20v12q0 20 20 20h45"/>
        <g fill="currentColor"><circle cx="109" cy="54" r="3"/><circle cx="251" cy="106" r="3"/></g>
      </svg>
      <span><Icon name="mail" /></span>
      <span><Icon name="calendarcheck" /></span>
      <span><Icon name="messagecircle" /></span>
      <span><Icon name="code" /></span>
      <span><Icon name="layers" /></span>
    </div>
  );
}

function Categories({ site, root, categories, address, entries }: CollectionLayoutProps) {
  if (!categories.length) return null;
  const home = site.byId[`collection-${root.id}`];
  const all: Json[] = address === home ? entries : readData<Json>(site.routes[home]?.entries, {}).results ?? [];
  const counts = new Map<string, number>();
  for (const entry of all) {
    const key = String(entry.catId);
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  return (
    <nav className="chips directory-categories" aria-label="Categories">
      <CategoryToggle count={categories.length} />
      {[{ category: root, path: home, depth: 0 }, ...categories].map(({ category, path, depth }) => {
        if (!path || !text(category.title)) return null;
        const icon = category === root ? 'grid' : text(category.icon || readData<Json>(site.routes[path]?.file, {}).icon);
        const count = category === root ? all.length : counts.get(String(category.id));
        return (
          <a key={path} href={pageHref(path)} data-depth={depth || undefined} aria-current={path === address ? 'page' : undefined}>
            <Icon name={icon.replace(/^lucide/i, '') || 'layers'} />
            {text(category.title)}
            {count != null && <span>{count}</span>}
          </a>
        );
      })}
    </nav>
  );
}

function DirectoryCard({ entry, site }: { entry: Json; site: Site }) {
  const title = text(entry.title);
  const subtitle = text(entry.subTitle);
  const category = text(entry.catTitle);
  const initials = title.split(/\s+/).slice(0, 2).map(word => Array.from(word)[0]).join('').toUpperCase();
  const description = plain(entry.shortDesc || entry.fullDesc, 185);
  const fields: Json[] = Array.isArray(entry.customFields) ? entry.customFields : [];
  const links = fields.filter(f => f.visibility === 'card' && text(f.label) && fieldHref(f, site.prefix));
  const address = site.byId[`entry-${entry.id}`] ?? '';
  return (
    <li className="directory-card">
      <div className="directory-name">
        <div className="directory-mark" aria-hidden="true">
          {image(entry) ? <Photo item={entry} /> : initials || <Icon name="layers" />}
        </div>
        <div>
          <h2><a href={pageHref(address)}>{title}<Icon name="arrow" /></a></h2>
          {subtitle && <span>{subtitle}</span>}
        </div>
      </div>
      {description && <p>{description}</p>}
      {(category || links.length > 0) && (
        <div className="directory-meta">
          {category && <span>{category}</span>}
          {links.map((field, i) => (
            <a key={field.slug ?? i} {...linkProps(fieldHref(field, site.prefix))} aria-label={`${text(field.label)} · ${title}`}>
              <Icon name="book" />{text(field.label)}
            </a>
          ))}
        </div>
      )}
    </li>
  );
}

export default function Directory(props: CollectionLayoutProps) {
  const { entries, site, item, root } = props;
  const cards = entries.map(entry => <DirectoryCard key={entry.id} entry={entry} site={site} />);
  const terms = entries.map(entry => [entry.title, entry.catTitle, entry.subTitle, entry.shortDesc || entry.fullDesc]
    .map(value => plain(value)).join(' '));
  const examples = entries.slice(0, 3).map(entry => text(entry.title)).filter(Boolean);
  return (
    <>
      <div className="directory">
        <Categories {...props} />
        {cards.length >= 5 ? (
          <LibrarySearch terms={terms} examples={examples} layout="directory-grid" label={text(root.title)}>
            {cards}
          </LibrarySearch>
        ) : cards.length > 0 && <ul className="directory-grid">{cards}</ul>}
      </div>
      <Rich className="prose directory-copy" html={item.fullDesc} />
    </>
  );
}
