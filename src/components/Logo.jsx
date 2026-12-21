import React from 'react';
import { LOGO_VIEWBOX, MARK_VIEWBOX, MARK_PATHS, WORD_PATHS } from '../assets/logo.js';

/** The "R" eagle mark on its own. Inherits colour from `color`. */
export function LogoMark({ className = '', title }) {
  return (
    <svg className={`logo-mark ${className}`} viewBox={MARK_VIEWBOX} role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      {MARK_PATHS.map((d, i) => (
        <path key={i} d={d} />
      ))}
    </svg>
  );
}

/** Full lockup: mark + "rest solutions". Inherits colour from `color`. */
export default function Logo({ className = '' }) {
  return (
    <svg className={`logo ${className}`} viewBox={LOGO_VIEWBOX} role="img" aria-label="REST Solutions">
      <g className="logo__mark">
        {MARK_PATHS.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
      <g className="logo__word">
        {WORD_PATHS.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
    </svg>
  );
}
