import React, { useEffect, useMemo, useRef, useState } from 'react';

const N = 52;

/** Radial "sunburst" preloader: strokes draw in clockwise, then the whole thing fades. */
export default function Loader({ onDone }) {
  const [hidden, setHidden] = useState(false);
  const [gone, setGone] = useState(false);
  const linesRef = useRef([]);

  const lines = useMemo(() => {
    let seed = 11;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    return Array.from({ length: N }, (_, i) => {
      const a = (i / N) * Math.PI * 2 - Math.PI / 2;
      const r0 = 27 + rnd() * 2;
      const len = 17 + rnd() * 13 + (i % 7 === 0 ? 4 : 0);
      const skew = 0.16; // strokes lean slightly, like a turbine
      return {
        x1: 50 + Math.cos(a) * r0,
        y1: 50 + Math.sin(a) * r0,
        x2: 50 + Math.cos(a + skew) * (r0 + len),
        y2: 50 + Math.sin(a + skew) * (r0 + len),
        len: len + 2,
      };
    });
  }, []);

  useEffect(() => {
    let raf;
    const start = performance.now();
    const MIN = 1700;
    let fontsReady = false;
    (document.fonts?.ready || Promise.resolve()).then(() => (fontsReady = true));

    const tick = () => {
      const t = performance.now() - start;
      const prog = Math.min(1, t / MIN);
      linesRef.current.forEach((el, i) => {
        if (!el) return;
        const local = Math.min(1, Math.max(0, prog * N - i) / 1.6);
        el.style.strokeDashoffset = (1 - local) * lines[i].len;
      });
      if (prog < 1 || !fontsReady) raf = requestAnimationFrame(tick);
      else {
        setHidden(true);
        setTimeout(() => onDone?.(), 250);
        setTimeout(() => setGone(true), 1100);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [lines, onDone]);

  if (gone) return null;
  return (
    <div className={`loader ${hidden ? 'is-hidden' : ''}`} aria-label="Loading" role="status">
      <svg viewBox="0 0 100 100" className="loader__svg">
        {lines.map((l, i) => (
          <line
            key={i}
            ref={(el) => (linesRef.current[i] = el)}
            x1={l.x1}
            y1={l.y1}
            x2={l.x2}
            y2={l.y2}
            strokeDasharray={l.len}
            strokeDashoffset={l.len}
          />
        ))}
      </svg>
    </div>
  );
}
