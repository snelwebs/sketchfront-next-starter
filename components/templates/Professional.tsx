import { Buttons, Facts, Heading, Photo, Rich } from '@/components/parts';
import type { EntriesProps } from '@/components/collections';
import type { SectionProps } from '@/components/sections/types';
import { has, image, pageHref, plain, safeHtml, shown, text } from '@/lib/content';
import type { Json } from '@/lib/snapshot';

export function ProfessionalHero({ section, site }: SectionProps) {
  const photo = image(section);
  return (
    <div className="container pro-hero">
      <div className="pro-hero-copy">
        <Heading item={section} level={1} />
        <Rich html={section.fullDesc} />
        <Buttons groups={section.linkGroups} site={site} />
        <Facts groups={section.textGroups} />
      </div>
      <div className={`pro-hero-visual${photo ? ' has-photo' : ''}`} aria-hidden="true">
        <Photo item={section} />
      </div>
    </div>
  );
}

export function ProfessionalServices({ section, site }: SectionProps) {
  const items = shown(section.subMenu);
  const hasIntro = safeHtml(section.fullDesc) || ['title', 'subtitle', 'description', 'links', 'image'].some((field) => has(section, field));
  return (
    <div className={`container pro-services${items.length && hasIntro ? ' has-intro-and-items' : ''}`}>
      {hasIntro && (
        <div className="pro-services-intro">
          <Heading item={section} />
          <Photo item={section} />
          <Rich html={section.fullDesc} />
          <Buttons groups={section.linkGroups} site={site} />
        </div>
      )}
      {items.length > 0 && (
        <div className="pro-services-items">
          {items.map((item, index) => (
            <article key={item.id ?? index} className="card">
              <Photo item={item} />
              <div className="card-body">
                {text(item.subTitle) && <p className="eyebrow">{text(item.subTitle)}</p>}
                {text(item.title) && <h3>{text(item.title)}</h3>}
                <Rich html={item.shortDesc} />
                <Rich html={item.fullDesc} />
                <Facts groups={item.textGroups} />
                <Buttons groups={item.linkGroups} site={site} className="small" />
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export function ProfessionalBanner({ item }: { item: Json }) {
  return (
    <header className="pro-banner">
      <div className={`container pro-banner-inner${image(item) ? ' has-photo' : ''}`}>
        <Heading item={item} level={1} />
        <Photo item={item} />
      </div>
    </header>
  );
}

export function ProfessionalEntries({ entries, kind, site }: EntriesProps) {
  return (
    <ul className="pro-entries">
      {entries.map((entry) => (
        <li key={entry.id}>
          <a className="pro-entry-link" href={pageHref(site.byId[`${kind}-${entry.id}`] ?? '')}>
            <Photo item={entry} />
            <div className="pro-entry-copy">
              {text(entry.subTitle) && <p className="eyebrow">{text(entry.subTitle)}</p>}
              {text(entry.title) && <h3>{text(entry.title)}</h3>}
              {plain(entry.shortDesc) && <p>{plain(entry.shortDesc, 180)}</p>}
            </div>
            <span className="pro-entry-arrow" aria-hidden="true">↗</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
