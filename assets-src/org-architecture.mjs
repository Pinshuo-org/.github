// Plate: org-architecture. Story angle (recommended): "the frontend only talks to the Gateway; every engine is a container you can swap".
// Composition: Big Object (a three-room cutaway: native frontend -> Gateway -> backend containers; one new cartridge pulled out above the slot). Design language: cutaway.
// Facts: Pinshuo.Docs architecture/overview + product-overview (frontends, Gateway duties, backends). Nothing here claims real-desktop verification.
import { doc, T, TL, R, wall, callout, pipeH, placard, frame, caption, write, col } from './lib.mjs';
import { icons, cabin, container } from './helpers-overview.mjs';
import { cart, cloud, chip } from './helpers-org.mjs';

const W = 1200, H = 780;

const S = {
  zh: {
    title: '整体结构', stand: ['前端只连 Gateway;', '每个引擎是一个可以替换的容器。'],
    rooms: ['原生前端', 'Gateway', '后端'],
    fe: ['fcitx5', 'IBus', 'TSF'], feNote: 'Linux:fcitx5、IBus  ·  Windows:TSF', ui: ['界面辅助进程', '候选卡片、语音面板'],
    gw: ['登记', '路由', '健康检查', '降级', '优选'],
    rowPinyin: '拼音', rowVoice: '语音', yours: '你的引擎', local: '本机运行', cloudTag: '云服务',
    newTop: ['新后端 =', '一个容器 +', 'Gateway 里登记'],
    legend: ['拼音', '语音'],
    grpc: 'gRPC',
    caps: [
      ['原生前端', ['在你的机器上运行,', '收按键和语音键,', '把结果上屏。']],
      ['Gateway', ['登记后端、路由、', '健康检查、超时降级,', '并从多个引擎里优选。']],
      ['可替换的后端', ['每个引擎一个容器,', '可在本机、局域网或远端。', '换引擎不用改前端。']],
    ],
    foot: '示意图 · 依据:文档站「架构总览」· 图中只列出已有适配的引擎',
  },
  en: {
    title: 'How it fits together', stand: ['The frontend talks only to the Gateway;', 'every engine is a container you can swap.'],
    rooms: ['Native frontend', 'Gateway', 'Backends'],
    fe: ['fcitx5', 'IBus', 'TSF'], feNote: 'Linux: fcitx5, IBus  ·  Windows: TSF', ui: ['UI helper process', 'cards and voice panel'],
    gw: ['register', 'route', 'health', 'fallback', 'pick best'],
    rowPinyin: 'Pinyin', rowVoice: 'Voice', yours: 'your engine', local: 'runs locally', cloudTag: 'cloud',
    newTop: ['A new backend =', 'one container +', 'a Gateway entry'],
    legend: ['pinyin', 'voice'],
    grpc: 'gRPC',
    caps: [
      ['Native frontend', ['Runs on your machine,', 'takes keys and the voice key,', 'commits the result.']],
      ['Gateway', ['Registers backends, routes,', 'checks health, falls back on timeouts', 'and picks the best of several engines.']],
      ['Swappable backends', ['One container per engine: local,', 'on the LAN or remote.', 'Change an engine, not the frontend.']],
    ],
    foot: 'Schematic · source: the docs “Architecture overview” · only engines with an adapter are drawn',
  },
};

