import React from 'react';
import { caseStudies as cs } from '../content/site.js';
import { Page, PageHero } from './ui.jsx';

/** Simple line illustrations in brand colours, one per study. */
function Art({ kind }) {
  return (
    <svg className={`art art--${kind}`} viewBox="0 0 400 240" aria-hidden="true">
      <defs>
        <pattern id={`g-${kind}`} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="rgba(245,239,230,0.08)" />
        </pattern>
      </defs>
      <rect width="400" height="240" fill={`url(#g-${kind})`} />
      {(kind === 'solar' || kind === 'panels' || kind === 'hybrid') && (
        <g className="art__panels">
          {[0, 1, 2].map((r) =>
            [0, 1, 2, 3].map((c) => (
              <rect key={`${r}${c}`} x={kind === 'hybrid' ? 40 + c * 34 : 60 + c * 44} y={kind === 'hybrid' ? 70 + r * 26 : 50 + r * 34} width={kind === 'hybrid' ? 30 : 40} height={kind === 'hybrid' ? 22 : 30} transform={`skewX(-14)`} />
            ))
          )}
        </g>
      )}
      {kind === 'solar' && (
        <g className="art__gen">
          <rect x="260" y="90" width="100" height="70" rx="4" />
          <rect x="272" y="102" width="40" height="22" />
          <circle cx="336" cy="113" r="10" />
          <path d="M270 160v14M350 160v14" />
          <path className="art__flow" d="M200 130 C 225 130, 230 125, 258 125" />
        </g>
      )}
      {(kind === 'home' || kind === 'hybrid') && (
        <g className="art__home" transform={kind === 'hybrid' ? 'translate(120 0)' : ''}>
          <path d="M200 80 L270 130 V200 H130 V130 Z" />
          <rect x="185" y="150" width="30" height="50" />
          <rect x="150" y="140" width="22" height="18" />
          <rect x="228" y="140" width="22" height="18" />
          <circle className="art__node" cx="200" cy="118" r="6" />
          <path className="art__flow" d="M200 118 C 160 100, 130 70, 100 60" />
          <path className="art__flow" d="M200 118 C 240 100, 270 70, 300 60" />
        </g>
      )}
      <rect className="art__sq" x="360" y="20" width="16" height="16" />
    </svg>
  );
}

export default function CaseStudies() {
  const f = cs.featured;
  return (
    <Page className="pg--cases">
      <PageHero
        crumb="REST / Case Studies"
        index={`${cs.items.length + 1} studies`}
        eyebrow={cs.eyebrow}
        title={cs.title}
        intro={cs.intro}
        aside={
          <div className="tag-cloud">
            {['Solar', 'Design', 'Calculations', 'Residential', 'Smart home', 'Scenario'].map((t) => (
              <span key={t} className="chip">
                [{t}]
              </span>
            ))}
          </div>
        }
      />

      <section className="sec">
        <a className="feature rv" href={f.href} target="_blank" rel="noreferrer">
          <div className="cell feature__art">
            <Art kind={f.art} />
          </div>
          <div className="cell feature__text">
            <p className="eyebrow">
              <i className="sq" />
              Featured
            </p>
            <h2>{f.title}</h2>
            <p>{f.excerpt}</p>
            <p className="mono-dim">
              {f.date} · {f.read}
            </p>
            <div className="chips">
              {f.tags.map((t) => (
                <span key={t} className="chip">
                  [{t}]
                </span>
              ))}
            </div>
            <span className="read-more">Read on rest-automation.com →</span>
          </div>
        </a>

        <div className="grid grid--3">
          {cs.items.map((it, i) => (
            <a className="cell study rv" key={it.title} href={it.href} target="_blank" rel="noreferrer" style={{ '--i': i }}>
              <div className="study__art">
                <Art kind={it.art} />
              </div>
              <span className="mono-n">{String(i + 2).padStart(2, '0')}</span>
              <h3>{it.title}</h3>
              <div className="chips">
                {it.tags.map((t) => (
                  <span key={t} className="chip">
                    [{t}]
                  </span>
                ))}
              </div>
              <span className="read-more">Read →</span>
            </a>
          ))}
        </div>
      </section>
    </Page>
  );
}
