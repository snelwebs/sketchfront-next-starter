/** The footer: its title and text (settings.footer), the contact details, social links, legal pages. */
import type { Site } from '@/lib/snapshot';
import { href, tel, text } from '@/lib/content';
import { Rich } from './parts';

export default function Footer({ site }: { site: Site }) {
  const s = site.settings;
  const footer = s.footer ?? {};
  const siteName = text(s.siteName) || site.website;
  const social = Object.entries((s.siteSocialLinks ?? {}) as Record<string, string>).filter(([, url]) => /^https?:\/\//i.test(String(url ?? '')));
  const legal: { title: string; path: string }[] = Array.isArray(s.legalPages) ? s.legalPages : [];
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <p className="footer-title">{text(footer.title) || siteName}</p>
          <Rich html={footer.shortDesc} />
        </div>
        <div>
          {text(s.siteEmail) && <p><a href={`mailto:${text(s.siteEmail)}`}>{text(s.siteEmail)}</a></p>}
          {text(s.sitePhone) && <p><a href={`tel:${tel(text(s.sitePhone))}`}>{text(s.sitePhone)}</a></p>}
          {text(s.siteAddress) && <p>{text(s.siteAddress)}</p>}
          {social.length > 0 && (
            <ul className="social">
              {social.map(([name, url]) => <li key={name}><a href={url} rel="noopener">{name.charAt(0).toUpperCase() + name.slice(1)}</a></li>)}
            </ul>
          )}
        </div>
        <div>
          {legal.length > 0 && (
            <ul className="legal">
              {legal.map((page) => <li key={page.path}><a href={href(page.path, site.prefix)}>{text(page.title)}</a></li>)}
            </ul>
          )}
        </div>
      </div>
      <div className="container footer-bottom"><p>© {new Date().getFullYear()} {siteName}</p></div>
    </footer>
  );
}
