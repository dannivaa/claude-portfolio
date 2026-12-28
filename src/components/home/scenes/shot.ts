import type { CSSProperties } from 'react';

/**
 * The timeline behind the case study loops. Each loop is one continuous shot: surfaces morph
 * from screen to screen instead of fading out and in. Keys are written in seconds, as
 * [start, end, pose, easing]; a layer holds its pose between moves. Layers animate only opacity
 * and transform, so the browser can run them off the main thread. Surfaces that change size are
 * built from scaled pieces (see `surface`) instead of animating width and height.
 */

/**
 * The loops play like 30 fps video. Every move starts and ends on a frame, and each layer holds
 * still between frames, so all layers step together. 24 looks filmic, 60 is close to smooth.
 */
export const FPS = 30;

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
  /** A vehicle: pulls away, cruises, brakes gently. */
  drive: 'cubic-bezier(0.4, 0.1, 0.4, 1)',
  /** The camera and the pointer. */
  glide: 'cubic-bezier(0.45, 0, 0.15, 1)',
  fade: 'ease',
  linear: 'linear',
} as const;

/** The progress of a CSS easing at t, for the easings used here: ease, linear, linear(), cubic-bezier(). */
function progress(ease: string, t: number): number {
  if (ease === 'linear') return t;
  const args = ease === 'ease' ? [0.25, 0.1, 0.25, 1] : ease.slice(ease.indexOf('(') + 1, -1).split(',').map(Number);
  if (args.some(Number.isNaN)) throw new Error(`Unsupported easing: ${ease}`);
  if (ease.startsWith('linear(')) {
    const at = t * (args.length - 1);
    const i = Math.min(Math.floor(at), args.length - 2);
    return args[i] + (args[i + 1] - args[i]) * (at - i);
  }
  const [x1, y1, x2, y2] = args;
  const bezier = (a: number, b: number, u: number) => 3 * a * u * (1 - u) ** 2 + 3 * b * u * u * (1 - u) + u ** 3;
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 30; i++) {
    const mid = (lo + hi) / 2;
    if (bezier(x1, x2, mid) < t) lo = mid;
    else hi = mid;
  }
  return bezier(y1, y2, lo);
}

/** An easing held for each of a move's frames: a CSS linear() staircase, so it still runs off the main thread. */
const stairs = new Map<string, string>();
function stepped(ease: string, frames: number) {
  const key = `${frames} ${ease}`;
  let css = stairs.get(key);
  if (!css) {
    const pct = (i: number) => `${+((i / frames) * 100).toFixed(2)}%`;
    const steps = Array.from({ length: frames }, (_, i) => `${+progress(ease, i / frames).toFixed(3)} ${pct(i)} ${pct(i + 1)}`);
    css = `linear(${steps.join(',')},1)`;
    stairs.set(key, css);
  }
  return css;
}

export type Rect = { x: number; y: number; w: number; h: number; rad: number };
/** o opacity, x/y px, s scale, sx/sy scale per axis, r / rx rotation in degrees, d stroke-dashoffset */
export type Pose = { o?: number; x?: number; y?: number; s?: number; sx?: number; sy?: number; r?: number; rx?: number; d?: number };
export type Key = [start: number, end: number, pose: Pose, ease?: string];
export type RectKey = [start: number, end: number, rect: Partial<Rect>, ease?: string];
/** Styles for the pieces of one morphing surface; render them with <Surface>. */
export type SurfaceParts = { pieces: CSSProperties[]; shade: CSSProperties };

