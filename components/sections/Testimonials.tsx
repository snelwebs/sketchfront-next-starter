import { plain, shown, text } from '@/lib/content';
import { Heading } from '@/components/parts';
import type { SectionProps } from './types';

/** Quotes: what people say, who they are. */
export default function Testimonials({ section }: SectionProps) {
  return (
    <div className="container">
      <Heading item={section} center />
      <div className="grid quotes">
        {shown(section.subMenu).map((item, i) => (
          <figure key={item.id ?? i} className="quote">
            <blockquote>{plain(item.shortDesc || item.fullDesc)}</blockquote>
            <figcaption>
              <strong>{text(item.title)}</strong>
              {text(item.subTitle) && <span>{text(item.subTitle)}</span>}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
