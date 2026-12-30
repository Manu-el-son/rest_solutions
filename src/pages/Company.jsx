import React from 'react';
import { company as c } from '../content/site.js';
import { Page, PageHero, Section, Facts, CtaBand, pad2 } from './ui.jsx';
import { LogoMark } from '../components/Logo.jsx';

export default function Company() {
  return (
    <Page className="pg--company">
      <PageHero
        crumb="REST / Company"
        index="About REST"
        eyebrow={c.eyebrow}
        title={c.title}
        intro={c.intro}
        ctas={c.ctas}
        aside={
          <>
            <LogoMark className="aside-mark" />
            <Facts items={c.facts} />
          </>
        }
      />

      <Section n="01" eyebrow={c.principles.eyebrow} title={c.principles.title} intro={c.principles.intro}>
        <div className="grid grid--2">
          {c.principles.items.map(([t, d], i) => (
            <article className="cell principle rv" key={t}>
              <span className="principle__n">{pad2(i)}</span>
              <div>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section n="02" eyebrow={c.method.eyebrow} title="From first site walk to long-term support.">
        <ol className="grid grid--4 method">
          {c.method.items.map(([t, d], i) => (
            <li className="cell method__step rv" key={t} style={{ '--i': i }}>
              <div className="method__track" aria-hidden="true">
                <i style={{ width: `${(i + 1) * 25}%` }} />
              </div>
              <span className="mono-n">{pad2(i)}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </li>
          ))}
        </ol>
      </Section>

      <CtaBand {...c.cta} />
    </Page>
  );
}
