import { Rich } from '@/components/parts';

/** The exported site references its help screenshots on the original host. */
export default function Article({ html, website }: { html: unknown; website: string }) {
  // Rich decodes one level of entities. Keep literal angle brackets in code as text.
  let source = String(html ?? '').replace(/<code\b[^>]*>[\s\S]*?<\/code>/gi,
    block => block.replace(/&(?=lt;|gt;)/gi, '&amp;'));
  const hostname = website.replace(/^https?:\/\//i, '').replace(/\/$/, '');
  if (/^[a-z0-9.-]+$/i.test(hostname)) {
    source = source.replace(/(<img\b[^>]*?\ssrc\s*=\s*["'])\/docs-media\//gi, `$1https://${hostname}/docs-media/`);
  }
  return <Rich html={source} />;
}
