import type { Work } from "@/works";

/**
 * Paints the opening screen. Every work has a "scene" (its colour across the whole
 * hero, with the painting on it). A brush stroke is a bundle of bristle lines whose
 * paint is the scene underneath the next one, so strokes uncover it in place.
 */
type Bristle = { at: number; lead: number; dry: number; seed: number; size: number };
type Scene = { slug: string; canvas: HTMLCanvasElement; paint: CanvasPattern };

const TILE = 840; // matches background-size of /relief.webp in globals.css
const CELL = 60;

const images = new Map<string, Promise<HTMLImageElement>>();
function load(src: string) {
  let image = images.get(src);
  if (!image) {
    image = new Promise((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => {
        images.delete(src);
        reject(new Error(`Could not load ${src}`));
      };
      el.src = src;
    });
    images.set(src, image);
  }
  return image;
}

const bristles = (n: number): Bristle[] =>
  Array.from({ length: n }, (_, i) => {
    const at = (i + Math.random() * 0.8) / n - 0.5;
    const rim = Math.abs(at * 2) ** 5; // the outer hairs run dry first
    return { at, lead: Math.random() - rim * 0.8, dry: 0.12 + rim * 0.5, seed: Math.random() * 1000, size: i % 3 };
  });

/** Whether a hair still carries paint this far along: slow waves, so it skips in long streaks, not dashes. */
const wet = (b: Bristle, along: number) =>
  0.5 + 0.28 * Math.sin(along / 97 + b.seed) + 0.22 * Math.sin(along / 41 + b.seed * 3) > b.dry;

const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2);

