/** Anything the reader does takes the page over from a running glide. */
const TAKEOVERS = ['wheel', 'touchstart', 'pointerdown', 'keydown', 'popstate'] as const;

let stop: (() => void) | undefined;

/**
 * Scrolls the page to an element, or to the top with null. Browsers take over a second for
 * a long `behavior: 'smooth'` scroll and don't let you change it; this takes 280 to 450ms.
 */
export function glideTo(target: Element | null) {
  stop?.();
  const from = window.scrollY;
  const margin = target ? parseFloat(getComputedStyle(target).scrollMarginTop) || 0 : 0;
  // Read again on every frame, in case something above the target changes height on the way
  const destination = () => {
    if (!target) return 0;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    return Math.min(Math.max(target.getBoundingClientRect().top + window.scrollY - margin, 0), max);
  };

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.scrollTo({ top: destination(), behavior: 'instant' });
    return;
  }

  const duration = Math.min(280 + Math.abs(destination() - from) * 0.05, 450);
  const listeners = new AbortController();
  let frame = 0;
  let start: number | undefined;
  stop = () => {
    cancelAnimationFrame(frame);
    listeners.abort();
    stop = undefined;
  };
  for (const type of TAKEOVERS) {
    window.addEventListener(type, () => stop?.(), { passive: true, signal: listeners.signal });
  }

  const step = (now: number) => {
    start ??= now;
    const t = Math.min((now - start) / duration, 1);
    const eased = 1 - (1 - t) ** 3;
    window.scrollTo({ top: from + (destination() - from) * eased, behavior: 'instant' });
    if (t < 1) frame = requestAnimationFrame(step);
    else stop?.();
  };
  frame = requestAnimationFrame(step);
}
