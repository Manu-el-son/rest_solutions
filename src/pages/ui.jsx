import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

/*
  Shared building blocks for the tab pages (Business, Company, Case Studies,
  Products, Get in Touch). The tabs use a "spec-sheet" style: everything sits in a
  grid of hairline cells that continues the navbar, with mono indices and azure
  marker cells — deliberately different from the cinematic home page.
*/

/** Fade cells up as they enter the viewport. */
export function usePageReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const els = root.querySelectorAll('.rv');
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return ref;
}

export function Page({ className = '', children }) {
  const ref = usePageReveal();
  return (
    <div className={`pg ${className}`} ref={ref}>
      {children}
    </div>
  );
}

export function Btn({ to, href, primary, children, onClick }) {
  const cls = `btn ${primary ? 'btn--primary' : ''}`;
  const inner = (
    <>
      <span>{children}</span>
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <path d="M3 8h10M9 4l4 4-4 4" />
      </svg>
    </>
  );
  if (to)
    return (
      <Link className={cls} to={to} onClick={onClick}>
        {inner}
      </Link>
    );
  return (
    <a className={cls} href={href} onClick={onClick} {...(href?.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}>
      {inner}
    </a>
  );
}

/** Page hero: crumb row, big title, intro + actions, optional aside (facts or a visual). */
export function PageHero({ crumb, index, eyebrow, title, intro, ctas = [], aside, onCta }) {
  return (
    <header className="ph">
      <div className="ph__row ph__row--crumb">
        <span className="cell cell--mono">{crumb}</span>
        <span className="cell cell--mono cell--right">{index}</span>
      </div>
      <div className="ph__row ph__row--main">
        <div className="cell ph__title-cell">
          <p className="eyebrow ph__in" style={{ '--d': '0.05s' }}>
            <i className="sq" />
            {eyebrow}
          </p>
          <h1 className="ph__title ph__in" style={{ '--d': '0.12s' }}>
            {title}
          </h1>
        </div>
        <div className="cell ph__aside ph__in" style={{ '--d': '0.3s' }}>
          {aside}
        </div>
      </div>
      <div className="ph__row ph__row--intro">
        <p className="cell ph__intro ph__in" style={{ '--d': '0.22s' }}>
          {intro}
        </p>
        <div className="cell ph__ctas ph__in" style={{ '--d': '0.3s' }}>
          {ctas.map((c) => (
            <Btn key={c.label} {...c} onClick={c.href?.startsWith('#') ? onCta?.(c.href.slice(1)) : undefined}>
              {c.label}
            </Btn>
          ))}
        </div>
      </div>
    </header>
  );
}

/** Facts list used in hero asides. */
export function Facts({ items }) {
  return (
    <dl className="facts">
      {items.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

/** A section: numbered head row (eyebrow · title · intro) + body. */
export function Section({ id, n, eyebrow, title, intro, children, className = '' }) {
  return (
    <section className={`sec ${className}`} id={id}>
      <div className="sec__head">
        <div className="cell sec__label rv">
          <span className="mono-n">{n}</span>
          <span className="eyebrow">{eyebrow}</span>
        </div>
        <h2 className="cell sec__title rv">{title}</h2>
        {intro && <p className="cell sec__intro rv">{intro}</p>}
      </div>
      <div className="sec__body">{children}</div>
    </section>
  );
}

/** Accordion list (single open at a time). */
export function Accordion({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="acc">
      {items.map(([q, a], i) => {
        const isOpen = open === i;
        return (
          <div className={`acc__item rv ${isOpen ? 'is-open' : ''}`} key={q}>
            <h3>
              <button className="acc__q" aria-expanded={isOpen} aria-controls={`acc-${i}`} id={`accq-${i}`} onClick={() => setOpen(isOpen ? -1 : i)}>
                <span className="mono-n">{String(i + 1).padStart(2, '0')}</span>
                <span>{q}</span>
                <i className="acc__icon" aria-hidden="true" />
              </button>
            </h3>
            <div className="acc__a" id={`acc-${i}`} role="region" aria-labelledby={`accq-${i}`}>
              <div>
                <p>{a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/** Closing call-to-action band. */
export function CtaBand({ eyebrow, title, intro, button }) {
  return (
    <section className="cta-band rv">
      <div className="cell cta-band__text">
        <p className="eyebrow">
          <i className="sq sq--ivory" />
          {eyebrow}
        </p>
        <h2>{title}</h2>
        <p>{intro}</p>
      </div>
      <div className="cell cta-band__btn">
        <Btn {...button}>{button.label}</Btn>
      </div>
    </section>
  );
}

export const pad2 = (i) => String(i + 1).padStart(2, '0');
