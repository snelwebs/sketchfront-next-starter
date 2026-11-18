import { shown } from '@/lib/content';
import { Buttons, Card, Facts, Heading, Photo, Rich } from '@/components/parts';
import type { SectionProps } from './types';

/** Any other section type: heading, text, photo, items as cards, facts, buttons. */
export default function Generic({ section, site }: SectionProps) {
  const items = shown(section.subMenu);
  return (
    <div className="container">
      <Heading item={section} center />
      <Rich html={section.fullDesc} />
      <Photo item={section} className="section-image" />
      {items.length > 0 && <div className="grid cards">{items.map((item, i) => <Card key={item.id ?? i} item={item} site={site} />)}</div>}
      <Facts groups={section.textGroups} />
      <Buttons groups={section.linkGroups} site={site} className="center" />
    </div>
  );
}
