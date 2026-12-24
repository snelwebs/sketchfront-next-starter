/**
 * A collection's entries (or a page's own entries) in the collection's design family: its templateLayoutName without
 * the "StyleN" ("blogStyle3" → "blog"). The family's contract (components/routes/contracts.json "collections") names
 * its list design (BY_TEMPLATE). To give a family a design of your own, add it to BY_FAMILY.
 */
import { template } from '@/lib/templates/active';
import type { ComponentType } from 'react';
import { readData, type Json, type Site } from '@/lib/snapshot';
import EntryContent from '@/components/routes/EntryContent';
import { pageHref, plain, text } from '@/lib/content';
import { Photo, Rich } from '@/components/parts';
import contracts from '@/components/routes/contracts.json';

export type EntriesProps = {
  entries: Json[];
  layout?: string;
  site: Site;
  /** "entry" (a collection's) or "page-entry" (a page's own): how their addresses are found. */
  kind: 'entry' | 'page-entry';
};

const addressOf = (site: Site, kind: string, entry: Json) => pageHref(site.byId[`${kind}-${entry.id}`] ?? '');

/** Cards: photo, eyebrow, title, a line (blog, services, products, and the default). */
export function Cards({ entries, site, kind }: EntriesProps) {
  return (
    <div className="grid cards">
      {entries.map((entry) => (
        <a key={entry.id} className="card link-card" href={addressOf(site, kind, entry)}>
          <Photo item={entry} />
          <div className="card-body">
            {text(entry.subTitle) && <p className="eyebrow">{text(entry.subTitle)}</p>}
            <h3>{text(entry.title)}</h3>
            {plain(entry.shortDesc) && <p>{plain(entry.shortDesc, 180)}</p>}
          </div>
        </a>
      ))}
    </div>
  );
}

/** A list with the key line of each (events, jobs, locations, docs). */
export function List({ entries, site, kind }: EntriesProps) {
  return (
    <ul className="entry-list">
      {entries.map((entry) => (
        <li key={entry.id}>
          <a href={addressOf(site, kind, entry)}>
            <h3>{text(entry.title)}</h3>
            {text(entry.subTitle) && <p className="eyebrow">{text(entry.subTitle)}</p>}
            {plain(entry.shortDesc) && <p>{plain(entry.shortDesc, 220)}</p>}
          </a>
        </li>
      ))}
    </ul>
  );
}

/** A photo grid with captions. */
export function Gallery({ entries, site, kind }: EntriesProps) {
  return (
    <div className="grid gallery">
      {entries.map((entry) => (
        <a key={entry.id} className="gallery-item" href={addressOf(site, kind, entry)}>
          <Photo item={entry} />
          <span>{text(entry.title)}</span>
        </a>
      ))}
    </div>
  );
}

/** Questions that open to their answer. */
export function Faq({ entries, kind, site }: EntriesProps) {
  return (
    <div className="accordion faq-entries">
      {entries.map((entry) => {
        const address = site.byId[`${kind}-${entry.id}`];
        const detail = readData<Json>(site.routes[address]?.file, {});
        const answer = {
          ...entry,
          ...detail,
          title: text(entry.title) || text(detail.title),
          subTitle: text(detail.subTitle) || text(entry.subTitle),
          fullDesc: text(detail.fullDesc) ? detail.fullDesc : entry.fullDesc,
          shortDesc: text(detail.shortDesc) ? detail.shortDesc : entry.shortDesc,
        };
        return (
          <details key={entry.id} data-faq-entry={String(entry.id)}>
            <summary>{answer.title}</summary>
            <div className="faq-answer">
              {answer.subTitle && <p className="eyebrow">{answer.subTitle}</p>}
              <EntryContent entry={answer} site={site} photoClass="faq-image" />
            </div>
          </details>
        );
      })}
    </div>
  );
}

/** People: portrait, name, role. */
export function People({ entries, site, kind }: EntriesProps) {
  return (
    <div className="grid people">
      {entries.map((entry) => (
        <a key={entry.id} className="person" href={addressOf(site, kind, entry)}>
          <Photo item={entry} />
          <h3>{text(entry.title)}</h3>
          {text(entry.subTitle) && <p className="muted">{text(entry.subTitle)}</p>}
        </a>
      ))}
    </div>
  );
}

/** Quotes. */
export function Testimonials({ entries }: EntriesProps) {
  return (
    <div className="grid quotes">
      {entries.map((entry) => (
        <figure key={entry.id} className="quote">
          <blockquote>{plain(entry.shortDesc || entry.fullDesc)}</blockquote>
          <figcaption>
            <strong>{text(entry.title)}</strong>
            {text(entry.subTitle) && <span>{text(entry.subTitle)}</span>}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

/** The list designs, by the template name the family contracts use (components/routes/contracts.json "collections"). */
export const BY_TEMPLATE: Record<string, ComponentType<EntriesProps>> = {
  cards: Cards,
  list: List,
  gallery: Gallery,
  faq: Faq,
  people: People,
  testimonials: Testimonials,
};

/** Your own design for a family, e.g. { blog: MyBlog }: used instead of its contract's template. */
export const BY_FAMILY: Record<string, ComponentType<EntriesProps>> = {};

/** The design family of a collection's templateLayoutName: "blogStyle3" → "blog". */
export function familyOf(design: unknown): string {
  return String(design ?? '').replace(/Style\d+$/i, '').toLowerCase();
}

/** A family's contract (components/routes/contracts.json "collections"): its template and how entries open. */
export function familyContract(family: string): { template: string; opens: 'page' | 'inline' } {
  const families = (contracts.collections ?? {}) as unknown as Record<string, { template: string; opens: 'page' | 'inline' }>;
  return families[family] ?? families.default;
}

export default function Entries(props: EntriesProps & { family?: string }) {
  const family = props.family ?? '';
  const contract = familyContract(family);
  const design = contract.opens === 'page' ? template.collections?.[family] : undefined;
  const Component = BY_FAMILY[family] ?? design ?? BY_TEMPLATE[contract.template] ?? Cards;
  return <Component entries={props.entries} site={props.site} kind={props.kind} layout={props.layout} />;
}
