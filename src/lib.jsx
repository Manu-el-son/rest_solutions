import React from 'react';

export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
/** Map v from [a,b] to [0,1], clamped. */
export const range = (v, a, b) => clamp((v - a) / (b - a));

export const ease = {
  inOut: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
  out: (t) => 1 - Math.pow(1 - t, 3),
  in: (t) => t * t * t,
  expoOut: (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)),
  expoInOut: (t) =>
    t === 0 ? 0 : t === 1 ? 1 : t < 0.5 ? Math.pow(2, 20 * t - 10) / 2 : (2 - Math.pow(2, -20 * t + 10)) / 2,
};

/** Render copy segments: strings plain, { accent } in orange. */
export function Seg({ parts }) {
  return parts.map((p, i) =>
    typeof p === 'string' ? (
      <React.Fragment key={i}>{p}</React.Fragment>
    ) : (
      <span key={i} className="accent">
        {p.accent}
      </span>
    )
  );
}

export const isMobile = () => window.matchMedia('(max-width: 767px)').matches;
