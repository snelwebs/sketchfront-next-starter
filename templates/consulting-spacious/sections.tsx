/**
 * Consulting Spacious: section components and the numbered collection index. Every text, portrait and link comes from
 * the content; the package adds layout, hairline rules and indexed numbers. Contracts: section-contracts.json.
 */
import { Buttons, Facts, Heading, Photo, Rich } from '@/components/parts';
import type { EntriesProps } from '@/components/collections';
import type { SectionProps } from '@/components/sections/types';
import { has, image, pageHref, plain, safeHtml, shown, text } from '@/lib/content';
import type { Json, Site } from '@/lib/snapshot';

const number = (index: number) => String(index + 1).padStart(2, '0');

function ItemBody({ item, site, heading = 3 }: { item: Json; site: Site; heading?: 3 }) {
  const Title = `h${heading}` as 'h3';
  return (
    <>
      {text(item.subTitle) && <p className="eyebrow">{text(item.subTitle)}</p>}
      {text(item.title) && <Title>{text(item.title)}</Title>}
      <Rich html={item.shortDesc} />
      <Rich html={item.fullDesc} />
      <Facts groups={item.textGroups} />
      <Buttons groups={item.linkGroups} site={site} className="small" />
    </>
  );
}

/** headers: a ruled editorial heading beside a tall portrait; the facts in a row below. */
export function SpaciousHero({ section, site }: SectionProps) {
  const photo = image(section);
  return (
    <div className="atelier-hero">
      <div className={`container atelier-hero-grid${photo ? '' : ' atelier-hero-solo'}`}>
        <div className="atelier-hero-copy">
          <Heading item={section} level={1} />
          <Rich html={section.fullDesc} />
          <Buttons groups={section.linkGroups} site={site} />
        </div>
        {photo ? (
          <div className="atelier-hero-photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={photo} alt="" fetchPriority="high" />
          </div>
        ) : (
          <div className="atelier-hero-measure" aria-hidden="true"><span /></div>
        )}
      </div>
      {has(section, 'facts') && (
        <div className="container atelier-hero-facts">
          <Facts groups={section.textGroups} />
        </div>
      )}
    </div>
  );
}

