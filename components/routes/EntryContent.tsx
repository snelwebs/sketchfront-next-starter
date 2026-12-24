import { linkProps } from '@/lib/links';
import type { Json, Site } from '@/lib/snapshot';
import { template } from '@/lib/templates/active';
import { fieldHref, text } from '@/lib/content';
import { Buttons, Facts, Photo, Rich } from '@/components/parts';

/** The entry body is shared by standalone entries and answers opened inline. */
export default function EntryContent({ entry, site, photoClass }: { entry: Json; site: Site; photoClass?: string }) {
  const Body = template.EntryBody ?? Rich;
  const fields = (Array.isArray(entry.customFields) ? entry.customFields : [])
    .filter((field: Json) => field && field.value !== null && field.value !== undefined && String(field.value) !== '');

  return (
    <>
      <Photo item={entry} className={photoClass} alt={text(entry.title)} />
      {fields.length > 0 && (
        <dl className="facts entry-fields">
          {fields.map((field: Json, i: number) => {
            const url = fieldHref(field, site.prefix);
            const value = Array.isArray(field.value) ? field.value.join(', ') : text(field.value);
            return (
              <div key={field.name ?? i}>
                <dt>{text(field.label)}</dt>
                <dd>{url ? <a {...linkProps(url)}>{value}</a> : value}</dd>
              </div>
            );
          })}
        </dl>
      )}
      <Body website={site.website} html={text(entry.fullDesc) ? entry.fullDesc : entry.shortDesc} />
      <Facts groups={entry.textGroups} />
      <Buttons groups={entry.linkGroups} site={site} />
    </>
  );
}
