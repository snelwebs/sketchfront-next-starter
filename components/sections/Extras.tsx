/**
 * The section's content its component does not show (its contract in contracts.json), below the component, in the
 * theme's style: subtitle, description, details, facts, links, items. So nothing the owner wrote goes missing,
 * whatever component a design uses. Photos are not repeated here.
 */
import { has, plain, shown, text } from '@/lib/content';
import { Buttons, Card, Facts, Rich } from '@/components/parts';
import type { SectionProps } from './types';

export default function Extras({ section, site, shows }: SectionProps & { shows: string[] }) {
  const missing = (field: string) => !shows.includes(field) && has(section, field);
  const fields = ['subtitle', 'description', 'details', 'facts', 'items', 'links'].filter(missing);
  if (!fields.length) return null;
  return (
    <div className="container section-extras">
      {fields.includes('subtitle') && <p className="eyebrow">{text(section.subTitle)}</p>}
      {fields.includes('description') && <p className="lead">{plain(section.shortDesc)}</p>}
      {fields.includes('details') && <Rich html={section.fullDesc} />}
      {fields.includes('facts') && <Facts groups={section.textGroups} />}
      {fields.includes('items') && (
        <div className="grid cards">{shown(section.subMenu).map((item, i) => <Card key={item.id ?? i} item={item} site={site} />)}</div>
      )}
      {fields.includes('links') && <Buttons groups={section.linkGroups} site={site} />}
    </div>
  );
}
