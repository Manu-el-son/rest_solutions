import React from 'react';
import { footer, nav } from '../content.js';
import { Seg } from '../lib.jsx';
import { scrollToId } from './Header.jsx';
import Logo from './Logo.jsx';

export default function Footer() {
  const go = (id) => (e) => {
    e.preventDefault();
    scrollToId(id);
  };
  const [domains, deploy] = nav;

  return (
    <footer className="footer" id="contact" data-theme="dark">
      <div className="footer__top">
        <div className="footer__brand">
          <Logo className="footer__logo" />
          <p className="footer__tagline">
            <Seg parts={footer.tagline} />
          </p>
        </div>
        <a className="footer__cta" href={footer.ctaHref} target="_blank" rel="noreferrer">
          <i className="dot" />
          <span className="roll" data-text={footer.cta}>
            <span>{footer.cta}</span>
          </span>
        </a>
      </div>

      <ul className="footer__bar">
        <li className="c1">{footer.rights}</li>
        <li className="c2">
          <a href={`#${domains.target}`} onClick={go(domains.target)}>
            {domains.label}
          </a>
        </li>
        <li className="c3">
          <a href={footer.privacy.href} target="_blank" rel="noreferrer">
            {footer.privacy.label}
          </a>
        </li>
        <li className="c4">
          <a href={`#${deploy.target}`} onClick={go(deploy.target)}>
            {deploy.label}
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
