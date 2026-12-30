import React, { useState } from 'react';
import { business as b } from '../content/site.js';
import { howItWorks } from '../content.js';
import { Page, PageHero, Section, Accordion, CtaBand, pad2 } from './ui.jsx';
import { scrollToId } from '../components/Header.jsx';

const statusClass = (s) => (s === 'Online' ? 'ok' : s === 'Warning' ? 'warn' : 'mute');

function Dashboard() {
  const p = b.platform;
  return (
    <div className="dash rv">
      <div className="dash__bar">
        <span>
          <i className="live-dot" /> REST operations · live
        </span>
        <span className="mono-dim">{p.footnote}</span>
      </div>
      <div className="dash__kpis">
        {p.kpis.map(([k, v, s], i) => (
          <div className={`dash__kpi ${i === 2 ? 'is-alert' : ''}`} key={k}>
            <span>{k}</span>
            <b>{v}</b>
            <em>{s}</em>
          </div>
        ))}
      </div>
      <div className="dash__main">
        <div className="dash__ready">
          <span className="eyebrow">{p.readiness[0]}</span>
          <div className="ring" style={{ '--v': 86 }}>
            <b>{p.readiness[1]}</b>
          </div>
          <p>
            <strong>{p.readiness[2]}</strong>
            <br />
            {p.readiness[3]}
          </p>
        </div>
        <div className="dash__assets">
          <div className="dash__assets-head">
            <span className="eyebrow">Asset status</span>
            <span className="mono-dim">12 assets</span>
          </div>
          <ul>
            {p.assets.map(([n, s, v]) => (
              <li key={n}>
                <i className={`st st--${statusClass(s)}`} />
                <span>{n}</span>
                <em className={`tag tag--${statusClass(s)}`}>{s}</em>
                <b>{v}</b>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function Stages() {
  const [i, setI] = useState(0);
  const steps = howItWorks.steps;
  const s = steps[i];
  return (
    <div className="stages-x rv">
      <div className="stages-x__tabs" role="tablist" aria-label="Deployment stages">
        {steps.map((st, k) => (
          <button key={st.id} role="tab" aria-selected={k === i} className={k === i ? 'is-on' : ''} onClick={() => setI(k)}>
            <span className="mono-n">{pad2(k)}</span>
            {st.title.replace(/^\d+\.\s*/, '')}
          </button>
        ))}
      </div>
      <div className="stages-x__panel" role="tabpanel" key={s.id}>
        <span className="stages-x__big" aria-hidden="true">
          {pad2(i)}
        </span>
        <p className="eyebrow">
          Stage {pad2(i)} of 04
        </p>
        <h3>{s.title.replace(/^\d+\.\s*/, '')}</h3>
        <p>{s.body}</p>
        <ul className="ticks">
          {s.checks.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Business() {
  return (
    <Page className="pg--business">
      <PageHero
        crumb="REST / Business"
        index="For business"
        eyebrow={b.eyebrow}
        title={b.title}
        intro={b.intro}
        ctas={b.ctas}
        onCta={(id) => (e) => {
          e.preventDefault();
          scrollToId(id);
        }}
        aside={
          <div className="domain-list">
            {b.domains.map((d) => (
              <div key={d.n}>
                <span className="mono-n">{d.n}</span>
                <strong>{d.title}</strong>
                <em>{d.sub}</em>
              </div>
            ))}
            <p className="mono-dim">{b.note}</p>
          </div>
        }
      />

      <Section n="01" eyebrow="Value" title={b.value.title}>
        <div className="grid grid--2">
          {b.value.cards.map((c) => (
            <article className="cell card-x rv" key={c.kicker}>
              <p className="eyebrow">
                <i className="sq" />
                {c.kicker}
              </p>
              <h3>{c.title}</h3>
              <div className="card-x__stats">
                {c.stats.map(([v, l]) => (
                  <div key={v}>
                    <b>{v}</b>
                    <span>{l}</span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
        <div className="grid grid--4">
          {b.value.tiles.map(([k, v, l], i) => (
            <div className={`cell tile rv ${i === 0 ? 'tile--azure' : ''}`} key={k}>
              <span className="eyebrow">{k}</span>
              <b>{v}</b>
              <span>{l}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section n="02" eyebrow={b.platform.eyebrow} title={b.platform.title} intro={b.platform.intro}>
        <div className="cell cell--flush">
          <Dashboard />
        </div>
      </Section>

      <Section n="03" eyebrow={b.compare.eyebrow} title={b.compare.title} intro={b.compare.intro}>
        <div className="cell cell--flush">
          <table className="cmp rv">
            <thead>
              <tr>
                <th scope="col">
                  <span className="sr-only">Area</span>
                </th>
                <th scope="col">Without REST</th>
                <th scope="col" className="is-rest">
                  With REST
                </th>
              </tr>
            </thead>
            <tbody>
              {b.compare.rows.map(([a, w, r]) => (
                <tr key={a}>
                  <th scope="row">{a}</th>
                  <td>{w}</td>
                  <td className="is-rest">{r}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="grid grid--2">
          {[b.compare.inHouse, b.compare.withRest].map((l, i) => (
            <div className={`cell list-cell rv ${i ? 'list-cell--rest' : ''}`} key={l.title}>
              <p className="eyebrow">{l.title}</p>
              <ul className="chev">
                {l.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="cell closer rv">{b.compare.closer}</p>
      </Section>

      <Section id="deploy" n="04" eyebrow={b.deploy.eyebrow} title={b.deploy.title} intro={b.deploy.intro}>
        <div className="cell cell--flush">
          <Stages />
        </div>
      </Section>

      <Section n="05" eyebrow={b.why.eyebrow} title={b.why.title} intro={b.why.intro}>
        <div className="grid grid--4">
          {b.why.items.map(([t, d], i) => (
            <article className="cell num-card rv" key={t} style={{ '--i': i }}>
              <span className="mono-n">{pad2(i)}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section n="06" eyebrow={b.faq.eyebrow} title={b.faq.title} intro={b.faq.intro}>
        <div className="cell cell--flush">
          <Accordion items={b.faq.items} />
        </div>
      </Section>

      <CtaBand {...b.cta} />
    </Page>
  );
}
