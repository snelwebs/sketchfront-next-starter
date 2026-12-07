/**
 * Yoga Studio's section components and editorial collection index. Every text, photo and link comes from the content;
 * the package adds layout and neutral decoration. Contracts: section-contracts.json.
 */
import { Buttons, Facts, Heading, Photo, Rich } from '@/components/parts';
import type { EntriesProps } from '@/components/collections';
import type { SectionProps } from '@/components/sections/types';
import { Steps } from '@/components/sections/variants/batch1';
import { Quote } from '@/components/sections/variants/batch2';
import { has, image, pageHref, plain, shown, text } from '@/lib/content';
import type { Json } from '@/lib/snapshot';

/** headers: the main heading beside an arched photo, the formatted text and buttons; the facts in a row below. */
export function StudioHero({ section, site }: SectionProps) {
  const photo = image(section);
  return (
    <div className="studio-hero">
      <div className={`container studio-hero-grid${photo ? ' studio-hero-with-photo' : ''}`}>
        <div className="studio-hero-copy">
          <Heading item={section} level={1} />
          <Rich html={section.fullDesc} />
          <Buttons groups={section.linkGroups} site={site} />
        </div>
        {photo && <div className="studio-hero-photo"><img src={photo} alt="" fetchPriority="high" /></div>}
      </div>
      {has(section, 'facts') && <div className="container studio-hero-facts"><Facts groups={section.textGroups} /></div>}
    </div>
  );
}

/**
 * features_or_services: an introduction (beside the section photo, or a decorative orbit without one), then one wide
 * row per service, its photo alternating sides.
 */
export function StudioServices({ section, site }: SectionProps) {
  const items = shown(section.subMenu);
  const photo = image(section);
  return (
    <div className="container studio-services">
      <div className={`studio-section-intro${photo ? ' studio-section-intro-photo' : ''}`}>
        <div>
          <Heading item={section} />
          <Rich html={section.fullDesc} />
          <Facts groups={section.textGroups} />
          <Buttons groups={section.linkGroups} site={site} />
        </div>
        <Photo item={section} />
        {!photo && (
          <svg className="studio-service-orbit" viewBox="0 0 200 140" fill="none" aria-hidden="true" focusable="false">
            <ellipse cx="100" cy="70" rx="93" ry="33" transform="rotate(-27 100 70)" />
            <ellipse cx="100" cy="70" rx="73" ry="26" transform="rotate(-27 100 70)" />
            <ellipse cx="100" cy="70" rx="52" ry="19" transform="rotate(-27 100 70)" />
          </svg>
        )}
      </div>
      {items.length > 0 && (
        <div className="studio-service-list">
          {items.map((item, i) => (
            <article key={item.id ?? i} className={`studio-service${image(item) ? ' studio-service-photo' : ''}`}>
              <Photo item={item} />
              <div className="studio-service-copy">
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

/** how_does_works: the introduction and photo on one side, the numbered steps as ruled rows on the other. */
export function StudioPractice({ section, site }: SectionProps) {
  return (
    <div className="container studio-practice">
      <div className="studio-practice-copy">
        <Heading item={section} />
        <Rich html={section.fullDesc} />
        <Buttons groups={section.linkGroups} site={site} />
        <Photo item={section} />
      </div>
      {shown(section.subMenu).length > 0 && <Steps section={section} site={site} />}
    </div>
  );
}

/** testimonials_or_reviews: a wide section photo, then the first quote large and the others beside it. */
export function StudioTestimonials({ section }: SectionProps) {
  return (
    <div className="container studio-testimonials">
      <Heading item={section} />
      <Photo item={section} className="studio-section-photo" />
      <div className="studio-testimonial-grid">
        {shown(section.subMenu).map((item, i) => <Quote key={item.id ?? i} item={item} big={i === 0} />)}
      </div>
    </div>
  );
}

/**
 * logo_clouds_stats: the section photo, then the section's own figures (facts: value and label), logos (items with a
 * photo and no title) and figures (items with a title, e.g. "500+", and a label), in the content's order.
 */
export function StudioStats({ section }: SectionProps) {
  const facts = Object.values((section.textGroups ?? {}) as Record<string, Json>).filter((row) => text(row?.value));
  const items = shown(section.subMenu).map((item) => ({ title: text(item.title), photo: image(item), label: plain(item.subTitle || item.shortDesc) }));
  return (
    <div className="container">
      <Heading item={section} center />
      <Photo item={section} className="studio-section-photo" />
      <div className="stats">
        {facts.map((row, i) => (
          <div key={`fact-${i}`} className="stat">
            <strong>{text(row.value)}</strong>
            {text(row.title) && <span>{text(row.title)}</span>}
          </div>
        ))}
        {items.map((item, i) => item.photo && !item.title
          ? <img key={`item-${i}`} className="logo" src={item.photo} alt="" loading="lazy" />
          : (
            <div key={`item-${i}`} className="stat">
              <strong>{item.title}</strong>
              {item.label && <span>{item.label}</span>}
            </div>
          ))}
      </div>
    </div>
  );
}

/** teams: the section photo, then a card per person: portrait, name, role, a few words, facts, buttons. */
export function StudioTeam({ section, site }: SectionProps) {
  return (
    <div className="container">
      <Heading item={section} center />
      <Photo item={section} className="studio-section-photo" />
      <div className="grid v-people">
        {shown(section.subMenu).map((item, i) => (
          <article key={item.id ?? i} className="v-person">
            <Photo item={item} />
            <div className="v-person-body">
              {text(item.title) && <h3>{text(item.title)}</h3>}
              {text(item.subTitle) && <p className="v-role">{text(item.subTitle)}</p>}
              {plain(item.shortDesc || item.fullDesc) && <p>{plain(item.shortDesc || item.fullDesc)}</p>}
              <Facts groups={item.textGroups} />
              <Buttons groups={item.linkGroups} site={site} className="small" />
            </div>
          </article>
        ))}
      </div>
      <Buttons groups={section.linkGroups} site={site} className="center" />
    </div>
  );
}

/**
 * The editorial collection index (blog, services): every entry in the collection's order, linking to its page. The
 * first card is wide; each shows its photo, category, subtitle, title and a line.
 */
export function Editorial({ entries, site, kind }: EntriesProps) {
  return (
    <div className="studio-editorial">
      {entries.map((entry: Json) => (
        <a key={entry.id} className={`studio-editorial-card${image(entry) ? ' studio-editorial-photo' : ''}`} href={pageHref(site.byId[`${kind}-${entry.id}`] ?? '')}>
          <Photo item={entry} />
          <div className="studio-editorial-copy">
            {text(entry.catTitle) && <p className="eyebrow">{text(entry.catTitle)}</p>}
            {text(entry.subTitle) && <p className="studio-editorial-subtitle">{text(entry.subTitle)}</p>}
            <h2>{text(entry.title)}</h2>
            {plain(entry.shortDesc) && <p>{plain(entry.shortDesc, 180)}</p>}
            <span className="studio-arrow" aria-hidden="true">↗</span>
          </div>
        </a>
      ))}
    </div>
  );
}
