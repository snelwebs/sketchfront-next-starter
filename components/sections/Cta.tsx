import { Buttons, Heading, Rich } from '@/components/parts';
import type { SectionProps } from './types';

/** A coloured band with heading, text and buttons. */
export default function Cta({ section, site }: SectionProps) {
  return (
    <div className="container">
      <div className="cta-band">
        <Heading item={section} center />
        <Rich html={section.fullDesc} />
        <Buttons groups={section.linkGroups} site={site} className="center" />
      </div>
    </div>
  );
}
