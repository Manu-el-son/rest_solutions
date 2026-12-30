import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import Logo from './Logo.jsx';
import { nav, navCta } from '../content.js';

/** Smooth-scroll to an element id on the current page. */
export function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const y = el.getBoundingClientRect().top + window.scrollY - 64;
  if (window.__lenis) window.__lenis.scrollTo(y, { duration: 1.6 });
  else window.scrollTo({ top: y, behavior: 'smooth' });
}

const STRIPS = 13;
const DELAYS = [0.04, 0.12, 0.0, 0.16, 0.08, 0.2, 0.02, 0.14, 0.1, 0.22, 0.06, 0.18, 0.03];

function ProductsMenu({ item }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const closeTimer = useRef(null);
  const hoverOpened = useRef(false); // a click right after hover-open should keep it open
  const { pathname } = useLocation();
  const active = item.children.some((c) => pathname.startsWith(c.to));

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        ref.current?.querySelector('button')?.focus();
      }
    };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  // open on hover for mouse users; click/tap/keyboard always works
  const enter = (e) => {
    if (e.pointerType !== 'mouse') return;
    clearTimeout(closeTimer.current);
    if (!open) hoverOpened.current = true;
    setOpen(true);
  };
  const leave = (e) => {
    if (e.pointerType !== 'mouse') return;
    closeTimer.current = setTimeout(() => {
      hoverOpened.current = false;
      setOpen(false);
    }, 160);
  };
  const onClick = () => {
    if (hoverOpened.current) {
      hoverOpened.current = false;
      return;
    }
    setOpen((o) => !o);
  };

  return (
    <li className={`nav__cell nav__cell--drop ${open ? 'is-open' : ''} ${active ? 'is-active' : ''}`} ref={ref} onPointerEnter={enter} onPointerLeave={leave}>
      <button className="nav__link" aria-expanded={open} aria-controls="products-menu" onClick={onClick}>
        {item.label}
        <svg className="nav__caret" viewBox="0 0 12 12" aria-hidden="true">
          <path d="M2.5 4.5 6 8l3.5-3.5" />
        </svg>
      </button>
      <div className="drop" id="products-menu" role="menu" aria-label="Products">
        {item.children.map((c, i) => (
          <Link key={c.to} to={c.to} className="drop__item" role="menuitem" style={{ '--i': i }}>
            <span className="drop__code">{c.label}</span>
            <span className="drop__name">{c.name}</span>
            <span className="drop__blurb">{c.blurb}</span>
            <span className="drop__arrow" aria-hidden="true">
              →
            </span>
          </Link>
        ))}
      </div>
    </li>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (open) window.__lenis?.stop();
    else window.__lenis?.start();
    document.documentElement.classList.toggle('menu-open', open);
  }, [open]);

  const flat = [
    { label: 'Home', to: '/' },
    ...nav.flatMap((n) => (n.children ? [{ label: n.label, heading: true }, ...n.children.map((c) => ({ label: `${c.label} — ${c.name}`, to: c.to, sub: true }))] : [n])),
    navCta,
  ];

  const go = (to) => (e) => {
    e.preventDefault();
    setOpen(false);
    setTimeout(() => navigate(to), 380);
  };

  return (
    <>
      <header className="nav">
        <ul className="nav__bar">
          <li className="nav__cell nav__cell--logo">
            <Link to="/" aria-label="REST Solutions — home">
              <Logo />
            </Link>
          </li>
          {nav.map((n) =>
            n.children ? (
              <ProductsMenu key={n.label} item={n} />
            ) : (
              <li key={n.to} className="nav__cell nav__cell--item">
                <NavLink to={n.to} className={({ isActive }) => `nav__link ${isActive ? 'is-active' : ''}`}>
                  {n.label}
                </NavLink>
              </li>
            )
          )}
          <li className="nav__cell nav__cell--spacer" aria-hidden="true" />
          <li className="nav__cell nav__cell--cta">
            <NavLink to={navCta.to} className={({ isActive }) => `nav__link ${isActive ? 'is-active' : ''}`}>
              {navCta.label}
            </NavLink>
          </li>
          <li className="nav__cell nav__cell--burger">
            <button className="nav__link" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
              {open ? 'Close' : 'Menu'}
            </button>
          </li>
        </ul>
      </header>

      <div className={`menu ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <div className="menu__strips">
          {Array.from({ length: STRIPS }, (_, i) => (
            <span key={i} style={{ '--d': `${DELAYS[i]}s` }}>
              <i className="light" />
              <i className="dark" />
            </span>
          ))}
        </div>
        <nav className="menu__nav">
          {flat.map((n, i) =>
            n.heading ? (
              <span key={n.label} className="menu__heading" style={{ '--i': i }}>
                {n.label}
              </span>
            ) : (
              <a key={n.to} href={`#${n.to}`} onClick={go(n.to)} className={`${n.sub ? 'sub' : ''} ${n === navCta ? 'accent' : ''}`} style={{ '--i': i }}>
                {n.label}
              </a>
            )
          )}
        </nav>
      </div>
    </>
  );
}
