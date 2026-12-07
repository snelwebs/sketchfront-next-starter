/** The website's colours and fonts (settings: colorScheme, fontTheme, headingFontTheme) as CSS variables. */
import type { Json } from '@/lib/snapshot';

const CSS_VALUE = /^[#(),.%\w\s'"-]{1,200}$/;
const value = (input: unknown, fallback: string) => {
  const text = String(input ?? '').trim();
  return text && CSS_VALUE.test(text) && !/[;{}<>]/.test(text) ? text : fallback;
};

/** Choose the more legible ink for a solid hex brand color. */
function onPrimary(primary: string) {
  const match = /^#([\da-f]{3}|[\da-f]{6})$/i.exec(primary);
  if (!match) return '#ffffff';
  const hex = match[1].length === 3 ? [...match[1]].map((digit) => digit.repeat(2)).join('') : match[1];
  const channels = hex.match(/../g)!.map((pair) => {
    const channel = parseInt(pair, 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  const luminance = channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
  return luminance > Math.sqrt(0.0525) - 0.05 ? '#000000' : '#ffffff';
}

export default function Theme({ settings }: { settings: Json }) {
  const c = settings.colorScheme ?? {};
  const primary = value(c.primary, '#0f172a');
  const font = settings.fontTheme ?? {};
  const heading = settings.headingFontTheme ?? font;
  const fonts = [...new Set([font.fontWebUrl, heading.fontWebUrl])]
    .filter((url): url is string => typeof url === 'string' && url.startsWith('https://fonts.googleapis.com/'));
  const css = `:root {
  --primary: ${primary};
  --on-primary: ${onPrimary(primary)};
  --secondary: ${value(c.secondary, '#64748b')};
  --accent: ${value(c.accent, '#6366f1')};
  --warning: ${value(c.warning, '#d97706')};
  --success: ${value(c.success, '#10b981')};
  --error: ${value(c.error, '#dc2626')};
  --neutral: ${value(c.neutralGray, '#64748b')};
  --font-body: ${value(font.family, 'system-ui, sans-serif')};
  --font-heading: ${value(heading.family, value(font.family, 'system-ui, sans-serif'))};
  --size-scale: ${value(font.sizeScale, '1')};
}`;
  return (
    <>
      {fonts.length > 0 && <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />}
      {/* eslint-disable-next-line @next/next/no-page-custom-font */}
      {fonts.map((url) => <link key={url} rel="stylesheet" href={url} />)}
      <style dangerouslySetInnerHTML={{ __html: css }} />
    </>
  );
}