function build(lang) {
  const t = S[lang];
  const zh = lang === 'zh';
  const o = [];
  o.push(frame(W, H, ''));

  // placard
  o.push(placard(40, 40, 520, 160));
  o.push(T(68, 106, t.title, { size: zh ? 54 : 42, cls: 'd' }));
  o.push(TL(68, 146, t.stand, { size: 19, lh: 27, w: 600 }));

  // legend (empty-zone anchor)
  o.push(R(610, 66, 18, 18, { c: 4, op: 0.6, stroke: 1.2 }), T(636, 81, t.legend[0], { size: 15, w: 600 }));
  o.push(R(610, 96, 18, 18, { c: 1, op: 0.6, stroke: 1.2 }), T(636, 111, t.legend[1], { size: 15, w: 600 }));

  // hall
  const HY = 260, HH = 330, IY = HY + 12, IH = HH - 24, floor = HY + HH - 12;
  const rooms = [{ x: 52, w: 340, c: 4 }, { x: 402, w: 330, c: 3 }, { x: 742, w: 406, c: 1 }];
  o.push('<g data-hero>');
  o.push(`<rect x="40" y="${HY}" width="1120" height="${HH}" fill="url(#hatch)" stroke="var(--ink)" stroke-width="3"/>`);
  rooms.forEach((r) => {
    o.push(`<rect x="${r.x}" y="${IY}" width="${r.w}" height="${IH}" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.5"/>`);
    o.push(`<rect x="${r.x}" y="${IY}" width="${r.w}" height="${IH}" fill="${col(r.c)}" fill-opacity=".16"/>`);
    o.push(`<path d="M${r.x} ${floor}H${r.x + r.w}" stroke="var(--ink)" stroke-width="2"/>`);
  });
  o.push(`<rect x="402" y="${IY}" width="746" height="16" fill="url(#ridge)"/>`);
  rooms.forEach((r, i) => o.push(T(r.x + 44, IY + 36, t.rooms[i], { size: zh ? 24 : 21, cls: 'd' })));

  // room 1: native frontends (+ UI helper)
  const cy1 = 338;
  o.push(cabin(66, cy1, 150, 62, t.fe[0], 4, 17), cabin(228, cy1, 150, 62, t.fe[1], 4, 17));
  o.push(cabin(66, cy1 + 78, 150, 62, t.fe[2], 4, 17));
  o.push(T(66, cy1 + 160, t.feNote, { size: 14, c: 'muted' }));
  // UI helper: small separate process
  o.push(`<rect x="228" y="${cy1 + 78}" width="150" height="62" fill="${col(3)}" fill-opacity=".14" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="6 4"/>`);
  o.push(T(303, cy1 + 106, t.ui[0], { size: 16, w: 700, a: 'middle' }));
  o.push(T(303, cy1 + 126, t.ui[1], { size: 14, c: 'muted', a: 'middle' }));

  // room 2: Gateway duties as five small stations
  const gy = 340;
  const gIcons = [icons.session, icons.paging, icons.health, icons.fuse, icons.select];
  t.gw.forEach((lab, i) => {
    const col2 = i % 3, row = Math.floor(i / 3);
    const cx = 450 + col2 * 94 + 14, y = gy + row * 98;
    o.push(`<rect x="${cx - 38}" y="${y}" width="82" height="52" fill="var(--bg)" fill-opacity=".75" stroke="var(--ink)" stroke-width="1"/>`);
    o.push(gIcons[i](cx + 3, y + 26));
    o.push(T(cx + 3, y + 70, lab, { size: 14, w: 600, a: 'middle' }));
  });
  // contracts: two small gRPC plaques
  o.push(`<rect x="610" y="${gy + 98}" width="104" height="52" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.3"/>`);
  o.push(T(662, gy + 130, t.grpc, { size: 18, w: 700, a: 'middle', cls: 'mono' }));

  // room 3: backend containers
  const bx = 756;
  o.push(T(bx, gy - 8, t.rowPinyin, { size: 15, w: 700 }));
  o.push(container(bx, gy, 120, 66, 4, 'Wanxiang', 15));
  // empty slot for a new engine
  o.push(`<rect x="${bx + 134}" y="${gy}" width="120" height="66" fill="${col(4)}" fill-opacity=".08" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="6 4"/>`);
  o.push(T(bx + 194, gy + 38, t.yours, { size: 14, c: 'muted', a: 'middle' }));
  const vy = gy + 114;
  o.push(T(bx, vy - 8, t.rowVoice, { size: 15, w: 700 }));
  ['Qwen3-ASR', 'Fun-ASR', 'SenseVoice', 'Azure'].forEach((n, i) => {
    const x = bx + i * 98;
    o.push(container(x, vy, 88, 66, 1, n, 12.5));
  });
  // local / cloud markers
  o.push(`<path d="M${bx} ${vy + 80}H${bx + 280}" stroke="var(--ink)" stroke-width="1.2"/><path d="M${bx} ${vy + 75}V${vy + 85}M${bx + 280} ${vy + 75}V${vy + 85}" stroke="var(--ink)" stroke-width="1.2"/>`);
  o.push(T(bx + 140, vy + 106, t.local, { size: 14, c: 'muted', a: 'middle' }));
  o.push(cloud(bx + 336, vy + 92, 1));
  o.push(T(bx + 336, vy + 120, t.cloudTag, { size: 14, c: 'muted', a: 'middle' }));

  // walls + pipes
  [392, 732].forEach((x) => o.push(wall(x, HY, 10, HH)));
  o.push(pipeH(368, 430, floor - 18, 14, 2));
  o.push(pipeH(704, 766, floor - 18, 14, 2));
  o.push('</g>');
  o.push(`<rect x="40" y="${HY + HH}" width="1120" height="16" fill="url(#hatch)" stroke="var(--ink)" stroke-width="1.5"/>`);

  // exploded new cartridge above the slot
  const ccx = bx + 194;
  o.push(cart(ccx, 78, 130, 72, '?', 4, 26, true));
  o.push(`<path d="M${ccx} 154V${gy - 12}" stroke="var(--ink)" stroke-width="1.2" stroke-dasharray="6 5" marker-end="url(#arr)"/>`);
  o.push(TL(ccx + 90, 100, t.newTop, { size: 15, lh: 21, w: 700 }));

  // callouts + captions
  [4, 3, 1].forEach((c, i) => {
    o.push(callout(i + 1, rooms[i].x + 20, IY + 25, c));
    o.push(caption(52 + i * 372, 628, i + 1, c, t.caps[i][0], t.caps[i][1], { size: 15, lh: 21, leadSize: 17 }));
  });
  o.push(T(1148, 748, t.foot, { size: 13, c: 'muted', a: 'end' }));

  return doc({ title: t.title, lang, W, H, body: o.join('\n'), comment: 'Story: swappable backends. Composition: Big Object (three-room cutaway). Design language: cutaway.' });
}

for (const lang of ['zh', 'en']) write(`out/org-architecture.${lang}.html`, build(lang));
console.log('built org-architecture');
