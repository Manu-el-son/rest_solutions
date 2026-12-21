import React, { useEffect, useRef, useState } from 'react';
import Logo from './Logo.jsx';
import { nav } from '../content.js';

export function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const y = el.getBoundingClientRect().top + window.scrollY;
  if (window.__lenis) window.__lenis.scrollTo(y, { duration: 2.2 });
  else window.scrollTo({ top: y, behavior: 'smooth' });
}

const STRIPS = 13;

export default function Header() {
  const [theme, setTheme] = useState('light');
  const [open, setOpen] = useState(false);
  const themeRef = useRef('light');

  // Pick text colour from whichever section sits under the header
  useEffect(() => {
    let raf;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const probe = 28;
      let next = 'light';
      document.querySelectorAll('[data-theme]').forEach((s) => {
        const r = s.getBoundingClientRect();
        if (r.top <= probe && r.bottom > probe) next = s.dataset.theme;
      });
      if (next !== themeRef.current) {
        themeRef.current = next;
        setTheme(next);
      }
    };
    tick();
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (open) window.__lenis?.stop();
    else window.__lenis?.start();
    document.documentElement.classList.toggle('menu-open', open);
  }, [open]);

  const go = (id) => (e) => {
    e.preventDefault();
    setOpen(false);
    setTimeout(() => scrollToId(id), open ? 450 : 0);
  };

  const delays = [0.04, 0.12, 0.0, 0.16, 0.08, 0.2, 0.02, 0.14, 0.1, 0.22, 0.06, 0.18, 0.03];

  return (
    <>
      <header className={`header header--${open ? 'dark' : theme}`}>
        <ul className="header__list">
          <li className="header__logo">
            <a href="#top" aria-label="Go to hero" onClick={go('top')}>
              <Logo />
            </a>
          </li>
          {nav.map((n, i) => (
            <li key={n.target} className={`header__item header__item--${i}`}>
              <a href={`#${n.target}`} onClick={go(n.target)}>
                <span className="roll" data-text={n.label}>
                  <span>{n.label}</span>
                </span>
              </a>
            </li>
          ))}
          <li className="header__burger">
            <button aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
              <i />
              <i />
              <i />
            </button>
          </li>
        </ul>
      </header>

      <div className={`menu ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <div className="menu__strips">
          {Array.from({ length: STRIPS }, (_, i) => (
            <span key={i} style={{ '--d': `${delays[i]}s` }}>
              <i className="light" />
              <i className="dark" />
            </span>
          ))}
        </div>
        <nav className="menu__nav">
          {[{ label: 'Home', target: 'top' }, ...nav].map((n, i, arr) => (
            <a
              key={n.target}
              href={`#${n.target}`}
              onClick={go(n.target)}
              className={i === arr.length - 1 ? 'accent' : ''}
              style={{ '--i': i }}
            >
              {n.label}
            </a>
          ))}
        </nav>
      </div>
    </>
  );
}
