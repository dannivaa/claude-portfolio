/**
 * Lets one loop play at a time. The hovered card has the stage; without a hover it goes to the
 * visible card closest to the middle of the screen.
 */
type Entry = { el: HTMLElement; visible: boolean; onChange: (active: boolean) => void };

const entries = new Set<Entry>();
let hovered: Entry | null = null;
let active: Entry | null = null;
let queued = 0;

function direct() {
  queued = 0;
  let next = hovered?.visible ? hovered : null;
  if (!next) {
    let best = Infinity;
    const middle = window.innerHeight / 2;
    for (const entry of entries) {
      if (!entry.visible) continue;
      const box = entry.el.getBoundingClientRect();
      const distance = Math.abs(box.top + box.height / 2 - middle);
      // A pixel of slack, so cards sharing a row resolve to the first one
      if (distance < best - 1) {
        best = distance;
        next = entry;
      }
    }
  }
  if (next === active) return;
  active?.onChange(false);
  active = next;
  active?.onChange(true);
}

function queue() {
  if (!queued) queued = requestAnimationFrame(direct);
}

export function joinStage(el: HTMLElement, onChange: Entry['onChange']) {
  const entry: Entry = { el, visible: false, onChange };
  const enter = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    hovered = entry;
    queue();
  };
  const leave = () => {
    if (hovered === entry) hovered = null;
    queue();
  };
  if (!entries.size) window.addEventListener('scroll', queue, { passive: true });
  entries.add(entry);
  el.addEventListener('pointerenter', enter);
  el.addEventListener('pointerleave', leave);

  return {
    setVisible(visible: boolean) {
      entry.visible = visible;
      queue();
    },
    leave() {
      el.removeEventListener('pointerenter', enter);
      el.removeEventListener('pointerleave', leave);
      entries.delete(entry);
      if (hovered === entry) hovered = null;
      if (active === entry) active = null;
      if (!entries.size) window.removeEventListener('scroll', queue);
      queue();
    },
  };
}
