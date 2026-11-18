import { shown, text } from '@/lib/content';
import { Buttons, Heading, Rich } from '@/components/parts';
import type { SectionProps } from './types';

/** Questions (items) that open to their answer. */
export default function Faq({ section, site }: SectionProps) {
  return (
    <div className="container narrow">
      <Heading item={section} center />
      <div className="accordion">
        {shown(section.subMenu).map((item, i) => (
          <details key={item.id ?? i}>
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
