import { SITE, NAV_LINKS } from '../data/content';
import './Footer.css';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <div className="footer__logo">
              <span className="footer__logo-text">ZYLINO</span>
              <span className="footer__logo-dot" aria-hidden="true" />
            </div>
            <p className="footer__tagline">{SITE.tagline}</p>
          </div>

          <nav className="footer__nav" aria-label="Footer navigation">
            <div className="footer__nav-group">
              <h4 className="footer__nav-title">Navigation</h4>
              {NAV_LINKS.map((link) => (
                <a key={link.href} href={link.href} className="footer__nav-link">
                  {link.label}
                </a>
              ))}
            </div>

            <div className="footer__nav-group">
              <h4 className="footer__nav-title">Connect</h4>
              <a href={`mailto:${SITE.email}`} className="footer__nav-link">
                {SITE.email}
              </a>
              <a href="#" className="footer__nav-link">LinkedIn</a>
              <a href="#" className="footer__nav-link">Twitter / X</a>
              <a href="#" className="footer__nav-link">GitHub</a>
            </div>
          </nav>
        </div>

        <div className="footer__bottom">
          <p className="footer__copyright">
            &copy; {currentYear} {SITE.name}. All rights reserved.
          </p>
          <div className="footer__legal">
            <a href="#" className="footer__legal-link">Privacy Policy</a>
            <a href="#" className="footer__legal-link">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
