// Plate: org-session. Story angle (recommended): "one session: keys and voice land in the same line of text; the engines behind it swap".
// Composition: Big Object (a three-room cross-section: input -> session -> your app; two engine cartridges pulled out above). Design language: cutaway.
import { doc, T, TL, R, wall, callout, typist, pipeH, placard, frame, caption, write, col } from './lib.mjs';
import { cart, keyboard, mic, toggleX, appWindow } from './helpers-org.mjs';

const W = 1200, H = 630;

const S = {
  zh: {
    title: '拼说', tagline: '拼音和语音,同一个会话', sub: '后端可替换的输入法',
    rooms: ['输入', '同一个会话', '你的应用'],
    pinyin: '拼音', voice: '语音', noSwitch: '不用切换', tok: ['今天', '下午', '开会'],
    cartTop: '可替换的引擎', cartA: '拼音引擎', cartB: '语音引擎',
    legend: ['拼音', '语音'],
    caps: [['按键和说话', '两种输入方式都在这里进来'], ['一个会话', '拼音和语音接在同一行文字里'], ['上屏', '结果直接落进你正在用的应用']],
    foot: '示意图 · 例句仅作演示',
  },
  en: {
    title: 'Pinshuo', tagline: 'Pinyin and voice, one session', sub: 'An input method with swappable engines',
    rooms: ['Input', 'One session', 'Your app'],
    pinyin: 'Pinyin', voice: 'Voice', noSwitch: 'No mode switch', tok: ['今天', '下午', '开会'],
    cartTop: 'swappable engines', cartA: 'Pinyin engine', cartB: 'Voice engine',
    legend: ['pinyin', 'voice'],
    caps: [['Keys and voice', 'Both ways of typing come in here'], ['One session', 'Pinyin and voice fill the same line'], ['Committed', 'The text lands in the app you are using']],
    foot: 'Schematic · the example sentence is illustrative',
  },
};

function build(lang) {
  const t = S[lang];
  const zh = lang === 'zh';
  const o = [];
  o.push(frame(W, H, ''));

  // placard
  o.push(placard(40, 40, 520, 176));
  o.push(T(68, 124, t.title, { size: zh ? 80 : 68, cls: 'd' }));
  o.push(T(68, 168, t.tagline, { size: zh ? 25 : 24, w: 700 }));
  o.push(T(68, 198, t.sub, { size: 16, c: 'muted' }));

  // exploded engine cartridges (the "swappable" idea)
  o.push(T(720, 66, t.cartTop, { size: 15, w: 700, a: 'middle' }));
  o.push(cart(650, 82, 130, 70, t.cartA, 4, zh ? 21 : 17));
  o.push(cart(790, 82, 130, 70, t.cartB, 1, zh ? 21 : 17));
  o.push(`<path d="M650 156V312M790 156V312" stroke="var(--ink)" stroke-width="1.2" stroke-dasharray="6 5" marker-end="url(#arr)"/>`);
  // legend
  o.push(R(930, 86, 18, 18, { c: 4, op: 0.6, stroke: 1.2 }), T(956, 101, t.legend[0], { size: 15, w: 600 }));
  o.push(R(930, 116, 18, 18, { c: 1, op: 0.6, stroke: 1.2 }), T(956, 131, t.legend[1], { size: 15, w: 600 }));

  // hall
  const HY = 250, HH = 236, IY = HY + 12, IH = HH - 24, floor = HY + HH - 12;
  const rooms = [{ x: 52, w: 360, c: 2 }, { x: 422, w: 420, c: 3 }, { x: 852, w: 296, c: 4 }];
  o.push('<g data-hero>');
  o.push(`<rect x="40" y="${HY}" width="1120" height="${HH}" fill="url(#hatch)" stroke="var(--ink)" stroke-width="3"/>`);
  rooms.forEach((r) => {
    o.push(`<rect x="${r.x}" y="${IY}" width="${r.w}" height="${IH}" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.5"/>`);
    o.push(`<rect x="${r.x}" y="${IY}" width="${r.w}" height="${IH}" fill="${col(r.c)}" fill-opacity=".16"/>`);
    o.push(`<path d="M${r.x} ${floor}H${r.x + r.w}" stroke="var(--ink)" stroke-width="2"/>`);
  });
  o.push(`<rect x="422" y="${IY}" width="420" height="16" fill="url(#ridge)"/>`);
  rooms.forEach((r, i) => o.push(T(r.x + 44, IY + 36, t.rooms[i], { size: zh ? 24 : 22, cls: 'd' })));

  // room 1: keyboard (pinyin) + microphone (voice)
  o.push(keyboard(70, 322, 4, ['1:3', '1:4', '2:2', '0:8']));
  o.push(T(70, 424, t.pinyin, { size: 16, w: 700 }));
  o.push(mic(330, 318, 1));
  o.push(T(330, 424, t.voice, { size: 16, w: 700, a: 'middle' }));
  o.push(typist(262, floor, 0.55));

  // room 2: the one session — a single line of tokens, colored by where each came from
  const tokC = [4, 1, 4];
  const tw = 112, gap = 10, x0 = 452;
  t.tok.forEach((w, i) => {
    const x = x0 + i * (tw + gap);
    o.push(R(x, 336, tw, 54, { c: tokC[i], op: 0.5 }));
    o.push(`<rect x="${x}" y="336" width="${tw}" height="8" fill="url(#hatch)" stroke="var(--ink)" stroke-width="1"/>`);
    o.push(T(x + tw / 2, 376, w, { size: 28, cls: 'd', a: 'middle' }));
    o.push(T(x + tw / 2, 410, tokC[i] === 4 ? t.pinyin : t.voice, { size: 15, w: 600, a: 'middle' }));
  });
  o.push(`<path d="M${x0 + 3 * (tw + gap) - 4} 363h12" stroke="var(--ink)" stroke-width="2" marker-end="url(#arr)"/>`);
  o.push(toggleX(484, 432));
  o.push(T(560, 451, t.noSwitch, { size: 16, w: 700 }));

  // room 3: the app window with the committed line
  o.push(appWindow(874, 324, 252, 96, 2));
  o.push(T(886, 380, '今天下午开会', { size: 28, cls: 'd' }));
  o.push(`<rect x="1054" y="360" width="2.4" height="26" fill="var(--ink)"/>`);
  o.push(`<path d="M886 400h160M886 410h100" stroke="var(--ink-muted)" stroke-width="2" stroke-opacity=".4"/>`);

  // pipes between rooms
  [412, 842].forEach((x) => o.push(wall(x, HY, 10, HH)));
  o.push(pipeH(372, 452, floor - 14, 14, 2));
  o.push(pipeH(808, 882, floor - 14, 14, 2));
  o.push('</g>');
  o.push(`<rect x="40" y="${HY + HH}" width="1120" height="16" fill="url(#hatch)" stroke="var(--ink)" stroke-width="1.5"/>`);

  // callouts + captions
  [2, 3, 4].forEach((c, i) => {
    o.push(callout(i + 1, rooms[i].x + 20, IY + 25, c));
    o.push(caption(52 + i * 372, 536, i + 1, c, t.caps[i][0], [t.caps[i][1]], { size: 15, lh: 21, leadSize: 17 }));
  });
  o.push(T(1148, 600, t.foot, { size: 13, c: 'muted', a: 'end' }));

  return doc({ title: t.title, lang, W, H, body: o.join('\n'), comment: 'Story: one session. Composition: Big Object (three-room cutaway). Design language: cutaway.' });
}

for (const lang of ['zh', 'en']) write(`out/org-session.${lang}.html`, build(lang));
console.log('built org-session');
