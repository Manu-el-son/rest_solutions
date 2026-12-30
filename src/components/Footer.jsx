import React from 'react';
import { Link } from 'react-router-dom';
import { footer, nav, navCta } from '../content.js';
import { Seg } from '../lib.jsx';
import Logo from './Logo.jsx';

export default function Footer() {
  const links = [...nav.flatMap((n) => (n.children ? n.children.map((c) => ({ label: c.label, to: c.to })) : [n])), navCta];

  return (
    <footer className="footer" id="contact" data-theme="dark">
      <div className="footer__top">
        <div className="footer__brand">
          <Logo className="footer__logo" />
          <p className="footer__tagline">
            <Seg parts={footer.tagline} />
          </p>
        </div>
        <Link className="footer__cta" to={footer.ctaTo}>
          <i className="dot" />
          <span className="roll" data-text={footer.cta}>
            <span>{footer.cta}</span>
          </span>
        </Link>
      </div>

      <nav className="footer__links" aria-label="Footer">
        {links.map((l) => (
          <Link key={l.to} to={l.to}>
            {l.label}
          </Link>
        ))}
      </nav>

      <ul className="footer__bar">
        <li className="c1">{footer.rights}</li>
        <li className="c2">{footer.office}</li>
        <li className="c3">
          <a href={footer.privacy.href} target="_blank" rel="noreferrer">
            {footer.privacy.label}
          </a>
        </li>
        <li className="c5">
          {footer.contacts.map((c) =>
            c.href ? (
              <a key={c.label} href={c.href}>
                {c.label}
              </a>
            ) : (
              <span key={c.label}>{c.label}</span>
            )
          )}
        </li>
      </ul>
    </footer>
  );
}
