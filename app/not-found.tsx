/** An address the website does not have (out/404.html). */
import { getSite, hasSnapshot } from '@/lib/snapshot';
import { pageHref } from '@/lib/content';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

export default function NotFound() {
  const site = getSite();
  return (
    <>
      {hasSnapshot() && <Nav site={site} current="" />}
      <main id="main" className="section">
        <div className="container narrow center">
          <p className="eyebrow">404</p>
          <h1>This page does not exist</h1>
          <p className="lead">It may have moved, or the address has a typo.</p>
          <div className="buttons center"><a className="btn btn-primary" href={pageHref('/')}>Home</a></div>
        </div>
      </main>
      {hasSnapshot() && <Footer site={site} />}
    </>
  );
}
