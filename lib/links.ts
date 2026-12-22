import { manifest } from './snapshot';

const website = String(manifest().website ?? '').replace(/^https?:\/\//i, '').split('/')[0].toLowerCase();

export function linkProps(href: string) {
  if (!/^(?:https?:)?\/\//i.test(href.trim())) return { href };
  try {
    if (new URL(href, 'https://localhost').host === website) return { href };
  } catch {
    return { href };
  }
  return { href, target: '_blank', rel: 'noopener noreferrer' };
}

/** Apply the same rule to CMS anchors, retaining existing relation tokens such as nofollow. */
export function externalLinks(html: string): string {
  return html.replace(/<a(?=\s)((?:[^>"']|"[^"]*"|'[^']*')*)>/gi, (tag, attributes: string) => {
    let href = '';
    const relations = new Set<string>();
    const rest = attributes.replace(/\s+([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g,
      (original, name: string, double, single, bare) => {
        const value = double ?? single ?? bare ?? '';
        switch (name.toLowerCase()) {
          case 'href': href = value; return original;
          case 'target': return '';
          case 'rel':
            for (const token of value.toLowerCase().split(/\s+/)) {
              if (/^[\w-]+$/.test(token) && token !== 'opener') relations.add(token);
            }
            return '';
          default: return original;
        }
      });
    const props = linkProps(href);
    if (!props.target) return tag;
    for (const token of props.rel.split(' ')) relations.add(token);
    return '<a' + rest + ' target="_blank" rel="' + [...relations].join(' ') + '">';
  });
}
