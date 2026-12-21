import React, { useEffect, useRef } from 'react';
import { howItWorks } from '../content.js';
import { Seg } from '../lib.jsx';
import Collage from './Collage.jsx';

export default function HowItWorks() {
  const ref = useRef(null);

  // Reveal each step as it enters the viewport
  useEffect(() => {
    const items = ref.current.querySelectorAll('.reveal');
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.15 }
    );
    items.forEach((i) => io.observe(i));
    return () => io.disconnect();
  }, []);

  return (
    <section className="how" id="deploy" data-theme="dark" ref={ref}>
      <p className="how__eyebrow">{howItWorks.eyebrow}</p>
      <h2 className="how__title">
        <Seg parts={howItWorks.title} />
      </h2>
      <div className="how__grid">
        {howItWorks.steps.map((s, i) => (
          <article className="step reveal" key={s.id} style={{ '--i': i }}>
            <div className="step__visual">
              <Collage variant={s.id} />
            </div>
            <h3 className="step__title">{s.title}</h3>
            <p className="step__body">{s.body}</p>
            <ul className="step__checks">
              {s.checks.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