const REST = { o: 1, x: 0, y: 0, s: 1, sx: 1, sy: 1, r: 0, rx: 0, d: 0 };
const TRANSFORM = ['x', 'y', 's', 'sx', 'sy', 'r', 'rx'] as const;
const n = (v: number) => +v.toFixed(4);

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
        if (uses('sx') || uses('sy')) t.push(`scale(${n(p.sx)},${n(p.sy)})`);
        css.push(`transform:${t.join(' ')}`);
      }
      if (uses('d')) css.push(`stroke-dashoffset:${n(p.d)}`);
      return css.join(';');
    };

    let pose = { ...REST, ...start };
    let last = 0; // seconds, as written
    let lastFrame = 0;
    const first = frame(pose);
    const stops: string[] = [];
    const total = Math.round(dur * FPS);
    const stop = (f: number, ease: string) =>
      stops.push(`${n((f / total) * 100)}%{${frame(pose)};animation-timing-function:${ease}}`);
    if (keys[0]?.[0] !== 0) stop(0, EASE.linear);
    for (const [from, to, p, ease = EASE.out] of keys) {
      if (from < last || to <= from || to > dur) throw new Error(`${name}: key ${from}–${to} overlaps or runs past the loop`);
      // Snap to frames; a move shorter than a frame still takes one
      const start = Math.max(Math.round(from * FPS), lastFrame);
      const end = Math.max(Math.round(to * FPS), start + 1);
      if (end > total) throw new Error(`${name}: key ${from}–${to} runs past the last frame`);
      stop(start, stepped(ease, end - start));
      pose = { ...pose, ...p };
      stop(end, EASE.linear);
      last = to;
      lastFrame = end;
    }
    if (frame(pose) !== first) throw new Error(`${name}: ends on "${frame(pose)}", starts on "${first}"`);
    if (lastFrame < total) stop(total, EASE.linear);

    blocks.push(`@keyframes ${name}{${stops.join('')}}`);
    return { animation: `${name} ${dur}s ease infinite both`, transformOrigin: origin };
  }

  /**
   * A rounded rectangle that morphs between rects using transforms alone: two crossed bars and
   * four corner circles in one flat colour. Every piece moves linearly with the rect, so they
   * stay locked together through any easing. Pieces are authored at their largest size and
   * scaled down, which keeps the edges sharp. `shade` is the drop shadow: a soft strip along the
   * bottom edge. A blurred box-shadow would be a layer larger than the surface itself, and with
   * several loops on screen those cost more to draw than everything else together.
   */
  function surface(start: Rect, moves: RectKey[], { reset, depth = 150 }: { reset?: number; depth?: number } = {}): SurfaceParts {
    const rects = [start];
    for (const [, , rect] of moves) rects.push({ ...rects[rects.length - 1], ...rect });
    const W = Math.max(...rects.map((r) => r.w));
    const H = Math.max(...rects.map((r) => r.h));
    const R = Math.max(...rects.map((r) => r.rad));
    const part = (width: number, height: number, at: (r: Rect) => Pose): CSSProperties => ({
      width,
      height,
      ...layer(at(rects[0]), moves.map(([a, b, , ease], i): Key => [a, b, at(rects[i + 1]), ease]), { reset, origin: '0 0' }),
    });
    const bars = [
      part(W, H, (r) => ({ x: r.x + r.rad, y: r.y, sx: (r.w - 2 * r.rad) / W, sy: r.h / H })),
      part(W, H, (r) => ({ x: r.x, y: r.y + r.rad, sx: r.w / W, sy: (r.h - 2 * r.rad) / H })),
    ];
    const corners = [
      [0, 0],
      [1, 0],
      [0, 1],
      [1, 1],
    ].map(([i, j]) => ({
      borderRadius: '50%',
      ...part(2 * R, 2 * R, (r) => ({ x: r.x + i * (r.w - 2 * r.rad), y: r.y + j * (r.h - 2 * r.rad), s: r.rad / R })),
    }));
    return {
      pieces: R ? [...bars, ...corners] : [bars[0]],
      shade: part(W, depth, (r) => ({ x: r.x, y: r.y + r.h - depth / 2, sx: r.w / W })),
    };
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

  return { layer, surface, show, press, ripple, css: () => blocks.join('\n') };
}
