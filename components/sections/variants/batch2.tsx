/**
 * Design variants, batch 2: testimonials, headers, FAQ, logos & stats, projects, content, form. The same designs as the
 * Hugo starter's layouts/partials/sections/variants/ (same classes, styles in app/globals.css), chosen by variants.json.
 */
import type { Json } from '@/lib/snapshot';
import { readData } from '@/lib/snapshot';
import { image, plain, shown, text } from '@/lib/content';
import { formSettings } from '@/lib/forms';
import { Buttons, Card, Facts, Heading, Photo, Rich } from '@/components/parts';
import CmsForm from '@/components/CmsForm';
import type { SectionProps } from '../types';
import { PhotoFrame } from './shared';

/** One testimonial (also used by template packages): the quote, the person's photo, name and role. */
export function Quote({ item, big = false }: { item: Json; big?: boolean }) {
  return (
    <figure className={`quote${big ? ' v-quote-big' : ''}`}>
      <blockquote>{plain(item.shortDesc || item.fullDesc)}</blockquote>
      <figcaption className="v-quote-by">
        <Photo item={item} />
        <div>
          <strong>{text(item.title)}</strong>
          {text(item.subTitle) && <span>{text(item.subTitle)}</span>}
        </div>
      </figcaption>
    </figure>
  );
}

/** testimonials_or_reviews/featured: the first quote large, the others beside it. */
export function TestimonialsFeatured({ section }: SectionProps) {
  const items = shown(section.subMenu);
  return (
    <div className="container">
      <Heading item={section} center />
      <div className={`v-featured${items.length === 1 ? ' v-featured-solo' : ''}`}>
        {items.map((item, i) => <Quote key={item.id ?? i} item={item} big={i === 0} />)}
      </div>
    </div>
  );
}

/** testimonials_or_reviews/list: one per row in a narrow column. */
export function TestimonialsList({ section }: SectionProps) {
  return (
    <div className="container narrow">
      <Heading item={section} center />
      <div className="v-quote-list">{shown(section.subMenu).map((item, i) => <Quote key={item.id ?? i} item={item} />)}</div>
    </div>
  );
}

/** The hero's text block (the split and cards headers). */
function HeroText({ section, site }: SectionProps) {
  return (
    <div>
      <Heading item={section} level={1} />
      <Rich html={section.fullDesc} />
      <Buttons groups={section.linkGroups} site={site} />
      <Facts groups={section.textGroups} />
    </div>
  );
}

/** headers/split: the main heading, text and buttons beside the photo; facts below. */
export function HeaderSplit({ section, site }: SectionProps) {
  const solo = !image(section);
  return (
    <div className="v-hero-soft">
      <div className={`container v-split${solo ? ' v-split-solo v-center' : ''}`}>
        <HeroText section={section} site={site} />
        <PhotoFrame item={section} priority />
      </div>
    </div>
  );
}

/** headers/centered: a large centred heading on a soft background; no photo. */
export function HeaderCentered({ section, site }: SectionProps) {
  return (
    <div className="v-hero-soft v-hero-centered">
      <div className="container narrow center">
        <Heading item={section} level={1} center />
        <Rich html={section.fullDesc} />
        <Buttons groups={section.linkGroups} site={site} className="center" />
        <Facts groups={section.textGroups} />
      </div>
    </div>
  );
}

/** headers/cards: the hero, then the items as cards. */
export function HeaderCards({ section, site }: SectionProps) {
  const items = shown(section.subMenu);
  const solo = !image(section);
  return (
    <div className="v-hero-soft">
      <div className={`container v-split${solo ? ' v-split-solo v-center' : ''}`}>
        <HeroText section={section} site={site} />
        <PhotoFrame item={section} priority />
      </div>
      {items.length > 0 && (
        <div className="container">
          <div className="grid cards v-hero-cards">{items.map((item, i) => <Card key={item.id ?? i} item={item} site={site} />)}</div>
        </div>
      )}
    </div>
  );
}

/** faq/columns: expandable questions in a grid. */
export function FaqColumns({ section, site }: SectionProps) {
  return (
    <div className="container">
      <Heading item={section} center />
      <div className="accordion grid v-faq-grid">
        {shown(section.subMenu).map((item, i) => (
          <details key={item.id ?? i} className="v-faq-card">
            <summary>{text(item.title)}</summary>
            {text(item.subTitle) && <p className="eyebrow">{text(item.subTitle)}</p>}
            <Rich html={item.fullDesc || item.shortDesc} />
          </details>
        ))}
      </div>
      <Buttons groups={section.linkGroups} site={site} className="center" />
    </div>
  );
}

/** faq/split: heading, text, facts, buttons and photo beside the questions. */
export function FaqSplit({ section, site }: SectionProps) {
  return (
    <div className="container v-split v-top">
      <div>
        <Heading item={section} />
        <Rich html={section.fullDesc} />
        <Facts groups={section.textGroups} />
        <Buttons groups={section.linkGroups} site={site} />
        <PhotoFrame item={section} />
      </div>
      <div className="accordion">
        {shown(section.subMenu).map((item, i) => (
          <details key={item.id ?? i}>
            <summary>{text(item.title)}</summary>
            {text(item.subTitle) && <p className="eyebrow">{text(item.subTitle)}</p>}
            <Rich html={item.fullDesc || item.shortDesc} />
          </details>
        ))}
      </div>
    </div>
  );
}

