import { Buttons, Facts, Heading, Photo, Rich } from '@/components/parts';
import Tabs from '@/components/Tabs';
import { Badge } from '@/components/sections/variants/shared';
import { SectionForm } from '@/components/sections/variants/batch2';
import type { SectionProps } from '@/components/sections/types';
import { shown, text } from '@/lib/content';
import type { Json } from '@/lib/snapshot';
import layouts from './layouts.json';

const designs: Record<string, string> = layouts;
const defaults: Record<string, string> = {
  headers: 'split', faq: 'accordion', how_does_works: 'timeline', tabs: 'tabs',
  teams: 'portraits', form: 'aside', cta: 'panel', portfolio_or_projects: 'gallery',
};

export function layoutFor(section: Json) {
  return designs[String(section.layoutName).toLowerCase()] ?? defaults[String(section.subsectionType)] ?? 'tiles';
}

function ItemBody({ item, site, title }: { item: Json; site: SectionProps['site']; title?: string }) {
  return (
    <>
      <Photo item={item} className="lesson-photo" />
      <div className="lesson-copy">
        {text(item.subTitle) && <p className="eyebrow">{text(item.subTitle)}</p>}
        {title && <h3>{title}</h3>}
        <Rich html={item.shortDesc} />
        <Rich html={item.fullDesc} />
        <Facts groups={item.textGroups} />
        <Buttons groups={item.linkGroups} site={site} className="small" />
      </div>
    </>
  );
}

export function Items({ section, site }: SectionProps) {
  const items = shown(section.subMenu);
  if (!items.length) return null;
  const design = layoutFor(section);
  const titles = items.map(item => text(item.title));
  if (items.length > 1 && (section.subsectionType === 'tabs' || design === 'tabs')) {
    return <Tabs titles={titles} panels={items.map((item, i) => (
      <div className="lesson" key={item.id ?? i}><ItemBody item={item} site={site} /></div>
    ))} />;
  }

  const faq = section.subsectionType === 'faq';
  const expandable = design === 'accordion' || (faq && !['answers', 'bubbles', 'tabs'].includes(design));
  const numbered = section.subsectionType === 'how_does_works' || design === 'numbered' || design === 'syllabus';
  const List = numbered ? 'ol' : 'ul';
  const rail = design === 'rail' && items.length > 1;
  return (
    <List className={`lessons${expandable ? ' accordion' : ''}${rail ? ' lesson-rail' : ''}`}
      tabIndex={rail ? 0 : undefined} aria-label={rail ? text(section.title) || undefined : undefined}>
      {items.map((item, i) => (
        <li key={item.id ?? i} className="lesson">
          {numbered && <Badge n={i + 1} />}
          {expandable && titles[i] ? (
            <details>
              <summary>{titles[i]}</summary>
              <ItemBody item={item} site={site} />
            </details>
          ) : <ItemBody item={item} site={site} title={titles[i]} />}
        </li>
      ))}
    </List>
  );
}

export function TrainingSection({ section, site }: SectionProps) {
  const design = layoutFor(section);
  return (
    <div className="container learning" data-design={design}>
      <div className="learning-intro">
        <div className="learning-copy">
          <Heading item={section} />
          <Rich html={section.fullDesc} />
          <Facts groups={section.textGroups} />
          <Buttons groups={section.linkGroups} site={site} />
        </div>
        <Photo item={section} className="learning-photo" />
      </div>
      {section.subsectionType === 'form' && <SectionForm section={section} site={site} />}
      <Items section={section} site={site} />
    </div>
  );
}
