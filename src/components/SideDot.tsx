import type { CSSProperties } from 'react';

/** The dot beside the current item of a side menu. It glides to the new item when `index` changes; -1 hides it. */
export function SideDot({ index }: { index: number }) {
  return (
    <span
      className="side-dot"
      data-hidden={index < 0 ? '' : undefined}
      style={{ '--i': Math.max(index, 0) } as CSSProperties}
      aria-hidden="true"
    />
  );
}
