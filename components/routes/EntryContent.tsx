import type { Json, Site } from '@/lib/snapshot';
import { text } from '@/lib/content';
import { Buttons, Facts, Photo, Rich } from '@/components/parts';

/** The entry body is shared by standalone entries and answers opened inline. */
export default function EntryContent({ entry, site, photoClass }: { entry: Json; site: Site; photoClass?: string }) {
  const fields = (Array.isArray(entry.customFields) ? entry.customFields : [])
    .filter((field: Json) => field && field.value !== null && field.value !== undefined && String(field.value) !== '');

  return (
    <>
      <Photo item={entry} className={photoClass} alt={text(entry.title)} />
      {fields.length > 0 && (
        <dl className="facts">
          {fields.map((field: Json, i: number) => (
            <div key={field.name ?? i}>
              <dt>{text(field.label)}</dt>
              <dd>{Array.isArray(field.value) ? field.value.join(', ') : text(field.value)}</dd>
            </div>
          ))}
        </dl>
      )}
      <Rich html={text(entry.fullDesc) ? entry.fullDesc : entry.shortDesc} />
      <Facts groups={entry.textGroups} />
      <Buttons groups={entry.linkGroups} site={site} />
    </>
  );
}
