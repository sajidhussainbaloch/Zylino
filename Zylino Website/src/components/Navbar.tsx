import { useState, useEffect } from 'react';
import { NAV_LINKS, SITE } from '../data/content';
import { Button } from './Button';
import './Navbar.css';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <>
      <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <div className="container navbar__inner">
          <a href="#home" className="navbar__logo" aria-label={`${SITE.name} home`}>
            <span className="navbar__logo-text">ZYLINO</span>
            <span className="navbar__logo-dot" aria-hidden="true" />
          </a>

          <div className="navbar__links">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="navbar__link">
                {link.label}
              </a>
            ))}
          </div>

          <div className="navbar__actions">
            <Button href="#contact" variant="primary" size="sm">
              Start a Project
            </Button>
          </div>

          <button
            className={`navbar__burger ${mobileOpen ? 'navbar__burger--open' : ''}`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      <div className={`mobile-menu ${mobileOpen ? 'mobile-menu--open' : ''}`} role="dialog" aria-modal="true">
        <div className="mobile-menu__content">
          {NAV_LINKS.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              className="mobile-menu__link"
              style={{ transitionDelay: mobileOpen ? `${80 + i * 50}ms` : '0ms' }}
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <div className="mobile-menu__cta" style={{ transitionDelay: mobileOpen ? `${80 + NAV_LINKS.length * 50}ms` : '0ms' }}>
            <Button href="#contact" variant="primary" fullWidth onClick={() => setMobileOpen(false)}>
              Start a Project
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