/** logo_clouds_stats/band: the figures (facts, and items with a title) in a coloured band; logos below. */
export function StatsBand({ section, site }: SectionProps) {
  const figures: { value: string; label: string; photo?: string }[] = Object.values((section.textGroups ?? {}) as Record<string, Json>)
    .map((row) => ({ value: text(row?.value), label: text(row?.title) })).filter((f) => f.value);
  const logos: string[] = [];
  for (const item of shown(section.subMenu)) {
    const title = text(item.title);
    const photo = image(item);
    if (photo && !title) logos.push(photo);
    else figures.push({ value: title, label: plain(item.subTitle || item.shortDesc), photo });
  }
  return (
    <div className="container">
      <Heading item={section} center />
      {figures.length > 0 && (
        <div className="v-stat-band">
          {figures.map((f, i) => (
            <div key={i} className={`stat${f.value.length > 14 ? ' v-stat-words' : ''}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {f.photo && <img className="logo" src={f.photo} alt="" loading="lazy" />}
              <strong>{f.value}</strong>
              {f.label && <span>{f.label}</span>}
            </div>
          ))}
        </div>
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {logos.length > 0 && <div className="stats v-logos">{logos.map((src, i) => <img key={i} className="logo" src={src} alt="" loading="lazy" />)}</div>}
      <Buttons groups={section.linkGroups} site={site} className="center" />
    </div>
  );
}

/** portfolio_or_projects/rows: photo and text side by side, alternating; facts and buttons. */
export function ProjectRows({ section, site }: SectionProps) {
  return (
    <div className="container">
      <Heading item={section} center />
      <Rich html={section.fullDesc} />
      <div className="v-project-rows">
        {shown(section.subMenu).map((item, i) => (
          <article key={item.id ?? i} className={`v-project${image(item) ? '' : ' v-project-solo'}`}>
            <Photo item={item} />
            <div>
              {text(item.subTitle) && <p className="eyebrow">{text(item.subTitle)}</p>}
              <h3>{text(item.title)}</h3>
              <Rich html={item.shortDesc || item.fullDesc} />
              <Facts groups={item.textGroups} />
              <Buttons groups={item.linkGroups} site={site} className="small" />
            </div>
          </article>
        ))}
      </div>
      <Facts groups={section.textGroups} />
      <Buttons groups={section.linkGroups} site={site} className="center" />
    </div>
  );
}

/** content/aside: heading and lead beside (kept in view), the full text and items on the other side. */
export function ContentAside({ section, site }: SectionProps) {
  return (
    <div className="container v-aside">
      <div className="v-aside-head">
        <Heading item={section} />
        <Buttons groups={section.linkGroups} site={site} />
      </div>
      <div>
        <Rich html={section.fullDesc} />
        {shown(section.subMenu).map((item, i) => (
          <div key={item.id ?? i} className="v-aside-item">
            {text(item.title) && <h3>{text(item.title)}</h3>}
            <Rich html={item.fullDesc || item.shortDesc} />
          </div>
        ))}
      </div>
    </div>
  );
}

/** content/note: important information in a tinted box; items as short points. */
export function ContentNote({ section, site }: SectionProps) {
  const items = shown(section.subMenu);
  return (
    <div className="container narrow">
      <div className="v-note">
        <Heading item={section} />
        <Rich html={section.fullDesc} />
        {items.length > 0 && (
          <ul className="v-points">
            {items.map((item, i) => (
              <li key={item.id ?? i}>
                {text(item.title) && <strong>{text(item.title)}</strong>}
                {plain(item.shortDesc || item.fullDesc) && <> {plain(item.shortDesc || item.fullDesc)}</>}
              </li>
            ))}
          </ul>
        )}
        <Buttons groups={section.linkGroups} site={site} />
      </div>
    </div>
  );
}

/** The section's published form (formGroup), or nothing. */
export function SectionForm({ section, site }: SectionProps) {
  const group = String(section.formGroup ?? '').replace(/[^A-Za-z0-9._-]+/g, '-');
  const form = group ? readData<Record<string, unknown>>(`${site.lang}/settings/form/${group}.json`, {}) : {};
  return Array.isArray((form as { fields?: unknown[] }).fields) ? <CmsForm form={form} {...formSettings(site)} /> : null;
}

/** form/centered: the form under the heading and text; contact details below. */
export function FormCentered({ section, site }: SectionProps) {
  return (
    <div className="container narrow">
      <Heading item={section} center />
      <Rich html={section.fullDesc} />
      <SectionForm section={section} site={site} />
      <Facts groups={section.textGroups} />
    </div>
  );
}

/** form/photo: heading, text, contact details and photo beside the form. */
export function FormPhoto({ section, site }: SectionProps) {
  return (
    <div className="container v-split v-top">
      <div>
        <Heading item={section} />
        <Rich html={section.fullDesc} />
        <Facts groups={section.textGroups} />
        <PhotoFrame item={section} />
      </div>
      <div><SectionForm section={section} site={site} /></div>
    </div>
  );
}
