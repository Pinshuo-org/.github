// Plate: org-multi. Story angle (recommended): "several engines work at once, the Gateway keeps the best: pinyin is fused into one list, voice is merged or put to a vote".
// Composition: Big Object (a two-storey cutaway: pinyin floor above, voice floor below). Design language: cutaway.
// Facts: Pinshuo.Docs product-overview, architecture/multi-engine-pinyin, architecture/multi-engine-speech. Candidate words and the example sentence are illustrative.
import { doc, T, TL, R, wall, callout, walker, placard, frame, write, col } from './lib.mjs';
import { clock } from './helpers-overview.mjs';
import { chip, arrow, tick, wave } from './helpers-org.mjs';

const W = 1200, H = 760;

const S = {
  zh: {
    title: '多个引擎,优选', stand: ['几个引擎同时工作,', 'Gateway 再从中挑出最好的。'],
    legend: ['拼音', '语音'],
    f1: '拼音:融合成一份候选', f2: '语音:一致就合并,不一致就问你',
    eng: ['引擎 A', '引擎 B', '引擎 C · 掉队'], fuse: '融合', fuseSub: ['覆盖度 · 多数一致 · 名次'],
    cardTitle: '候选', maj: '多数一致', big: '3 × 5', bigSub: ['前三页,', '每页五项候选'],
    lane: ['引擎 1', '引擎 2', '引擎 3'], norm: '归一', normSub: ['去标点', '同音字归并', '数字写法统一'],
    agree: '一致', differ: '不一致', commit: '直接上屏', choice: '选择卡',
    clockTxt: ['倒计时最多 10 秒,', '到点自动选优先级最高的'],
    foot: '示意图 · 依据:文档站「多引擎拼音」「多引擎语音」· 候选词和例句仅作演示',
  },
  en: {
    title: 'Best of several engines', stand: ['Several engines work at once;', 'the Gateway keeps the best result.'],
    legend: ['pinyin', 'voice'],
    f1: 'Pinyin: fused into one list', f2: "Voice: merge if they agree, ask if they don't",
    eng: ['Engine A', 'Engine B', 'Engine C · lagging'], fuse: 'Fuse', fuseSub: ['coverage · majority · rank'],
    cardTitle: 'Candidates', maj: 'majority', big: '3 × 5', bigSub: ['top 3 pages,', '5 candidates each'],
    lane: ['Engine 1', 'Engine 2', 'Engine 3'], norm: 'Normalize', normSub: ['strip punctuation', 'merge homophones', 'unify numerals'],
    agree: 'agree', differ: 'differ', commit: 'commits at once', choice: 'Choice card',
    clockTxt: ['Up to a 10 s countdown,', 'then the top priority wins'],
    foot: 'Schematic · source: the docs “Multi-engine pinyin” and “Multi-engine voice” · candidates and sentence are illustrative',
  },
};

