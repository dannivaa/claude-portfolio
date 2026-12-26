import type { CSSProperties } from 'react';

/**
 * The timeline behind the case study loops. Each loop is one continuous shot: surfaces morph
 * from screen to screen instead of fading out and in. Keys are written in seconds, as
 * [start, end, pose, easing]; a layer holds its pose between moves. Most layers animate only
 * opacity and transform. The few surfaces that change size also animate width, height and
 * radius: they are empty and absolutely positioned, so resizing them never moves anything else.
 */

/** A damped spring sampled into a CSS linear() easing. Bounce 0 settles flat, 0.4 is lively. */
function spring(bounce: number) {
  const z = 1 - bounce;
  const w = 7.5 / z;
  const wd = w * Math.sqrt(1 - z * z);
  const at = (t: number) => 1 - Math.exp(-z * w * t) * (Math.cos(wd * t) + ((z * w) / wd) * Math.sin(wd * t));
  const N = 28;
  return `linear(${Array.from({ length: N + 1 }, (_, i) => (i === N ? 1 : +at(i / N).toFixed(3))).join(',')})`;
}

export const EASE = {
  /** A surface becoming the next screen. */
  morph: spring(0.18),
  /** Small things landing: ticks, stars, badges. */
  pop: spring(0.42),
  /** Large things coming to rest. */
  settle: spring(0.06),
  /** Content arriving, presses. */
  out: 'cubic-bezier(0.23, 1, 0.32, 1)',
  /** Moves that start and stop on screen. */
  inOut: 'cubic-bezier(0.77, 0, 0.175, 1)',
  /** The camera and the pointer. */
  glide: 'cubic-bezier(0.45, 0, 0.15, 1)',
  fade: 'ease',
  linear: 'linear',
} as const;

export type Rect = { x: number; y: number; w: number; h: number; rad: number };
/** o opacity, x/y px, s scale, sx horizontal scale, r / rx rotation in degrees, w/h/rad size in px, d stroke-dashoffset */
export type Pose = Partial<Rect> & { o?: number; s?: number; sx?: number; r?: number; rx?: number; d?: number };
export type Key = [start: number, end: number, pose: Pose, ease?: string];

const REST = { o: 1, x: 0, y: 0, s: 1, sx: 1, r: 0, rx: 0, w: 0, h: 0, rad: 0, d: 0 };
const TRANSFORM = ['x', 'y', 's', 'sx', 'r', 'rx'] as const;
const n = (v: number) => +v.toFixed(3);

export function shot(prefix: string, dur: number) {
  const blocks: string[] = [];

  /**
   * Returns the inline style that runs one layer. `reset` snaps the layer back to its start at
   * that second, for layers that are out of sight by then. A layer that doesn't end where it
   * began would jump when the loop restarts, so that throws, and so do overlapping keys.
   */
  function layer(start: Pose, moves: Key[], { reset, origin }: { reset?: number; origin?: string } = {}): CSSProperties {
    const name = `${prefix}${blocks.length}`;
    const keys: Key[] = reset === undefined ? moves : [...moves, [reset, reset + 0.01, start, EASE.linear]];
    const poses = [start, ...keys.map((k) => k[2])];
    const uses = (prop: keyof Pose) => poses.some((p) => p[prop] !== undefined);
    const moving = TRANSFORM.filter(uses);

    const frame = (p: typeof REST) => {
      const css: string[] = [];
      if (uses('o')) css.push(`opacity:${n(p.o)}`);
      if (moving.length) {
        const t = [`translate3d(${n(p.x)}px,${n(p.y)}px,0)`];
        if (uses('rx')) t.push(`rotateX(${n(p.rx)}deg)`);
        if (uses('r')) t.push(`rotate(${n(p.r)}deg)`);
        if (uses('s')) t.push(`scale(${n(p.s)})`);
        if (uses('sx')) t.push(`scaleX(${n(p.sx)})`);
        css.push(`transform:${t.join(' ')}`);
      }
      if (uses('w')) css.push(`width:${n(p.w)}px;height:${n(p.h)}px;border-radius:${n(p.rad)}px`);
      if (uses('d')) css.push(`stroke-dashoffset:${n(p.d)}`);
      return css.join(';');
    };

    let pose = { ...REST, ...start };
    let last = 0;
    const first = frame(pose);
    const stops: string[] = [];
    const stop = (t: number, ease: string) =>
      stops.push(`${n((t / dur) * 100)}%{${frame(pose)};animation-timing-function:${ease}}`);
    if (keys[0]?.[0] !== 0) stop(0, EASE.linear);
    for (const [from, to, p, ease = EASE.out] of keys) {
      if (from < last || to <= from || to > dur) throw new Error(`${name}: key ${from}–${to} overlaps or runs past the loop`);
      stop(from, ease);
      pose = { ...pose, ...p };
      stop(to, EASE.linear);
      last = to;
    }
    if (frame(pose) !== first) throw new Error(`${name}: ends on "${frame(pose)}", starts on "${first}"`);
    if (last < dur) stop(dur, EASE.linear);

    blocks.push(`@keyframes ${name}{${stops.join('')}}`);
    return { animation: `${name} ${dur}s ease infinite both`, transformOrigin: origin };
  }

  /** Content that rises in, stays, and clears quickly when the surface moves on. */
  const show = (at: number, out: number, y = 22) =>
    layer({ o: 0, y }, [[at, at + 0.55, { o: 1, y: 0 }], [out, out + 0.16, { o: 0 }, EASE.fade]], { reset: out + 0.3 });

  /** A quick press on each of the given seconds. */
  const press = (at: number[], depth = 0.955, origin?: string) =>
    layer({ s: 1 }, at.flatMap((t): Key[] => [[t, t + 0.1, { s: depth }], [t + 0.1, t + 0.36, { s: 1 }]]), { origin });

  /** The ripple left by a click or a tap. */
  const ripple = (at: number) =>
    layer({ s: 0.3, o: 0 }, [[at, at + 0.03, { o: 0.4 }, EASE.linear], [at + 0.03, at + 0.5, { s: 1, o: 0 }]], { reset: at + 0.6 });

  return { layer, show, press, ripple, css: () => blocks.join('\n') };
}
