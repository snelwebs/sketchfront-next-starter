/**
 * The small building blocks every section, page and entry uses. All texts come from the website's content; a block
 * with nothing to show renders nothing.
 */
import { externalLinks, linkProps } from '@/lib/links';
import type { CSSProperties } from 'react';
import type { Json, Site } from '@/lib/snapshot';
import { href, image, plain, safeHtml, text } from '@/lib/content';

/** A section's heading: eyebrow (subTitle), title, lead (shortDesc). */
export function Heading({ item, level = 2, center = false }: { item: Json; level?: 1 | 2; center?: boolean }) {
  const title = text(item.title);
  const sub = text(item.subTitle);
  const lead = plain(item.shortDesc);
  if (!title && !sub && !lead) return null;
  const Title = level === 1 ? 'h1' : 'h2';
  return (
    <header className={`section-head${center ? ' center' : ''}`}>
      {sub && <p className="eyebrow">{sub}</p>}
      {title && <Title>{title}</Title>}
      {lead && <p className="lead">{lead}</p>}
    </header>
  );
}

/** The owner's formatted text (descriptions), as the website shows it. */
export function Rich({ html, className = 'prose' }: { html: unknown; className?: string }) {
  const safe = externalLinks(safeHtml(html));
  return safe ? <div className={className} dangerouslySetInnerHTML={{ __html: safe }} /> : null;
}

/** Buttons (linkGroups), in their order: the first is the main one. */
export function Buttons({ groups, site, className = '' }: { groups: unknown; site: Site; className?: string }) {
  const links = Object.values((groups ?? {}) as Record<string, Json>)
    .map((link) => ({ title: text(link?.linkTitle), url: String(link?.linkUrl ?? '').trim() }))
    .filter((link) => link.title && link.url);
  if (!links.length) return null;
  return (
    <div className={`buttons ${className}`.trim()}>
      {links.map((link, i) => {
        const target = href(link.url, site.prefix);
        return (
          <a key={i} className={`btn ${i === 0 ? 'btn-primary' : 'btn-secondary'}`} {...linkProps(target)}>
            {link.title}
          </a>
        );
      })}
    </div>
  );
}

/** Text lists (textGroups): label and value rows (contact details, facts). */
export function Facts({ groups }: { groups: unknown }) {
  const rows = Object.values((groups ?? {}) as Record<string, Json>)
    .map((row) => ({ title: text(row?.title), value: text(row?.value) }))
    .filter((row) => row.value);
  if (!rows.length) return null;
  return (
    <dl className="facts">
      {rows.map((row, i) => (
        <div key={i}>
          {row.title && <dt>{row.title}</dt>}
          <dd>{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** A photo from the content (nothing for none). */
export function Photo({ item, className, alt = '' }: { item: Json | null | undefined; className?: string; alt?: string }) {
  const src = image(item);
  // eslint-disable-next-line @next/next/no-img-element
  return src ? <img className={className} src={src} alt={alt} loading="lazy" /> : null;
}

/** An item of a section as a card: photo, eyebrow, title, text, facts, its buttons. */
export function Card({ item, site }: { item: Json; site: Site }) {
  const sub = text(item.subTitle);
  const title = text(item.title);
  const desc = plain(item.shortDesc);
  return (
    <div className="card">
      <Photo item={item} />
      <div className="card-body">
        {sub && <p className="eyebrow">{sub}</p>}
        {title && <h3>{title}</h3>}
        {desc && <p>{desc}</p>}
        <Facts groups={item.textGroups} />
        <Buttons groups={item.linkGroups} site={site} className="small" />
      </div>
    </div>
  );
}

/** The title banner of a page, collection or category that does not start with a header section. */
export function Banner({ item }: { item: Json }) {
  const photo = image(item);
  const sub = text(item.subTitle);
  const lead = plain(item.shortDesc);
  return (
    <section className={`banner${photo ? ' has-image' : ''}`} style={photo ? ({ '--banner-image': `url("${photo.replace(/"/g, '%22')}")` } as CSSProperties) : undefined}>
      <div className="container">
        {sub && <p className="eyebrow">{sub}</p>}
        <h1>{text(item.title)}</h1>
        {lead && <p className="lead">{lead}</p>}
      </div>
    </section>
  );
}
