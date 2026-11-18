import { shown, text } from '@/lib/content';
import { Heading, Rich } from '@/components/parts';
import type { SectionProps } from './types';

/** Text first: the full description, then items each with their own text, side by side. */
export default function Content({ section }: SectionProps) {
  const items = shown(section.subMenu);
  return (
    <>
      <div className="container narrow">
        <Heading item={section} />
        <Rich html={section.fullDesc} />
      </div>
      {items.length > 0 && (
        <div className="container">
          <div className="grid columns">
            {items.map((item, i) => (
              <div key={item.id ?? i}>
                {text(item.title) && <h3>{text(item.title)}</h3>}
                <Rich html={item.fullDesc || item.shortDesc} />
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
