// Extra drawing helpers for the Pinshuo organization plates (cutaway language, see lib.mjs).
import { T, R, col } from './lib.mjs';

/** swappable engine cartridge, colored by slot c. (cx, y) = top center. */
export function cart(cx, y, w, h, label, c = 4, size = 20, dashed = false) {
  const x = cx - w / 2;
  const dash = dashed ? ' stroke-dasharray="6 4"' : '';
  let s = `<rect x="${x}" y="${y + 16}" width="${w}" height="${h - 16}" fill="${col(c)}" fill-opacity="${dashed ? 0.12 : 0.5}" stroke="var(--ink)" stroke-width="1.5"${dash}/>`;
  s += `<rect x="${x}" y="${y}" width="${w}" height="16" fill="${col(c)}" fill-opacity="${dashed ? 0.2 : 0.8}" stroke="var(--ink)" stroke-width="1.5"${dash}/>`;
  for (let i = 0; i < 6; i++) s += `<rect x="${x + 14 + i * ((w - 28) / 6)}" y="${y + h - 8}" width="8" height="8" fill="var(--ink)" fill-opacity="${dashed ? 0.3 : 0.55}"/>`;
  s += T(cx, y + 16 + (h - 24) / 2 + 6, label, { size, cls: 'd', a: 'middle' });
  return s;
}

/** computer keyboard, top-left (x,y); `hot` is a set of "row:index" keys drawn in color c. */
export function keyboard(x, y, c = 4, hot = []) {
  const rows = [10, 9, 7];
  let s = `<rect x="${x}" y="${y}" width="170" height="74" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.5"/>`;
  rows.forEach((n, r) => {
    const x0 = x + 9 + r * 8;
    for (let i = 0; i < n; i++) {
      const on = hot.includes(`${r}:${i}`);
      s += `<rect x="${x0 + i * 15}" y="${y + 9 + r * 18}" width="12" height="13" fill="${on ? col(c) : 'var(--bg)'}" fill-opacity="${on ? 0.75 : 1}" stroke="var(--ink)" stroke-width="1"/>`;
    }
  });
  s += `<rect x="${x + 36}" y="${y + 9 + 3 * 18}" width="98" height="10" fill="var(--bg)" stroke="var(--ink)" stroke-width="1"/>`;
  return s;
}

/** condenser microphone with sound arcs, centered on (cx, y) = top of the capsule. */
export function mic(cx, y, c = 1) {
  return `<rect x="${cx - 13}" y="${y}" width="26" height="46" rx="13" fill="${col(c)}" fill-opacity=".55" stroke="var(--ink)" stroke-width="1.5"/>
<path d="M${cx - 6} ${y + 10}h12M${cx - 6} ${y + 18}h12M${cx - 6} ${y + 26}h12" stroke="var(--ink)" stroke-opacity=".5" stroke-width="1.2"/>
<path d="M${cx - 22} ${y + 28}a22 22 0 0 0 44 0M${cx} ${y + 50}v16M${cx - 12} ${y + 66}h24" fill="none" stroke="var(--ink)" stroke-width="1.6" stroke-linecap="round"/>
<path d="M${cx + 30} ${y + 12}q9 12 0 24M${cx + 40} ${y + 6}q15 18 0 36M${cx - 30} ${y + 12}q-9 12 0 24M${cx - 40} ${y + 6}q-15 18 0 36" fill="none" stroke="${col(c)}" stroke-width="2" stroke-linecap="round"/>`;
}

/** a small toggle switch with a red cross over it ("no mode switch"). (x,y) = top-left, 56x26 */
export function toggleX(x, y) {
  return `<rect x="${x}" y="${y}" width="56" height="26" rx="13" fill="var(--surface-2)" stroke="var(--ink)" stroke-width="1.5"/>
<circle cx="${x + 13}" cy="${y + 13}" r="9" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.3"/>
<path d="M${x - 6} ${y - 6}L${x + 62} ${y + 32}M${x + 62} ${y - 6}L${x - 6} ${y + 32}" stroke="${col(1)}" stroke-width="3.2" stroke-linecap="round"/>`;
}

/** app window with a title bar. (x,y) top-left. */
export function appWindow(x, y, w, h, c = 2) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.5"/>
<rect x="${x}" y="${y}" width="${w}" height="16" fill="${col(c)}" fill-opacity=".5" stroke="var(--ink)" stroke-width="1.5"/>
<circle cx="${x + 10}" cy="${y + 8}" r="3" fill="var(--ink)" fill-opacity=".6"/><circle cx="${x + 21}" cy="${y + 8}" r="3" fill="var(--ink)" fill-opacity=".6"/><circle cx="${x + 32}" cy="${y + 8}" r="3" fill="var(--ink)" fill-opacity=".6"/>`;
}

/** cloud outline, centered (cx,cy), about 46x26 */
export function cloud(cx, cy, c = 1) {
  return `<path d="M${cx - 18} ${cy + 11}a9 9 0 0 1 -1 -17a12 12 0 0 1 22 -4a10 10 0 0 1 4 21z" fill="${col(c)}" fill-opacity=".3" stroke="var(--ink)" stroke-width="1.4" stroke-linejoin="round"/>`;
}

/** audio waveform bars, in a box x..x+w centered on cy, amplitude profile `amps` (0..1) */
export function wave(x, cy, w, amps, c = 1, hmax = 30) {
  const step = w / amps.length;
  return amps.map((a, i) => `<rect x="${(x + i * step + 1).toFixed(1)}" y="${(cy - a * hmax).toFixed(1)}" width="${(step - 3).toFixed(1)}" height="${(a * hmax * 2).toFixed(1)}" fill="${col(c)}" fill-opacity=".7" stroke="var(--ink)" stroke-width=".8"/>`).join('');
}

/** small label chip: tinted rectangle with text, left edge x, baseline-centered at cy. */
export function chip(x, cy, text, w, c = 4, size = 13, op = 0.45) {
  return `<rect x="${x}" y="${cy - 11}" width="${w}" height="22" fill="${col(c)}" fill-opacity="${op}" stroke="var(--ink)" stroke-width="1"/>${T(x + w / 2, cy + 5, text, { size, w: 700, a: 'middle' })}`;
}

/** straight arrow with the plate's arrow head, optional dash. */
export function arrow(x1, y1, x2, y2, dash = '') {
  return `<path d="M${x1} ${y1}L${x2} ${y2}" fill="none" stroke="var(--ink)" stroke-width="1.4"${dash ? ` stroke-dasharray="${dash}"` : ''} marker-end="url(#arr)"/>`;
}

/** check mark in a circle, center (x,y) */
export function tick(x, y, c = 4, r = 11) {
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="${col(c)}" fill-opacity=".6" stroke="var(--ink)" stroke-width="1.3"/><path d="M${x - 5} ${y}l4 4l7 -8" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`;
}
