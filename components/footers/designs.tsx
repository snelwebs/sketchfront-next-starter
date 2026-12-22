/** The footer designs (variants.json: footerstyleN → footers/<variant>); FooterColumns is the default. */
import { linkProps } from '@/lib/links';
import { tel } from '@/lib/content';
import { Rich } from '../parts';
import type { FooterData, Link } from './data';

export type FooterProps = { footer: FooterData };

const Links = ({ links, className }: { links: Link[]; className?: string }) =>
  links.length ? <ul className={className}>{links.map((link) => <li key={link.address}><a {...linkProps(link.address)}>{link.title}</a></li>)}</ul> : null;

const Social = ({ footer, className = 'social' }: FooterProps & { className?: string }) =>
  footer.social.length ? <ul className={className}>{footer.social.map((s) => <li key={s.url}><a {...linkProps(s.url)}>{s.name}</a></li>)}</ul> : null;

const Brand = ({ footer, height }: FooterProps & { height: number }) => (
  <a className="brand" href={footer.home}>
    {footer.logo ? <img src={footer.logo} alt={footer.name} height={height} /> : footer.title}
    {footer.logo && footer.darkLogo && <img className="brand-dark" src={footer.darkLogo} alt={footer.name} height={height} />}
  </a>
);

const Contact = ({ footer, as: Tag = 'p' }: FooterProps & { as?: 'p' | 'li' }) => (
  <>
    {footer.email && <Tag><a href={`mailto:${footer.email}`}>{footer.email}</a></Tag>}
    {footer.phone && <Tag><a href={`tel:${tel(footer.phone)}`}>{footer.phone}</a></Tag>}
    {footer.address && <Tag>{footer.address}</Tag>}
  </>
);

/** The default: title and text; contact details and social links; legal pages (FooterStyle1, FooterStyle5). */
export function FooterColumns({ footer }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <p className="footer-title">{footer.title}</p>
          <Rich html={footer.text} />
        </div>
        <div>
          <Contact footer={footer} />
          <Social footer={footer} />
        </div>
        <div><Links links={footer.legal} className="legal" /></div>
      </div>
      <div className="container footer-bottom"><p>{footer.copyright}</p></div>
    </footer>
  );
}

/** Centred (FooterStyle2): name or logo, the footer text, the menu's pages, social links; legal pages and copyright below. */
export function FooterCentered({ footer }: FooterProps) {
  return (
    <footer className="site-footer v-footer-centered">
      <div className="container">
        <Brand footer={footer} height={40} />
        {Boolean(footer.text) && <div className="v-footer-text"><Rich html={footer.text} /></div>}
        <Links links={footer.pages} className="v-footer-inline" />
        <Social footer={footer} />
        <div className="footer-bottom">
          <Links links={footer.legal} className="v-footer-inline" />
          <p>{footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}

/** A bar without the footer text (FooterStyle3, FooterStyle6): name or logo and the menu's pages; copyright, legal pages, social links. */
export function FooterBar({ footer }: FooterProps) {
  return (
    <footer className="site-footer v-footer-bar">
      <div className="container">
        {footer.pages.length > 0 && (
          <div className="v-footer-row">
            <Brand footer={footer} height={36} />
            <Links links={footer.pages} className="v-footer-inline" />
          </div>
        )}
        <div className="v-footer-row footer-bottom">
          <p>{footer.copyright}</p>
          <Links links={footer.legal} className="v-footer-inline" />
          <Social footer={footer} />
        </div>
      </div>
    </footer>
  );
}

/** Contact band (FooterStyle4): on the dark brand colour, the subtitle as the headline (else the footer's title), the text and contact details; then pages, legal pages, social links. */
export function FooterContact({ footer }: FooterProps) {
  const hasContact = Boolean(footer.email || footer.phone || footer.address);
  return (
    <footer className="site-footer v-footer-contact">
      <div className="container">
        <div className="v-footer-contact-top">
          <div>
            <h2 className="v-footer-headline">{footer.subtitle || footer.title}</h2>
            {Boolean(footer.text) && <div className="v-footer-text"><Rich html={footer.text} /></div>}
          </div>
          {hasContact && <ul className="v-footer-contact-list"><Contact footer={footer} as="li" /></ul>}
        </div>
        <div className="footer-grid">
          <div><Links links={footer.pages} /></div>
          <div><Links links={footer.legal} className="legal" /></div>
          <div><Social footer={footer} className="" /></div>
        </div>
        <div className="footer-bottom"><p>{footer.copyright}</p></div>
      </div>
    </footer>
  );
}
