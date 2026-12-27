import type { CSSProperties } from 'react';
import type { SurfaceParts } from '@/components/home/scenes/shot';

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

/** A morphing surface from `shot().surface`. The class sets its colour (--fill) and shadow (--shade). */
export function Surface({ className, parts, style, shadeStyle }: { className: string; parts: SurfaceParts; style?: CSSProperties; shadeStyle?: CSSProperties }) {
  return (
    <div className={`shot-fill ${className}`} style={style}>
      <div className="shot-fill" style={shadeStyle}>
        <div className="shot-shade" style={parts.shade} />
      </div>
      {parts.pieces.map((piece, i) => (
        <div key={i} className="shot-piece" style={piece} />
      ))}
    </div>
  );
}
