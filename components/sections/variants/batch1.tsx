/**
 * Design variants, batch 1: call to action, about, team, steps, features. The same designs as the Hugo starter's
 * layouts/partials/sections/variants/ (same classes, styles in app/globals.css), chosen by variants.json.
 */
import type { Json } from '@/lib/snapshot';
import { image, plain, shown, text } from '@/lib/content';
import { Buttons, Facts, Heading, Photo, Rich } from '@/components/parts';
import type { SectionProps } from '../types';
import { Badge, PhotoFrame } from './shared';

/** cta/card: a centred card, the photo below when there is one. */
export function CtaCard({ section, site }: SectionProps) {
  return (
    <div className="container">
      <div className="v-cta-card">
        <Heading item={section} center />
        <Rich html={section.fullDesc} />
        <Buttons groups={section.linkGroups} site={site} className="center" />
        <Photo item={section} className="v-cta-photo" />
      </div>
    </div>
  );
}

/** cta/split: heading, text and buttons beside the photo (centred without one). */
export function CtaSplit({ section, site }: SectionProps) {
  const solo = !image(section);
  return (
    <div className={`container v-split${solo ? ' v-split-solo' : ''}`}>
      <div>
        <Heading item={section} />
        <Rich html={section.fullDesc} />
        <Buttons groups={section.linkGroups} site={site} />
      </div>
      <PhotoFrame item={section} />
    </div>
  );
}

/** about_or_contacts/story: text, facts as labelled pairs, items as a list; the photo beside. */
export function AboutStory({ section, site }: SectionProps) {
  const pairs = Object.values((section.textGroups ?? {}) as Record<string, Json>)
    .map((row) => ({ label: text(row?.title), value: text(row?.value) })).filter((row) => row.value);
  const items = shown(section.subMenu);
  return (
    <div className={`container v-split${image(section) ? '' : ' v-split-solo'} v-top`}>
      <div>
        <Heading item={section} />
        <Rich html={section.fullDesc} />
        {pairs.length > 0 && (
          <dl className="v-pairs">
            {pairs.map((pair, i) => <div key={i}>{pair.label && <dt>{pair.label}</dt>}<dd>{pair.value}</dd></div>)}
          </dl>
        )}
        {items.length > 0 && (
          <ul className="v-list">
            {items.map((item, i) => (
              <li key={item.id ?? i}>
                {text(item.subTitle) && <p className="eyebrow">{text(item.subTitle)}</p>}
                <h3>{text(item.title)}</h3>
                {plain(item.shortDesc || item.fullDesc) && <p>{plain(item.shortDesc || item.fullDesc)}</p>}
                <Buttons groups={item.linkGroups} site={site} className="small" />
              </li>
            ))}
          </ul>
        )}
        <Buttons groups={section.linkGroups} site={site} />
      </div>
      <PhotoFrame item={section} />
    </div>
  );
}

/** teams/cards: photo, name, role, a few words, their buttons. */
export function TeamsCards({ section, site }: SectionProps) {
  return (
    <div className="container">
      <Heading item={section} center />
      <div className="grid v-people">
        {shown(section.subMenu).map((item, i) => (
          <article key={item.id ?? i} className="v-person">
            <Photo item={item} />
            <div className="v-person-body">
              <h3>{text(item.title)}</h3>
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

/** The steps one per row (timeline and split; template packages): number, eyebrow, title, text, photo, buttons. */
export function Steps({ section, site }: SectionProps) {
  return (
    <ol className="v-steps">
      {shown(section.subMenu).map((item, i) => (
        <li key={item.id ?? i}>
          <Badge n={i + 1} />
          <div>
            {text(item.subTitle) && <p className="eyebrow">{text(item.subTitle)}</p>}
            <h3>{text(item.title)}</h3>
            {plain(item.shortDesc || item.fullDesc) && <p>{plain(item.shortDesc || item.fullDesc)}</p>}
            <Photo item={item} className="v-step-photo" />
            <Buttons groups={item.linkGroups} site={site} className="small" />
          </div>
        </li>
      ))}
    </ol>
  );
}

/** how_does_works/timeline: one step per row with a number badge. */
export function StepsTimeline({ section, site }: SectionProps) {
  return (
    <div className="container narrow">
      <Heading item={section} center />
      <Rich html={section.fullDesc} />
      <Steps section={section} site={site} />
      <Buttons groups={section.linkGroups} site={site} className="center" />
    </div>
  );
}

/** how_does_works/split: heading and photo on one side, the steps on the other. */
export function StepsSplit({ section, site }: SectionProps) {
  return (
    <div className={`container v-split${image(section) ? '' : ' v-split-solo'} v-top`}>
      <div>
        <Heading item={section} />
        <Rich html={section.fullDesc} />
        <PhotoFrame item={section} />
        <Buttons groups={section.linkGroups} site={site} />
      </div>
      <Steps section={section} site={site} />
    </div>
  );
}

/** features_or_services/rows: one per row, a coloured panel (photo or number) beside the text. */
export function FeaturesRows({ section, site }: SectionProps) {
  return (
    <div className="container">
      <Heading item={section} center />
      <Rich html={section.fullDesc} />
      <div className="v-rows">
        {shown(section.subMenu).map((item, i) => {
          const photo = image(item);
          return (
            <article key={item.id ?? i} className="v-row">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <div className="v-row-panel">{photo ? <img src={photo} alt="" loading="lazy" /> : <Badge n={i + 1} />}</div>
              <div className="v-row-body">
                {text(item.subTitle) && <p className="eyebrow">{text(item.subTitle)}</p>}
                <h3>{text(item.title)}</h3>
                {plain(item.shortDesc || item.fullDesc) && <p>{plain(item.shortDesc || item.fullDesc)}</p>}
                <Facts groups={item.textGroups} />
                <Buttons groups={item.linkGroups} site={site} className="small" />
              </div>
            </article>
          );
        })}
      </div>
      <Facts groups={section.textGroups} />
      <Buttons groups={section.linkGroups} site={site} className="center" />
    </div>
  );
}

/** features_or_services/icons: open columns with a number badge; no cards. */
export function FeaturesIcons({ section, site }: SectionProps) {
  return (
    <div className="container">
      <Heading item={section} center />
      <Rich html={section.fullDesc} />
      <div className="grid v-icons">
        {shown(section.subMenu).map((item, i) => (
          <div key={item.id ?? i} className="v-icon-item">
            <Badge n={i + 1} />
            <h3>{text(item.title)}</h3>
            {text(item.subTitle) && <p className="v-role">{text(item.subTitle)}</p>}
            {plain(item.shortDesc || item.fullDesc) && <p>{plain(item.shortDesc || item.fullDesc)}</p>}
            <Photo item={item} className="v-icon-photo" />
            <Facts groups={item.textGroups} />
            <Buttons groups={item.linkGroups} site={site} className="small center" />
          </div>
        ))}
      </div>
      <Facts groups={section.textGroups} />
      <Buttons groups={section.linkGroups} site={site} className="center" />
    </div>
  );
}
