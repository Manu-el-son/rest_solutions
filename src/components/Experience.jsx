import React, { useEffect, useMemo, useRef } from 'react';
import { Scene } from '../scene/Scene.js';
import { hero, statements } from '../content.js';
import { Seg, clamp, lerp, range, ease } from '../lib.jsx';
import Collage from './Collage.jsx';

// Statement scroll windows (fractions of the pinned section)
const WINDOWS = [
  [0.385, 0.475],
  [0.475, 0.565],
  [0.565, 0.65],
  [0.65, 0.735],
];

function useParticles(n = 46) {
  return useMemo(() => {
    const colors = ['#0052BF', '#0052BF', '#1B6E58', '#040720', '#ffffff'];
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    return Array.from({ length: n }, (_, i) => ({
      id: i,
      left: rnd() * 100,
      top: rnd() * 140 - 20,
      size: 2 + Math.round(rnd() * 3),
      color: colors[Math.floor(rnd() * colors.length)],
      depth: 0.2 + rnd() * 1.2,
      dur: 6 + rnd() * 8,
      delay: -rnd() * 10,
    }));
  }, [n]);
}

export default function Experience() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const gridRef = useRef(null);
  const labelsRef = useRef([]);
  const titleRef = useRef(null);
  const paraLinesRef = useRef([]);
  const particlesRef = useRef(null);
  const stmtLinesRef = useRef([]); // [statement][line] -> el
  const collageRef = useRef(null);
  const fadeRef = useRef(null);
  const particles = useParticles();

  useEffect(() => {
    const scene = new Scene(canvasRef.current);
    const section = sectionRef.current;
    let raf;
    let last = -1;
    const start = performance.now();

    const onResize = () => scene.resize();
    window.addEventListener('resize', onResize);

    const tick = () => {
      raf = requestAnimationFrame(tick);
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.bottom < 0 || rect.top > vh) return; // off-screen: skip work
      const total = section.offsetHeight - vh;
      const p = clamp(-rect.top / total);
      const t = (performance.now() - start) / 1000;

      scene.update(p, t);
      if (Math.abs(p - last) < 1e-5) return; // DOM only needs updating when scrolled
      last = p;

      // ── Hero exit ──
      const gridO = 1 - range(p, 0, 0.05);
      gridRef.current.style.opacity = gridO;
      labelsRef.current.forEach((el) => el && (el.style.opacity = 1 - range(p, 0, 0.03)));
      const tt = ease.in(range(p, 0, 0.085));
      const mobile = window.innerWidth < 768;
      const titleTravel = mobile ? vh * 0.6 : titleRef.current.offsetHeight * 1.3;
      titleRef.current.style.transform = `translate3d(0, ${tt * titleTravel}px, 0)`;
      paraLinesRef.current.forEach((el, k) => {
        if (!el) return;
        const r = ease.in(range(p, 0.004 + k * 0.007, 0.07 + k * 0.007));
        el.style.transform = `translate3d(${r * window.innerWidth * (mobile ? 1.1 : 0.75)}px, 0, 0)`;
      });

      // ── Particles ──
      const pOn = range(p, 0.33, 0.39) * (1 - range(p, 0.72, 0.77));
      particlesRef.current.style.opacity = pOn;
      particlesRef.current.style.setProperty('--pan', `${range(p, 0.3, 0.78) * vh}px`);

      // ── Statements ──
      stmtLinesRef.current.forEach((lines, j) => {
        const [s, e] = WINDOWS[j];
        lines.forEach((el, li) => {
          if (!el) return;
          const inR = ease.out(range(p, s + li * 0.006, s + 0.032 + li * 0.006));
          const outR = ease.in(range(p, e - 0.026 + li * 0.004, e + li * 0.004));
          el.style.transform = `translate3d(0, ${(1 - inR) * 115 - outR * 115}%, 0)`;
        });
      });

      // ── Tunnel collage + hand-off to the dark section ──
      const cIn = ease.out(range(p, 0.86, 0.95));
      const cOut = ease.in(range(p, 0.95, 1));
      collageRef.current.style.opacity = range(p, 0.86, 0.9);
      collageRef.current.style.transform = `translate(-50%, -50%) scale(${lerp(0.6, 1, cIn) * lerp(1, 1.8, cOut)})`;
      const fade = range(p, 0.955, 0.995);
      fadeRef.current.style.opacity = fade;
      section.dataset.theme = p > 0.93 ? 'dark' : 'light'; // slab face fills the screen
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      scene.dispose();
    };
  }, []);

  return (
    <section className="xp" id="top" ref={sectionRef} data-theme="light">
      <span className="xp__anchor" id="domains" />
      <div className="xp__sticky">
        <canvas className="xp__canvas" ref={canvasRef} aria-hidden="true" />

        {/* dashed layout grid */}
        <div className="xp__grid" ref={gridRef} aria-hidden="true">
          <i className="v v1" />
          <i className="v v2" />
          <i className="h h1" />
          <i className="h h2" />
        </div>

        {/* ── Hero ── */}
        <div className="hero">
          <p className="hero__eyebrow" ref={(el) => (labelsRef.current[0] = el)}>
            {hero.eyebrow.map((l) => (
              <span className="intro intro--fade" key={l}>
                {l}
              </span>
            ))}
          </p>
          <span className="hero__scroll" ref={(el) => (labelsRef.current[1] = el)}>
            <span className="intro intro--fade">{hero.scrollHint}</span>
          </span>
          <div className="hero__title-wrap">
            <h1 className="hero__title" ref={titleRef}>
              <span className="mask">
                <span className="intro intro--rise">{hero.title}</span>
              </span>
            </h1>
          </div>
          <p className="hero__para">
            {hero.lines.map((line, k) => (
              <span className="hero__line" key={k} ref={(el) => (paraLinesRef.current[k] = el)}>
                <span className="mask">
                  <span className={`intro intro--rise ${k === 0 ? 'is-lead' : ''}`} style={{ transitionDelay: `${0.35 + k * 0.08}s` }}>
                    <Seg parts={line} />
                  </span>
                </span>
              </span>
            ))}
          </p>
        </div>

        {/* ── Floating particles ── */}
        <div className="particles" ref={particlesRef} aria-hidden="true">
          {particles.map((q) => (
            <i
              key={q.id}
              style={{
                left: `${q.left}%`,
                top: `${q.top}%`,
                width: q.size,
                height: q.size,
                background: q.color,
                '--d': q.depth,
                animationDuration: `${q.dur}s`,
                animationDelay: `${q.delay}s`,
              }}
            />
          ))}
        </div>

        {/* ── Statements ── */}
        <ul className="statements">
          {statements.map((s, j) => (
            <li key={j} className={`statement statement--${s.align}`}>
              <p>
                {s.lines.map((line, li) => (
                  <span className="mask" key={li}>
                    <span
                      className="statement__line"
                      ref={(el) => {
                        stmtLinesRef.current[j] = stmtLinesRef.current[j] || [];
                        stmtLinesRef.current[j][li] = el;
                      }}
                    >
                      <Seg parts={line} />
                    </span>
                  </span>
                ))}
              </p>
            </li>
          ))}
        </ul>

        <div className="xp__collage" ref={collageRef} aria-hidden="true">
          <Collage variant="live" />
        </div>
        <div className="xp__fade" ref={fadeRef} />
      </div>
    </section>
  );
}
