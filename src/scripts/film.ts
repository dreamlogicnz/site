// "One job, start to finish", as one scene. Where all forty invoices are at any point in it.
// `s` is how far through the scene the visitor has scrolled, in screens: 0 is when it takes over the
// window. `t` is a clock, for the drifting about. The same `s` always gives the same picture, so it
// runs backwards as well as forwards.
import { sheet, blend, span, ease, out, mix, dice, STOPPED, type Sheet, type Gate } from './paper';

export const OF = 40;
// Which of the forty stop, in the order they come through.
const STOPS = [10, 21, 36];
// When each part happens, in screens.
export const AT = { arrive: -0.8, leave: 0.62, first: 1.06, last: 2.0, deal: 2.0, dealt: 2.62, forward: 3.02, end: 3.9 };
// Which words are showing: the first from the start, then one from each of these points on.
export const CUES = [0.78, 2.1, 3.06];
// And how far the three reasons have faded in under the last three.
export const reasons = (s: number) => span(s, AT.forward + 0.34, AT.forward + 0.56);

export interface Box { x: number; y: number; w: number; h: number }
// The window, the part of it the paper has to itself, and where the last three end up. All measured from the page.
// `unit` is one screen of scrolling in pixels, and `start` is where the scene is, in screens, at the top of the page.
export interface Stage { w: number; h: number; room: Box; spots: Box[]; unit: number; start: number }

export function layout({ room }: Stage) {
  // However many columns give the biggest invoices when all forty are laid out.
  let cols = 8, pitch = 0;
  for (let n = 5; n <= 10; n++) { const p = Math.min(room.w / n, room.h / Math.ceil(OF / n) / 1.4142); if (p > pitch) { pitch = p; cols = n; } }
  const size = Math.min(room.w * 0.66, room.h * 0.74, 540);
  return { cx: room.x, cy: room.y, rw: room.w / 2, rh: room.h / 2, cols, rows: Math.ceil(OF / cols), pitch, size, cloud: Math.min(room.h * 0.25, room.w * 0.36), lane: size * 0.5 };
}

const FACE = 0.66; // how far round the gate is turned while the invoices go through it
export function gateAt(s: number, st: Stage): Gate {
  const L = layout(st), on = ease(span(s, AT.leave, AT.first - 0.1)), off = ease(span(s, AT.last + 0.04, AT.last + 0.4));
  return {
    x: L.cx - L.rw * 0.1, y: L.cy, z: mix(-1400, 0, on) - off * 1500, rx: 0.12, ry: mix(3.2, FACE, on) + off * 2, rz: 0,
    size: L.size, knot: out(span(s, AT.last + 0.03, AT.last + 0.13)), glow: span(s, AT.first - 0.16, AT.first - 0.02) * (1 - span(s, AT.last, AT.last + 0.08)), a: span(on, 0.05, 0.4) * (1 - span(off, 0.5, 1)),
  };
}

// When sheet i goes through the gate.
const passes = (i: number) => mix(AT.first, AT.last, i / (OF - 1));

