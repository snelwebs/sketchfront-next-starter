import { Buttons, Facts, Heading, Photo, Rich } from '@/components/parts';
import { has, shown, text } from '@/lib/content';
import type { SectionProps } from '@/components/sections/types';
import type { Json } from '@/lib/snapshot';
import { Icon } from './Icons';

export function Highlights({ groups }: { groups: Record<string, Json> | undefined }) {
  const rows = Object.values(groups ?? {}).filter(row => text(row?.value));
  if (!rows.length) return null;
  return (
    <dl className="highlights">
      {rows.map((row, i) => (
        <div key={i}>
          <dt><Icon name={text(row.icon || row.titleSlug)} />{text(row.title)}</dt>
          <dd>{text(row.value)}</dd>
        </div>
      ))}
    </dl>
  );
}

function ItemCopy({ item }: { item: Json }) {
  return (
    <>
      <Photo item={item} className="item-image" />
      {text(item.title) && <h3>{text(item.title)}</h3>}
      {text(item.subTitle) && <p className="item-subtitle">{text(item.subTitle)}</p>}
      <Rich html={item.shortDesc} />
      <Rich html={item.fullDesc} />
    </>
  );
}

// Compare only matching lists. Unmatched fields stay with their own plan.
function Comparison({ items, site }: { items: Json[]; site: SectionProps['site'] }) {
  const columns = items.map(item =>
    Object.values((item.textGroups ?? {}) as Record<string, Json>).filter(row => text(row?.value)));
  const labels = columns[0]?.map(row => text(row.title));
  if (!labels?.length || !columns.every(rows =>
    rows.length === labels.length && rows.every((row, i) => text(row.title) === labels[i]))) {
    return <Tiles items={items} site={site} />;
  }
  return (
    <div className="plan-scroll" tabIndex={0}>
      <table className="plans">
        <thead>
          <tr>
            <td />
            {items.map(item => <th scope="col" key={item.id}><ItemCopy item={item} /></th>)}
          </tr>
        </thead>
        <tbody>
          {labels.map((label, index) => (
            <tr key={index}>
              <th scope="row">{label}</th>
              {columns.map((rows, i) => <td key={i}>{text(rows[index].value)}</td>)}
            </tr>
          ))}
        </tbody>
        {items.some(item => has(item, 'links')) && (
          <tfoot><tr>
            <td />
            {items.map(item => <td key={item.id}><Buttons groups={item.linkGroups} site={site} /></td>)}
          </tr></tfoot>
        )}
      </table>
    </div>
  );
}

function Tiles({ items, site, steps }: { items: Json[]; site: SectionProps['site']; steps?: boolean }) {
  const List = steps ? 'ol' : 'ul';
  return (
    <List className={steps ? 'journey' : 'tiles'}>
      {items.map((item, index) => (
        <li key={item.id ?? index}>
          {steps ? <span className="stage" aria-hidden="true">{index + 1}</span> :
            !has(item, 'image') && <Icon name={text(item.icon)} />}
          <ItemCopy item={item} />
          <Facts groups={item.textGroups} />
          <Buttons groups={item.linkGroups} site={site} className="small" />
        </li>
      ))}
    </List>
  );
}

export function ProductSection({ section, site }: SectionProps) {
  const items = shown(section.subMenu);
  const compare = String(section.layoutName).toLowerCase() === 'featuresstyle44';
  return (
    <div className="container product">
      <Heading item={section} center />
      <Photo item={section} className="section-image" />
      <Rich html={section.fullDesc} />
      <Highlights groups={section.textGroups} />
      {items.length > 0 && (compare
        ? <Comparison items={items} site={site} />
        : <Tiles items={items} site={site} steps={section.subsectionType === 'how_does_works'} />
      )}
      <Buttons groups={section.linkGroups} site={site} className="center" />
    </div>
  );
}

export function CallToAction({ section, site }: SectionProps) {
  return (
    <div className="container">
      <div className="invitation">
        <svg viewBox="0 0 1200 400" preserveAspectRatio="none" fill="none" aria-hidden="true">
          {Array.from({ length: 19 }, (_, i) => (
            <path key={i} d={`M-8 ${45 + i * 11}Q135 ${40 + i * 7} 210 ${230 + i * 8}T540 420 M700 425 Q975 ${440 - i * 4} 1030 ${205 - i * 8}T1260 ${-10 + i * 10}`} stroke="currentColor" />
          ))}
        </svg>
        <Heading item={section} center />
        <Rich html={section.fullDesc} />
        <Buttons groups={section.linkGroups} site={site} className="center" />
        <Photo item={section} className="section-image" />
      </div>
    </div>
  );
}