/** features_or_services: an introduction, then one ruled row per service with its index number and photograph. */
export function SpaciousServices({ section, site }: SectionProps) {
  const items = shown(section.subMenu);
  const aside = Boolean(safeHtml(section.fullDesc)) || has(section, 'facts') || has(section, 'links');
  return (
    <div className="container atelier-services">
      <div className={`atelier-intro${aside ? '' : ' atelier-intro-solo'}`}>
        <Heading item={section} />
        {aside && (
          <div className="atelier-intro-aside">
            <Rich html={section.fullDesc} />
            <Facts groups={section.textGroups} />
            <Buttons groups={section.linkGroups} site={site} />
          </div>
        )}
      </div>
      <Photo item={section} className="atelier-section-photo" />
      {items.length > 0 && (
        <ol className="atelier-rows">
          {items.map((item, index) => (
            <li key={item.id ?? index} className={`atelier-row${image(item) ? ' atelier-row-photo' : ''}`}>
              <span className="atelier-row-index" aria-hidden="true">{number(index)}</span>
              <div className="atelier-row-copy"><ItemBody item={item} site={site} /></div>
              <Photo item={item} className="atelier-row-image" />
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

/** cta: a ruled statement, its buttons opposite; the photo as a wide strip below when there is one. */
export function SpaciousCta({ section, site }: SectionProps) {
  return (
    <div className="container atelier-cta">
      <div className="atelier-cta-copy">
        <Heading item={section} />
        <Rich html={section.fullDesc} />
      </div>
      <div className="atelier-cta-actions">
        <Buttons groups={section.linkGroups} site={site} />
      </div>
      <Photo item={section} className="atelier-cta-photo" />
    </div>
  );
}

/** about_or_contacts: the story in an editorial column, facts and buttons beside, then the cards as ruled rows. */
export function SpaciousAbout({ section, site }: SectionProps) {
  const items = shown(section.subMenu);
  return (
    <div className="container atelier-about">
      <div className="atelier-about-grid">
        <div>
          <Heading item={section} />
          <Rich html={section.fullDesc} />
        </div>
        <div className="atelier-about-side">
          <Facts groups={section.textGroups} />
          <Buttons groups={section.linkGroups} site={site} />
        </div>
      </div>
      <Photo item={section} className="atelier-section-photo" />
      {items.length > 0 && (
        <ol className="atelier-rows">
          {items.map((item, index) => (
            <li key={item.id ?? index} className={`atelier-row${image(item) ? ' atelier-row-photo' : ''}`}>
              <span className="atelier-row-index" aria-hidden="true">{number(index)}</span>
              <div className="atelier-row-copy"><ItemBody item={item} site={site} /></div>
              <Photo item={item} className="atelier-row-image" />
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

/** how_does_works: the introduction, then the numbered steps as ruled rows. */
export function SpaciousSteps({ section, site }: SectionProps) {
  const items = shown(section.subMenu);
  return (
    <div className="container atelier-steps">
      <div className="atelier-steps-head">
        <Heading item={section} />
        <Rich html={section.fullDesc} />
        <Buttons groups={section.linkGroups} site={site} />
        <Photo item={section} className="atelier-section-photo" />
      </div>
      {items.length > 0 && (
        <ol className="atelier-rows atelier-step-rows">
          {items.map((item, index) => (
            <li key={item.id ?? index} className={`atelier-row${image(item) ? ' atelier-row-photo' : ''}`}>
              <span className="atelier-row-index" aria-hidden="true">{number(index)}</span>
              <div className="atelier-row-copy"><ItemBody item={item} site={site} /></div>
              <Photo item={item} className="atelier-row-image" />
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

/** testimonials_or_reviews: the first quote set wide, the others in ruled columns beside each other. */
export function SpaciousQuotes({ section, site }: SectionProps) {
  const items = shown(section.subMenu);
  return (
    <div className="container atelier-quotes">
      <Heading item={section} />
      <Photo item={section} className="atelier-section-photo" />
      <div className="atelier-quote-grid">
        {items.map((item, index) => {
          const quote = plain(item.shortDesc || item.fullDesc);
          return (
            <figure key={item.id ?? index} className={`atelier-quote${index === 0 ? ' atelier-quote-lead' : ''}`}>
              {quote && <blockquote>{quote}</blockquote>}
              <figcaption>
                <Photo item={item} />
                <div>
                  {text(item.title) && <strong>{text(item.title)}</strong>}
                  {text(item.subTitle) && <span>{text(item.subTitle)}</span>}
                  <Facts groups={item.textGroups} />
                  <Buttons groups={item.linkGroups} site={site} className="small" />
                </div>
              </figcaption>
            </figure>
          );
        })}
      </div>
    </div>
  );
}

/**
 * logo_clouds_stats: figures from the section's facts and from titled items, logos from photo-only items, in the
 * content's order.
 */
export function SpaciousStats({ section, site }: SectionProps) {
  const facts = Object.values((section.textGroups ?? {}) as Record<string, Json>)
    .map((row) => ({ value: text(row?.value), label: text(row?.title) })).filter((row) => row.value);
  const items = shown(section.subMenu);
  return (
    <div className="container atelier-stats">
      <Heading item={section} center />
      <Photo item={section} className="atelier-section-photo" />
      <div className="atelier-stat-row">
        {facts.map((fact, index) => (
          <div key={`fact-${index}`} className="atelier-stat">
            <strong>{fact.value}</strong>
            {fact.label && <span>{fact.label}</span>}
          </div>
        ))}
        {items.map((item, index) => {
          const title = text(item.title);
          const photo = image(item);
          const subtitle = text(item.subTitle);
          const description = plain(item.shortDesc);
          return (
            <div key={`item-${item.id ?? index}`} className="atelier-stat">
              {photo && (
                // eslint-disable-next-line @next/next/no-img-element
                <img className="atelier-logo" src={photo} alt="" loading="lazy" />
              )}
              {title && <strong>{title}</strong>}
              {subtitle && <span>{subtitle}</span>}
              {description && <p className="atelier-stat-text">{description}</p>}
              <Facts groups={item.textGroups} />
              <Buttons groups={item.linkGroups} site={site} className="small" />
            </div>
          );
        })}
      </div>
      <Buttons groups={section.linkGroups} site={site} className="center" />
    </div>
  );
}

/** teams: portraits and names in a ruled portrait grid. */
export function SpaciousTeam({ section, site }: SectionProps) {
  const items = shown(section.subMenu);
  return (
    <div className="container atelier-team">
      <Heading item={section} />
      <Photo item={section} className="atelier-section-photo" />
      {items.length > 0 && (
        <ul className="atelier-people">
          {items.map((item, index) => (
            <li key={item.id ?? index} className="atelier-person">
              {image(item) ? <Photo item={item} /> : <span className="atelier-person-empty" aria-hidden="true" />}
              {text(item.subTitle) && <p className="eyebrow">{text(item.subTitle)}</p>}
              {text(item.title) && <h3>{text(item.title)}</h3>}
              {plain(item.shortDesc || item.fullDesc) && <p>{plain(item.shortDesc || item.fullDesc)}</p>}
              <Facts groups={item.textGroups} />
              <Buttons groups={item.linkGroups} site={site} className="small" />
            </li>
          ))}
        </ul>
      )}
      <Buttons groups={section.linkGroups} site={site} className="center" />
    </div>
  );
}

/** faq: the introduction beside native disclosures, one ruled question per row. */
export function SpaciousFaq({ section, site }: SectionProps) {
  const items = shown(section.subMenu);
  return (
    <div className="container atelier-faq">
      <div className="atelier-faq-head">
        <Heading item={section} />
        <Rich html={section.fullDesc} />
        <Facts groups={section.textGroups} />
        <Buttons groups={section.linkGroups} site={site} />
        <Photo item={section} className="atelier-section-photo" />
      </div>
      {items.length > 0 && (
        <div className="accordion atelier-faq-list">
          {items.map((item, index) => (
            <details key={item.id ?? index}>
              <summary>{text(item.title)}</summary>
              {text(item.subTitle) && <p className="eyebrow">{text(item.subTitle)}</p>}
              <Rich html={item.fullDesc || item.shortDesc} />
              <Facts groups={item.textGroups} />
              <Buttons groups={item.linkGroups} site={site} className="small" />
            </details>
          ))}
        </div>
      )}
    </div>
  );
}

/** content: the heading and formatted text beside the items, each with its own heading and text. */
export function SpaciousContent({ section, site }: SectionProps) {
  const items = shown(section.subMenu);
  return (
    <div className="container atelier-content">
      <div className="atelier-content-head">
        <Heading item={section} />
        <Rich html={section.fullDesc} />
        <Photo item={section} className="atelier-section-photo" />
        <Buttons groups={section.linkGroups} site={site} />
      </div>
      {items.length > 0 && (
        <div className="atelier-content-items">
          {items.map((item, index) => (
            <article key={item.id ?? index} className="atelier-content-item">
              <Photo item={item} />
              <ItemBody item={item} site={site} />
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

/** portfolio_or_projects: one project per ruled row, its photograph beside the text. */
export function SpaciousProjects({ section, site }: SectionProps) {
  const items = shown(section.subMenu);
  return (
    <div className="container atelier-projects">
      <Heading item={section} />
      <Rich html={section.fullDesc} />
      <Photo item={section} className="atelier-section-photo" />
      {items.length > 0 && (
        <div className="atelier-project-rows">
          {items.map((item, index) => (
            <article key={item.id ?? index} className={`atelier-project${image(item) ? '' : ' atelier-project-solo'}`}>
              <Photo item={item} />
              <div><ItemBody item={item} site={site} /></div>
            </article>
          ))}
        </div>
      )}
      <Buttons groups={section.linkGroups} site={site} />
    </div>
  );
}

/** The numbered collection index (blog, services): every entry in the CMS order, linking to its page. */
export function SpaciousIndex({ entries, site, kind }: EntriesProps) {
  return (
    <ol className="atelier-index">
      {entries.map((entry, index) => (
        <li key={entry.id}>
          <a
            className={`atelier-index-link${image(entry) ? ' atelier-index-photo' : ''}`}
            href={pageHref(site.byId[`${kind}-${entry.id}`] ?? '')}
          >
            <span className="atelier-index-number" aria-hidden="true">{number(index)}</span>
            <div className="atelier-index-copy">
              {text(entry.catTitle) && <p className="eyebrow">{text(entry.catTitle)}</p>}
              <h2>{text(entry.title)}</h2>
              {text(entry.subTitle) && <p className="atelier-index-subtitle">{text(entry.subTitle)}</p>}
              {plain(entry.shortDesc) && <p>{plain(entry.shortDesc, 190)}</p>}
            </div>
            <Photo item={entry} />
            <span className="atelier-index-arrow" aria-hidden="true">→</span>
          </a>
        </li>
      ))}
    </ol>
  );
}

/** The banner of a page, collection or category: a ruled title block, the photograph below it. */
export function SpaciousBanner({ item }: { item: Json }) {
  const photo = image(item);
  const sub = text(item.subTitle);
  const lead = plain(item.shortDesc);
  return (
    <header className="atelier-banner">
      <div className="container">
        <div className="atelier-banner-inner">
          <div>
            {sub && <p className="eyebrow">{sub}</p>}
            {text(item.title) && <h1>{text(item.title)}</h1>}
            {lead && <p className="lead">{lead}</p>}
          </div>
          <span className="atelier-banner-mark" aria-hidden="true" />
        </div>
        {photo && (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="atelier-banner-photo" src={photo} alt="" loading="lazy" />
        )}
      </div>
    </header>
  );
}
