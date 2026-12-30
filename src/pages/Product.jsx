import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Page, PageHero, Section, Btn, pad2 } from './ui.jsx';
import { footer } from '../content.js';
import { LogoMark } from '../components/Logo.jsx';

/* ───────── product screens (HAS sample screens, built in HTML) ───────── */

function Screen({ s }) {
  if (s.type === 'phones') {
    return (
      <div className="scr scr--phones">
        <div className="phone">
          <span className="phone__notch" />
          <p className="eyebrow">Guest</p>
          <div className="phone__key">
            <LogoMark />
            <b>Room 204</b>
            <span>Face key · until Sat 12:00</span>
          </div>
          <ul>
            <li>Room service</li>
            <li>Requests</li>
            <li>My bill</li>
          </ul>
        </div>
        <div className="phone phone--mgr">
          <span className="phone__notch" />
          <p className="eyebrow">Manager</p>
          <ul>
            <li>Arrivals</li>
            <li>Departures</li>
            <li>Needs attention</li>
            <li>Tonight's flash</li>
          </ul>
        </div>
      </div>
    );
  }
  return (
    <div className={`scr scr--${s.type}`}>
      <div className="scr__bar">
        <i />
        <i />
        <i />
        <span>{s.head}</span>
      </div>
      <div className="scr__body">
        <p className="scr__sub">{s.sub}</p>
        {s.meta && <p className="scr__meta">{s.meta}</p>}

        {s.type === 'list' && (
          <ul className="scr__list">
            {s.rows.map(([t, d, st, tone]) => (
              <li key={t}>
                <div>
                  <b>{t}</b>
                  <span>{d}</span>
                </div>
                <em className={`tag tag--${tone}`}>{st}</em>
              </li>
            ))}
          </ul>
        )}

        {s.type === 'table' && (
          <>
            <table className="scr__table">
              <thead>
                <tr>
                  {s.cols.map((c) => (
                    <th key={c}>{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {s.rows.map((r, i) => (
                  <tr key={i} className={r[3] === '0.00' ? 'is-void' : ''}>
                    {r.map((c, j) => (
                      <td key={j}>{c}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="scr__meta">Tax on room nights so far · {s.taxes}</p>
            <div className="scr__total">
              <span>{s.total[0]}</span>
              <b>{s.total[1]}</b>
            </div>
          </>
        )}

        {s.type === 'kpis' && (
          <div className="scr__kpis">
            {s.kpis.map(([k, v]) => (
              <div key={k}>
                <span>{k}</span>
                <b>{v}</b>
              </div>
            ))}
          </div>
        )}

        {s.type === 'edge' && (
          <>
            <ul className="scr__list">
              {s.status.map(([k, v, tone]) => (
                <li key={k}>
                  <div>
                    <b>{k}</b>
                  </div>
                  <em className={`tag tag--${tone}`}>{v}</em>
                </li>
              ))}
            </ul>
            <div className="scr__kpis scr__kpis--3">
              {s.counts.map(([n, l]) => (
                <div key={l}>
                  <b>{n}</b>
                  <span>{l}</span>
                </div>
              ))}
            </div>
          </>
        )}

        {s.foot && <p className="scr__foot">{s.foot}</p>}
      </div>
    </div>
  );
}

function FeatureExplorer({ features }) {
  const [i, setI] = useState(0);
  const f = features[i];
  return (
    <div className="fx rv">
      <div className="fx__tabs" role="tablist" aria-label="Features">
        {features.map((ft, k) => (
          <button key={ft.id} role="tab" aria-selected={k === i} className={k === i ? 'is-on' : ''} onClick={() => setI(k)}>
            <span className="mono-n">{pad2(k)}</span>
            <span>{ft.kicker}</span>
          </button>
        ))}
      </div>
      <div className="fx__panel" role="tabpanel" key={f.id}>
        <div className="fx__text">
          <p className="eyebrow">
            <i className="sq" />
            {f.kicker}
          </p>
          <h3>{f.title}</h3>
          <p>{f.body}</p>
          <ol className="fx__points">
            {f.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ol>
        </div>
        <div className="fx__screen">
          <Screen s={f.screen} />
        </div>
      </div>
    </div>
  );
}

/* ───────── hero visuals ───────── */

function FaceKey() {
  return (
    <div className="facekey">
      <div className="facekey__scan">
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <path className="facekey__corner" d="M10 34V10h24M86 10h24v24M110 86v24H86M34 110H10V86" />
          <circle cx="60" cy="48" r="17" />
          <path d="M30 100c4-18 16-26 30-26s26 8 30 26" />
          <line className="facekey__line" x1="14" x2="106" y1="60" y2="60" />
        </svg>
      </div>
      <div className="facekey__text">
        <span className="tag tag--ok">Ready</span>
        <b>Room 204 opens for Kwame</b>
        <span>Face key · until Sat 18 Oct, 12:00</span>
      </div>
    </div>
  );
}

function Layers({ layers }) {
  return (
    <div className="layers" aria-hidden="true">
      {layers.map(([t], i) => (
        <div className="layers__plate" key={t} style={{ '--i': i }}>
          <span>{t}</span>
        </div>
      ))}
    </div>
  );
}

/* ───────── page ───────── */

export default function Product({ data: d }) {
  const isHas = d.slug === 'has';
  const other = isHas ? { to: '/products/gsomi', code: 'GSOMI', name: 'Guard & Security Operations' } : { to: '/products/has', code: 'HAS', name: 'Hotel Accountability System' };
  let n = 0;
  const next = () => pad2(n++);

  return (
    <Page className={`pg--product pg--${d.slug}`} key={d.slug}>
      <PageHero
        crumb={`REST / Products / ${d.code}`}
        index={d.audience}
        eyebrow={`${d.code} · ${d.name}`}
        title={d.title}
        intro={d.subtitle}
        ctas={[
          { label: isHas ? 'Book a site visit' : 'Talk to us about a pilot', to: '/contact', primary: true },
          { label: `Call ${footer.productsPhone}`, href: 'tel:+233576594105' },
        ]}
        aside={isHas ? <FaceKey /> : <Layers layers={d.architecture.layers} />}
      />

      <Section n={next()} eyebrow={d.what.title} title={d.what.body} className="sec--long">
        <div className="grid grid--3">
          {d.challenges.items.map((c, i) => (
            <div className="cell challenge rv" key={i} style={{ '--i': i }}>
              <span className="eyebrow">{i === 0 ? d.challenges.title : `Challenge ${pad2(i)}`}</span>
              <p>{c}</p>
            </div>
          ))}
        </div>
      </Section>

      {isHas && (
        <>
          <Section n={next()} eyebrow={d.how.kicker} title={d.how.title} intro={d.how.intro}>
            <div className="grid grid--4 flow">
              {d.how.layers.map((l, i) => (
                <div className="cell flow__step rv" key={l.name} style={{ '--i': i }}>
                  <span className="eyebrow">{l.where}</span>
                  <h3>{l.name}</h3>
                  <ul className={l.items.length > 4 ? 'pills' : 'ticks'}>
                    {l.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                  {i < 3 && <i className="flow__arrow" aria-hidden="true" />}
                </div>
              ))}
            </div>
            <div className="grid grid--2">
              {d.how.notes.map((t) => (
                <p className="cell note rv" key={t}>
                  <i className="sq" />
                  {t}
                </p>
              ))}
            </div>
          </Section>

          <Section n={next()} eyebrow="Inside HAS" title="Eight parts, one accountable hotel." intro="Select a part to see the screen your staff and owners use. Names and figures are the sample data from the proposal.">
            <div className="cell cell--flush">
              <FeatureExplorer features={d.features} />
            </div>
          </Section>

          <Section n={next()} eyebrow={d.compare.kicker} title={d.compare.title} intro={d.compare.intro}>
            <div className="cell cell--flush">
              <table className="cmp rv">
                <thead>
                  <tr>
                    <th scope="col">
                      <span className="sr-only">Area</span>
                    </th>
                    <th scope="col">Before</th>
                    <th scope="col" className="is-rest">
                      With HAS
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {d.compare.rows.map(([a, w, r]) => (
                    <tr key={a}>
                      <th scope="row">{a}</th>
                      <td>{w}</td>
                      <td className="is-rest">{r}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>
        </>
      )}

      {!isHas && (
        <>
          <Section n={next()} eyebrow={d.benefits.kicker} title={d.benefits.title}>
            <div className="grid grid--4">
              {d.benefits.items.map(([t, b], i) => (
                <article className={`cell num-card rv ${i === 1 ? 'num-card--azure' : ''}`} key={t} style={{ '--i': i }}>
                  <span className="mono-n">{pad2(i)}</span>
                  <h3>{t}</h3>
                  <p>{b}</p>
                </article>
              ))}
            </div>
          </Section>

          <Section n={next()} eyebrow={d.architecture.kicker} title={d.architecture.title} intro={d.architecture.intro}>
            <div className="arch">
              {d.architecture.layers.map(([t, b], i) => (
                <div className="cell arch__layer rv" key={t} style={{ '--i': i }}>
                  <span className="arch__n">L{i + 1}</span>
                  <h3>{t}</h3>
                  <p>{b}</p>
                </div>
              ))}
            </div>
          </Section>
        </>
      )}

      <Section n={next()} eyebrow={d.roadmap.kicker} title={d.roadmap.title}>
        <ol className="grid grid--4 method">
          {d.roadmap.steps.map(([t, b], i) => (
            <li className="cell method__step rv" key={t} style={{ '--i': i }}>
              <div className="method__track" aria-hidden="true">
                <i style={{ width: `${(i + 1) * 25}%` }} />
              </div>
              <span className="mono-n">{isHas ? pad2(i) : `Phase ${i + 1}`}</span>
              <h3>{t}</h3>
              <p>{b}</p>
            </li>
          ))}
        </ol>
      </Section>

      <section className="partner rv">
        <div className="cell partner__text">
          <p className="eyebrow">
            <i className="sq sq--ivory" />
            {d.code}
          </p>
          <h2>{d.why.title}</h2>
          <p>{d.why.body}</p>
          {d.why.tagline && <p className="partner__tag">{d.why.tagline}</p>}
        </div>
        <div className="cell partner__contact">
          <span className="eyebrow">Contact us</span>
          <a className="partner__phone" href="tel:+233576594105">
            {footer.productsPhone}
          </a>
          <a href="mailto:info@rest-automation.com">info@rest-automation.com</a>
          <span>Head office: {footer.office}</span>
          <Btn to="/contact" primary>
            {d.roadmap.cta}
          </Btn>
        </div>
      </section>

      <Link to={other.to} className="next-product rv">
        <span className="eyebrow">Next product</span>
        <b>
          {other.code} <em>— {other.name}</em>
        </b>
        <span aria-hidden="true">→</span>
      </Link>
    </Page>
  );
}
