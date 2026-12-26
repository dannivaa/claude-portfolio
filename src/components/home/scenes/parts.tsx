import type { CSSProperties } from 'react';

/** A filled circle whose check mark draws itself in (animate `markStyle` with the d pose, 1 to 0). */
export function DrawnCheck({ className, style, markStyle }: { className: string; style?: CSSProperties; markStyle: CSSProperties }) {
  return (
    <span className={`shot-check ${className}`} style={style}>
      <svg viewBox="0 0 24 24">
        <path pathLength={1} d="M6.5 12.5l3.6 3.6 7.4-8" style={markStyle} />
      </svg>
    </span>
  );
}