export function createPainter(canvas: HTMLCanvasElement, art: HTMLElement, onCovered: () => void) {
  const ctx = canvas.getContext("2d")!;
  const hand = bristles(54);
  const wide = bristles(72);
  let hairs: { x: number; y: number }[] | null = null;
  let angle = 0;
  let run = 0;
  let w = 0;
  let h = 0;
  let scale = 1;
  let box = { x: 0, y: 0, w: 0, h: 0 };
  let now: Scene | undefined;
  let next: Scene | undefined;
  let from: { x: number; y: number } | null = null;
  let covered = new Set<number>();
  let frame = 0;
  let job = 0;
  let finish: (() => void) | null = null;

  function measure() {
    const hero = canvas.getBoundingClientRect();
    const a = art.getBoundingClientRect();
    w = hero.width;
    h = hero.height;
    scale = Math.min(devicePixelRatio || 1, 1.5);
    box = { x: a.left - hero.left, y: a.top - hero.top, w: a.width, h: a.height };
  }

  function blank() {
    const c = document.createElement("canvas");
    c.width = Math.round(w * scale);
    c.height = Math.round(h * scale);
    const x = c.getContext("2d")!;
    x.scale(scale, scale);
    return [c, x] as const;
  }

  async function build(work: Work): Promise<Scene> {
    const stacked = box.w > w * 0.9;
    const [picture, relief, edge] = await Promise.all([
      load(work.views[0].src),
      load("/relief.webp"),
      load(stacked ? "/edge-down.webp" : "/edge-right.webp"),
    ]);
    const [c, x] = blank();
    x.fillStyle = work.ground;
    x.fillRect(0, 0, w, h);
    x.globalCompositeOperation = "overlay";
    for (let ty = 0; ty < h; ty += TILE) for (let tx = 0; tx < w; tx += TILE) x.drawImage(relief, tx, ty, TILE, TILE);
    x.globalCompositeOperation = "source-over";

    // The painting, cropped like object-fit: cover, ending in dry bristles instead of a straight cut
    const [cut, y] = blank();
    const zoom = Math.max(box.w / picture.width, box.h / picture.height);
    const [fx, fy] = stacked ? [0.5, 0.12] : [(work.focus ?? 50) / 100, 0.2];
    const sw = box.w / zoom;
    const sh = box.h / zoom;
    y.drawImage(picture, (picture.width - sw) * fx, (picture.height - sh) * fy, sw, sh, box.x, box.y, box.w, box.h);
    y.globalCompositeOperation = "destination-in";
    y.drawImage(edge, box.x, box.y, box.w, box.h);
    x.drawImage(cut, 0, 0, w, h);

    const paint = ctx.createPattern(c, "no-repeat")!;
    paint.setTransform(new DOMMatrix().scale(1 / scale));
    return { slug: work.slug, canvas: c, paint };
  }

  const fill = (s: Scene) => ctx.drawImage(s.canvas, 0, 0, w, h);

  /** Draws one short line per hair, all in the paint of scene s. Hairs are grouped by thickness to keep strokes few. */
  function drag(s: Scene, brush: Bristle[], size: number, hair: (b: Bristle, i: number) => [number, number, number, number] | null) {
    ctx.strokeStyle = s.paint;
    ctx.lineCap = "round";
    for (let k = 0; k < 3; k++) {
      ctx.lineWidth = (size / brush.length) * (0.8 + k * 0.6);
      ctx.beginPath();
      brush.forEach((b, i) => {
        const l = b.size === k && hair(b, i);
        if (!l) return;
        ctx.moveTo(l[0], l[1]);
        ctx.lineTo(l[2], l[3]);
      });
      ctx.stroke();
    }
  }

  function settle() {
    cancelAnimationFrame(frame);
    finish?.();
    finish = null;
  }

  return {
    /** Shows a work at once, with no brush. Used at the start and after a resize. */
    async set(work: Work) {
      const mine = ++job;
      settle();
      measure();
      next = undefined;
      covered = new Set();
      const scene = await build(work);
      if (mine !== job) return;
      canvas.width = scene.canvas.width;
      canvas.height = scene.canvas.height;
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      now = scene;
      fill(now);
    },

    /** Loads the brush with the work that comes next. */
    async ready(work: Work) {
      const mine = job;
      const scene = await build(work);
      if (mine === job && !finish) next = scene;
    },

    /** Sweeps a work across the whole screen. */
    async sweep(work: Work) {
      const mine = ++job;
      settle();
      const target = next?.slug === work.slug ? next : await build(work);
      if (mine !== job) return;
      next = undefined;
      from = hairs = null;
      covered = new Set();

      const size = Math.min(Math.max(h / 6, 110), 190);
      const count = Math.ceil(h / size) + 1;
      const passes = Array.from({ length: count }, (_, i) => ({
        y: i * size + (Math.random() - 0.5) * size * 0.3,
        tilt: (Math.random() - 0.5) * size * 0.9,
        back: i % 2 === 1,
        wait: i * 95 + Math.random() * 60,
        time: 620 + Math.random() * 240,
        done: 0,
      }));
      const end = Math.max(...passes.map((p) => p.wait + p.time));
      const start = performance.now();

      await new Promise<void>((resolve) => {
        finish = () => {
          now = target;
          fill(now);
          resolve();
        };
        const tick = (t: number) => {
          const ms = t - start;
          for (const p of passes) {
            const to = ease(Math.min(Math.max((ms - p.wait) / p.time, 0), 1));
            while (p.done < to) {
              const a = p.done;
              const b = Math.min(a + 0.04, to);
              const reach = w + size * 3;
              const spot = (k: number, hair: Bristle): [number, number] => {
                const u = k * reach - size * 2 + hair.lead * size * 1.1;
                const y = p.y + size / 2 + p.tilt * (u / w - 0.5) + Math.sin(u / 260 + p.wait) * size * 0.07;
                return [p.back ? w - u : u, y + hair.at * size * 1.45];
              };
              drag(target, wide, size * 1.45, (hair) =>
                wet(hair, a * reach + p.wait * 9) ? [...spot(a, hair), ...spot(b, hair)] : null,
              );
              p.done = b;
            }
          }
          if (ms > end) {
            // the last thin coat closes the gaps between bristles
            ctx.globalAlpha = 0.16;
            fill(target);
            ctx.globalAlpha = 1;
          }
          if (ms > end + 260) {
            finish?.();
            finish = null;
          } else frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      });
    },

    /** Follows the visitor's hand. */
    brush(x: number, y: number) {
      if (!next || finish) return void (from = hairs = null);
      if (from) {
        const size = Math.min(Math.max(w * 0.12, 84), 170);
        const step = Math.hypot(x - from.x, y - from.y);
        if (step < 3) return;
        // The brush turns gradually to stay across the direction of travel, and each hair trails from where it was
        const turn = Math.atan2(y - from.y, x - from.x) + Math.PI / 2;
        const swing = Math.atan2(Math.sin(turn - angle), Math.cos(turn - angle));
        angle = hairs ? angle + (Math.abs(swing) > Math.PI / 2 ? swing - Math.sign(swing) * Math.PI : swing) * Math.min(step / size, 1) * 0.7 : turn;
        const vx = Math.cos(angle) * size;
        const vy = Math.sin(angle) * size;
        const was = hairs;
        const ox = x - from.x;
        const oy = y - from.y;
        hairs = hand.map((b) => ({
          x: x + vx * b.at + (ox / step) * b.lead * 26,
          y: y + vy * b.at + (oy / step) * b.lead * 26,
        }));
        const to = hairs;
        run += step;
        if (was) drag(next, hand, size, (b, i) => (wet(b, run) ? [was[i].x, was[i].y, to[i].x, to[i].y] : null));
        const cols = Math.ceil(w / CELL);
        const steps = Math.ceil(step / CELL) + 1;
        for (let k = 0; k <= steps; k++)
          for (const off of [-0.35, 0, 0.35]) {
            const cx = Math.floor((from.x + ((x - from.x) * k) / steps + vx * off) / CELL);
            const cy = Math.floor((from.y + ((y - from.y) * k) / steps + vy * off) / CELL);
            if (cx >= 0 && cy >= 0 && cx < cols && cy * CELL < h) covered.add(cy * cols + cx);
          }
        if (covered.size > (w * h) / CELL ** 2 / 2) {
          covered = new Set();
          onCovered();
        }
      }
      from = { x, y };
    },
    lift() {
      from = hairs = null;
    },
    size: () => [canvas.clientWidth, canvas.clientHeight].join(),
    stop() {
      job++;
      settle();
    },
  };
}
