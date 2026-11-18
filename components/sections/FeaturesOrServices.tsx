import { shown } from '@/lib/content';
import { Buttons, Card, Heading, Rich } from '@/components/parts';
import type { SectionProps } from './types';

/** A grid of cards: features, services. */
export default function FeaturesOrServices({ section, site }: SectionProps) {
  return (
    <div className="container">
      <Heading item={section} center />
      <Rich html={section.fullDesc} />
      <div className="grid cards">
        {shown(section.subMenu).map((item, i) => <Card key={item.id ?? i} item={item} site={site} />)}
      </div>
      <Buttons groups={section.linkGroups} site={site} className="center" />
    </div>
  );
}