export function pose(i: number, s: number, t: number, st: Stage): Sheet {
  const L = layout(st), { cx, cy, rw, rh } = L, d = (n: number) => dice(i, n), c = (n: number) => d(n) - 0.5;
  const stop = STOPS.indexOf(i), art = stop < 0 ? (i * 5 + (i >> 3)) % STOPPED : STOPPED + stop;

  // 1. They come in from above and behind the viewer, and hang about in a loose crowd.
  const an = i * 2.39996 + t * 0.05, r = Math.sqrt((i + 0.6) / OF);
  const crowd = sheet({
    art, h: L.cloud * mix(0.85, 1.1, d(1)),
    x: cx + rw * 0.95 * r * Math.cos(an), y: cy + rh * 0.92 * r * Math.sin(an) + Math.sin(t * 0.7 + i) * 6, z: c(2) * rw * 1.5 - rw * 0.35,
    rx: c(3) * 1.5 + Math.sin(t * 0.6 + i * 1.7) * 0.12, ry: c(4) * 1.8 + Math.sin(t * 0.5 + i * 2.3) * 0.16, rz: c(5) * 1.1,
    bend: c(6) * 1.6 + Math.sin(t * 0.9 + i) * 0.12, dir: d(7) * 3.14,
  });
  if (s < AT.leave) {
    // Let go one after another, from above the top of the window. Nothing's in the air until somebody scrolls.
    const a = mix(Math.max(AT.arrive, st.start), 0, i / (OF - 1));
    if (s <= a) return { ...crowd, a: 0 };
    const from: Sheet = { ...crowd, x: crowd.x + c(8) * rw * 1.2, y: st.h * mix(0.75, 1.15, d(9)) + Math.max(0, -a) * st.unit, z: crowd.z + 500 + d(10) * 400, rx: crowd.rx + 2.4 * (d(11) < 0.5 ? -1 : 1), ry: crowd.ry + c(12) * 4, rz: crowd.rz + c(13) * 3, bend: crowd.bend * 1.8 };
    return blend(from, crowd, out(span(s, a, a + 0.6)));
  }

  // 2. Off into the distance, then back in single file: out of the dark, through the gate and past the viewer.
  const e = s - passes(i), G = gateAt(AT.first, st), go = Math.max((e * L.size * 0.36 * (OF - 1)) / (AT.last - AT.first), -L.size * 1.9);
  const nx = Math.sin(FACE), nz = Math.cos(FACE), z = go * nz;
  // Out of the dark. Where there are words to the left of the paper, it doesn't start until it's clear of them.
  const px = ((G.x + go * nx) * Math.max(st.w, st.h) * 1.55) / (Math.max(st.w, st.h) * 1.55 - z), edge = cx - rw;
  const seen = edge < -st.w / 2 + 60 ? span(z, -L.size * 1.45, -L.size * 0.85) : span(px - L.lane * 0.3, edge + 10, edge + rw * 0.3);
  const lane = sheet({
    art, h: L.lane, x: G.x + go * nx, y: G.y + Math.sin(t * 1.3 + i) * 3, z,
    rx: G.rx * 0.6, ry: FACE + Math.sin(t * 0.8 + i) * 0.04, rz: Math.sin(i * 2.1) * 0.03, bend: 0.2 + Math.sin(t + i) * 0.08, dir: 0,
    hot: stop < 0 ? 0 : span(go, 0, 30), a: seen,
  });
  const went = ease(span(s, AT.leave + d(14) * 0.1, AT.leave + 0.3 + d(14) * 0.14));
  let at = blend(crowd, lane, went);
  if (went < 1) at.z -= Math.sin(went * Math.PI) * L.size * 0.8;

  // 3. Thirty-seven are dealt into their places. The other three have one too, but they won't lie flat in it.
  const a = mix(AT.deal, AT.dealt - 0.3, i / (OF - 1)), dealt = span(s, a, a + 0.34);
  if (dealt > 0) {
    const col = i % L.cols, row = Math.floor(i / L.cols), lean = mix(0.5, 0.16, span(s, AT.deal, AT.forward));
    const gx = (col - (L.cols - 1) / 2) * L.pitch, gy = ((L.rows - 1) / 2 - row) * L.pitch * 1.4142, back = ease(span(s, AT.forward - 0.08, AT.forward + 0.5));
    const up = stop < 0 ? 0 : 1;
    const placed = sheet({
      art, h: L.pitch * 1.4142 * (up ? 1.16 : 0.88), x: cx + gx * Math.cos(lean), y: cy + gy * (1 - back * 0.25) + back * rh * 0.2 + up * Math.sin(t * 1.1 + i) * 2, z: gx * Math.sin(lean) + up * L.pitch * 0.7 - back * 900,
      rx: up * Math.sin(t * 0.8 + i) * 0.08, ry: -lean + up * Math.sin(t * 0.9 + i * 2) * 0.14, rz: up * [0.08, -0.07, 0.06][Math.max(stop, 0)],
      bend: up * 0.2, dir: 0.5, hot: up, tick: up ? 0 : out(span(dealt, 0.75, 1)), dim: back * 0.86, a: 1 - back * 0.65,
    });
    // From beyond the edge, on the side they left by.
    const from: Sheet = { ...placed, x: st.w * 0.5 + L.lane * 1.6, y: cy + rh * 0.5 - row * 14, z: L.size * 0.9, rx: 0.5, ry: 1.5, rz: -0.7, bend: 0.9, h: L.lane, tick: 0 };
    at = blend(from, placed, out(dealt));

    // 4. The three come forward, and whatever's wrong gets a ring round it.
    if (stop >= 0 && st.spots[stop]) {
      const spot = st.spots[stop], f = span(s, AT.forward + stop * 0.05, AT.forward + 0.4 + stop * 0.05), sway = Math.sin(t * 0.6 + stop * 2);
      const close = sheet({ art, hot: 1, x: spot.x, y: spot.y + sway * 2, h: spot.h, rz: [0.022, -0.018, 0.028][stop], rx: sway * 0.03, ry: Math.sin(t * 0.5 + stop) * 0.05, bend: 0.06, dir: 0.3 });
      at = blend(at, close, ease(f));
      at.z += Math.sin(f * Math.PI) * L.size * 0.4;
      at.ring = ease(span(s, AT.forward + 0.4 + stop * 0.07, AT.forward + 0.62 + stop * 0.07));
    }
  }
  return at;
}

export const all = (s: number, t: number, st: Stage) => Array.from({ length: OF }, (_, i) => pose(i, s, t, st));

// How many have been read, matched and stopped so far.
export function tally(s: number) {
  let read = 0, stopped = 0;
  for (let i = 0; i < OF; i++) if (s > passes(i)) { read++; if (STOPS.includes(i)) stopped++; }
  return { read, matched: read - stopped, stopped };
}