function build(lang) {
  const t = S[lang];
  const zh = lang === 'zh';
  const o = [];
  o.push(frame(W, H, ''));

  o.push(placard(40, 40, 520, 140));
  o.push(T(68, 100, t.title, { size: zh ? 46 : 36, cls: 'd' }));
  o.push(TL(68, 142, t.stand, { size: 19, lh: 27, w: 600 }));
  o.push(R(610, 62, 18, 18, { c: 4, op: 0.6, stroke: 1.2 }), T(636, 77, t.legend[0], { size: 15, w: 600 }));
  o.push(R(610, 92, 18, 18, { c: 1, op: 0.6, stroke: 1.2 }), T(636, 107, t.legend[1], { size: 15, w: 600 }));

  // building: two storeys
  const BY = 216, BH = 454;
  const f1 = { y: 228, h: 204, floor: 420 }, f2 = { y: 446, h: 212, floor: 646 };
  o.push('<g data-hero>');
  o.push(`<rect x="40" y="${BY}" width="1120" height="${BH}" fill="url(#hatch)" stroke="var(--ink)" stroke-width="3"/>`);
  [[f1, 4], [f2, 1]].forEach(([f, c]) => {
    o.push(`<rect x="52" y="${f.y}" width="1096" height="${f.h}" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.5"/>`);
    o.push(`<rect x="52" y="${f.y}" width="1096" height="${f.h}" fill="${col(c)}" fill-opacity=".15"/>`);
    o.push(`<path d="M52 ${f.floor}H1148" stroke="var(--ink)" stroke-width="2"/>`);
  });
  o.push(wall(52, 432, 1096, 14));
  o.push(callout(1, 74, 256, 4), T(96, 263, t.f1, { size: zh ? 23 : 21, cls: 'd' }));
  o.push(callout(2, 74, 474, 1), T(96, 481, t.f2, { size: zh ? 23 : 21, cls: 'd' }));

  // ---- floor 1: pinyin ----
  const ey = [286, 330, 374];
  t.eng.forEach((n, i) => {
    const late = i === 2;
    o.push(`<rect x="70" y="${ey[i]}" width="160" height="38" fill="${late ? 'var(--de-emphasis)' : col(4)}" fill-opacity="${late ? 0.5 : 0.5}" stroke="var(--ink)" stroke-width="1.5"${late ? ' stroke-dasharray="6 4"' : ''}/>`);
    o.push(T(82, ey[i] + 25, n, { size: 15.5, w: 700, c: late ? 'muted' : 'ink' }));
  });
  o.push(arrow(232, 305, 326, 328));
  o.push(arrow(232, 349, 326, 352));
  o.push(`<path d="M232 393H290" stroke="var(--ink-muted)" stroke-width="1.4" stroke-dasharray="5 4" fill="none"/><path d="M291 386l14 14M305 386l-14 14" stroke="${col(1)}" stroke-width="2.6" stroke-linecap="round"/>`);
  // funnel
  o.push(`<path d="M330 282H470L500 326V362L470 390H330Z" fill="${col(3)}" fill-opacity=".45" stroke="var(--ink)" stroke-width="1.6" stroke-linejoin="round"/>`);
  o.push(`<path d="M330 282H470L500 326V362L470 390H330Z" fill="url(#ridge)"/>`);
  o.push(T(405, 342, t.fuse, { size: zh ? 24 : 22, cls: 'd', a: 'middle' }));
  o.push(T(415, 410, t.fuseSub[0], { size: 13.5, c: 'muted', a: 'middle' }));
  o.push(arrow(504, 352, 548, 352));
  // candidate card
  const cx0 = 552, cw = 250, cy0 = 272;
  o.push(R(cx0, cy0, cw, 142, { c: 'bg', op: 1, stroke: 1.5 }));
  o.push(`<rect x="${cx0}" y="${cy0}" width="${cw}" height="20" fill="${col(2)}" fill-opacity=".5" stroke="var(--ink)" stroke-width="1.5"/>`);
  o.push(T(cx0 + 10, cy0 + 15, t.cardTitle, { size: 13, w: 700 }));
  o.push(`<circle cx="${cx0 + cw - 44}" cy="${cy0 + 10}" r="4" fill="var(--ink)"/><circle cx="${cx0 + cw - 30}" cy="${cy0 + 10}" r="4" fill="none" stroke="var(--ink)" stroke-width="1.2"/><circle cx="${cx0 + cw - 16}" cy="${cy0 + 10}" r="4" fill="none" stroke="var(--ink)" stroke-width="1.2"/>`);
  const cands = [['你好', 'maj'], ['拟好', 'A'], ['你号', 'B'], ['泥好', 'A'], ['尼好', 'B']];
  cands.forEach(([w, src], i) => {
    const ry = cy0 + 20 + i * 24;
    if (i === 0) o.push(`<rect x="${cx0 + 1}" y="${ry}" width="${cw - 2}" height="24" fill="${col(3)}" fill-opacity=".3"/>`);
    o.push(T(cx0 + 10, ry + 17, String(i + 1), { size: 13.5, w: 700, c: 'muted' }));
    o.push(T(cx0 + 32, ry + 18, w, { size: 18, w: 600 }));
    if (src === 'maj') o.push(chip(cx0 + cw - 84, ry + 12, t.maj, 74, 4, 13));
    else o.push(chip(cx0 + cw - 34, ry + 12, src, 24, src === 'A' ? 4 : 5, 13, 0.4));
  });
  // hero numbers
  o.push(T(830, 346, t.big, { size: 84, cls: 'd' }));
  o.push(TL(836, 374, t.bigSub, { size: 16, lh: 21, w: 600 }).replace('<text ', '<text data-overlap-ok '));

  // ---- floor 2: voice ----
  const ly = [498, 542, 586];
  const amps = [[.3, .6, .9, .5, .8, .4, .7, .3], [.4, .7, .5, .9, .6, .8, .3, .5], [.2, .5, .8, .6, .9, .5, .4, .3]];
  t.lane.forEach((n, i) => {
    o.push(R(70, ly[i], 190, 36, { c: 1, op: 0.3 }));
    o.push(T(80, ly[i] + 24, n, { size: 14, w: 700 }));
    o.push(wave(150, ly[i] + 18, 100, amps[i], 1, 12));
    o.push(`<path d="M262 ${ly[i] + 18}L284 560" stroke="var(--ink)" stroke-width="1.2" fill="none"/>`);
  });
  o.push(R(286, 512, 138, 96, { c: 3, op: 0.4 }));
  o.push(`<rect x="286" y="512" width="138" height="9" fill="url(#hatch)" stroke="var(--ink)" stroke-width="1"/>`);
  o.push(T(355, 544, t.norm, { size: zh ? 22 : 19, cls: 'd', a: 'middle' }));
  o.push(TL(355, 566, t.normSub, { size: 13, lh: 16, a: 'middle', c: 'muted' }));
  // fork
  o.push(`<path d="M424 560H446V520H562" fill="none" stroke="var(--ink)" stroke-width="1.4" marker-end="url(#arr)"/>`);
  o.push(`<path d="M424 560H446V596H562" fill="none" stroke="var(--ink)" stroke-width="1.4" marker-end="url(#arr)"/>`);
  o.push(chip(458, 520, t.agree, zh ? 48 : 58, 4, 14, 0.6));
  o.push(chip(458, 596, t.differ, zh ? 58 : 58, 1, 14, 0.5));
  // top branch: straight commit
  o.push(R(566, 498, 240, 44, { c: 'bg', op: 1, stroke: 1.5 }));
  o.push(T(580, 530, '今天下午开会', { size: 22, cls: 'd' }));
  o.push(tick(782, 520, 4));
  o.push(T(826, 527, t.commit, { size: 16, w: 700 }));
  // bottom branch: choice card + countdown
  const kx = 566, ky = 560, kw = 240;
  o.push(R(kx, ky, kw, 78, { c: 'bg', op: 1, stroke: 1.5 }));
  o.push(`<rect x="${kx}" y="${ky}" width="${kw}" height="18" fill="${col(2)}" fill-opacity=".5" stroke="var(--ink)" stroke-width="1.5"/>`);
  o.push(T(kx + 10, ky + 14, t.choice, { size: 13, w: 700 }));
  ['今天下午开会', '今天下午开汇', '金天下午开会'].forEach((w, i) => {
    const ry = ky + 18 + i * 20;
    if (i === 0) o.push(`<rect x="${kx + 1}" y="${ry}" width="${kw - 2}" height="20" fill="${col(3)}" fill-opacity=".3"/>`);
    o.push(T(kx + 10, ry + 15, String(i + 1), { size: 13, w: 700, c: 'muted' }));
    o.push(T(kx + 30, ry + 15, w, { size: 14.5, w: 600 }));
  });
  o.push(clock(846, 598, 22));
  o.push(TL(884, 592, t.clockTxt, { size: 15, lh: 21, w: 600 }));
  o.push(walker(1112, f2.floor, 1.15, 2));

  o.push('</g>');
  o.push(`<rect x="40" y="${BY + BH}" width="1120" height="16" fill="url(#hatch)" stroke="var(--ink)" stroke-width="1.5"/>`);
  o.push(T(1148, 724, t.foot, { size: 13, c: 'muted', a: 'end' }));

  return doc({ title: t.title, lang, W, H, body: o.join('\n'), comment: 'Story: the best of several engines. Composition: Big Object (two-storey cutaway). Design language: cutaway.' });
}

for (const lang of ['zh', 'en']) write(`out/org-multi.${lang}.html`, build(lang));
console.log('built org-multi');
