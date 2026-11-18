import { readData } from '@/lib/snapshot';
import { Facts, Heading, Rich } from '@/components/parts';
import CmsForm from '@/components/CmsForm';
import { formSettings } from '@/lib/forms';
import type { SectionProps } from './types';

/** A form section: heading and text, the contact details, and the published form (formGroup). */
export default function FormSection({ section, site }: SectionProps) {
  const group = String(section.formGroup ?? '').replace(/[^A-Za-z0-9._-]+/g, '-');
  const form = group ? readData<Record<string, unknown>>(`${site.lang}/settings/form/${group}.json`, {}) : {};
  return (
    <div className="container split">
      <div>
        <Heading item={section} />
        <Rich html={section.fullDesc} />
        <Facts groups={section.textGroups} />
      </div>
      <div>{Array.isArray((form as { fields?: unknown[] }).fields) && <CmsForm form={form} {...formSettings(site)} />}</div>
    </div>
  );
}
