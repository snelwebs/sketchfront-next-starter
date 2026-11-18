import { plain, shown, text } from '@/lib/content';
import { Heading, Photo } from '@/components/parts';
import type { SectionProps } from './types';

/** People: portrait, name, role, a line about them. */
export default function Teams({ section }: SectionProps) {
  return (
    <div className="container">
      <Heading item={section} center />
      <div className="grid people">
        {shown(section.subMenu).map((item, i) => (
          <div key={item.id ?? i} className="person">
            <Photo item={item} />
            <h3>{text(item.title)}</h3>
            {text(item.subTitle) && <p className="muted">{text(item.subTitle)}</p>}
            {plain(item.shortDesc) && <p>{plain(item.shortDesc)}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
