import { plain, shown, text } from '@/lib/content';
import { Buttons, Heading } from '@/components/parts';
import type { SectionProps } from './types';

/** Numbered steps. */
export default function HowItWorks({ section, site }: SectionProps) {
  return (
    <div className="container">
      <Heading item={section} center />
      <ol className="steps">
        {shown(section.subMenu).map((item, i) => (
          <li key={item.id ?? i}>
            {text(item.subTitle) && <p className="eyebrow">{text(item.subTitle)}</p>}
            <h3>{text(item.title)}</h3>
            {plain(item.shortDesc) && <p>{plain(item.shortDesc)}</p>}
          </li>
        ))}
      </ol>
      <Buttons groups={section.linkGroups} site={site} className="center" />
    </div>
  );
}
