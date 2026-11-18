'use client';
/**
 * A published form of the website (settings/form/<group>): its fields, sent to the Websites API (forms/submit) from the
 * browser with the website's address, so the message arrives in its Sketchfront admin panel. No key: forms are public,
 * protected against spam by the CMS (a hidden honeypot field here).
 */
import { useState, type FormEvent } from 'react';

type Field = {
  name: string;
  type?: string;
  label?: string;
  placeholder?: string;
  helpText?: string;
  defaultValue?: string;
  width?: string;
  options?: { value: string; label: string }[];
  validation?: { required?: boolean; maxLength?: number };
};

type Form = {
  form?: { uid?: string; revision?: number; locale?: string };
  fields?: Field[];
  settings?: { submitLabel?: string; messages?: { formError?: string; fieldDefaults?: { required?: string } } };
};

export default function CmsForm({ form, api, website, locale }: { form: Form; api: string; website: string; locale: string }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState('');
  const uid = form.form?.uid ?? '';
  const fields = form.fields ?? [];
  const messages = form.settings?.messages ?? {};
  const failed = messages.formError || 'Sorry, your message could not be sent. Please try again later.';
  const required = messages.fieldDefaults?.required || 'This field is required.';

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const element = event.currentTarget;
    const values: Record<string, string | boolean> = {};
    const missing: Record<string, string> = {};
    for (const field of fields) {
      const input = element.elements.namedItem(field.name) as HTMLInputElement | null;
      if (!input) continue;
      const value = field.type === 'consent' ? input.checked : input.value.trim();
      values[field.name] = value;
      if (field.validation?.required && (value === '' || value === false)) missing[field.name] = required;
    }
    setErrors(missing);
    setError('');
    if (Object.keys(missing).length) return;
    setBusy(true);
    try {
      const response = await fetch(`${api}/forms/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Auth-API-Website-Id': website, 'X-Content-Locale': form.form?.locale || locale },
        body: JSON.stringify({
          uid,
          revision: Number(form.form?.revision) || 0,
          values,
          honeypot: (element.elements.namedItem('__website') as HTMLInputElement | null)?.value || '',
          sourceUrl: location.href,
        }),
      });
      const body = await response.json().catch(() => null);
      if (response.ok && body?.data) {
        if (body.data.result === 'redirect' && typeof body.data.redirectUrl === 'string') {
          location.assign(body.data.redirectUrl);
          return;
        }
        setDone(body.data.message || 'Thank you!');
        return;
      }
      setErrors(body?.error?.fieldErrors || {});
      setError(body?.error?.error || failed);
    } catch {
      setError(failed);
    } finally {
      setBusy(false);
    }
  }

  if (done) return <p className="form-done" role="status">{done}</p>;
  return (
    <form className="cms-form" onSubmit={submit} noValidate>
      <div className="hp" aria-hidden="true">
        <label>Leave this field empty <input type="text" name="__website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <div className="form-grid">
        {fields.map((field) => {
          const id = `f-${uid}-${field.name}`;
          const isRequired = !!field.validation?.required;
          const label = `${field.label ?? field.name}${isRequired ? ' *' : ''}`;
          const invalid = errors[field.name] ? true : undefined;
          return (
            <div key={field.name} className={`field${field.width === 'half' ? ' half' : ''}`}>
              {field.type === 'consent' ? (
                <label className="check"><input type="checkbox" id={id} name={field.name} required={isRequired} aria-invalid={invalid} /> <span>{label}</span></label>
              ) : (
                <>
                  <label htmlFor={id}>{label}</label>
                  {field.type === 'textarea' || field.type === 'richtext' ? (
                    <textarea id={id} name={field.name} rows={5} required={isRequired} maxLength={field.validation?.maxLength} placeholder={field.placeholder} aria-invalid={invalid} />
                  ) : field.type === 'select' ? (
                    <select id={id} name={field.name} required={isRequired} defaultValue="" aria-invalid={invalid}>
                      <option value="">—</option>
                      {(field.options ?? []).map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
                    </select>
                  ) : (
                    <input id={id} name={field.name} type={field.type === 'email' || field.type === 'number' ? field.type : 'text'} required={isRequired}
                      maxLength={field.validation?.maxLength} placeholder={field.placeholder} defaultValue={field.defaultValue} aria-invalid={invalid} />
                  )}
                  {field.helpText && <small className="help">{field.helpText}</small>}
                </>
              )}
              {errors[field.name] && <small className="field-error" role="alert">{errors[field.name]}</small>}
            </div>
          );
        })}
      </div>
      {error && <p className="form-error" role="alert">{error}</p>}
      <button className="btn btn-primary" type="submit" disabled={busy}>{form.settings?.submitLabel || 'Send'}</button>
    </form>
  );
}
