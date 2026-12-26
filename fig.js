/* Схема движения: поза задана тазом, плечом, стопами и кистями, колени и локти считаются сами. */
(function () {
const ST = { h: [100, 66], s: [100, 32], f: [100, 122], w: [102, 67] };
const P = {
  stand: [ST, { s: [100, 31] }],
  squat: [{ h: [100, 66], s: [102, 32], f: [102, 122], w: [110, 40], bar: "s" }, { h: [84, 96], s: [103, 68], w: [111, 76] }],
  goblet: [{ h: [100, 66], s: [102, 32], f: [102, 122], w: [112, 46], db: 1 }, { h: [84, 98], s: [100, 68], w: [111, 82] }],
  fsquat: [{ h: [100, 66], s: [101, 32], f: [102, 122], w: [110, 34], bar: "w" }, { h: [85, 98], s: [98, 67], w: [107, 69] }],
  rdl: [{ h: [100, 66], s: [100, 32], f: [100, 122], w: [104, 67], bar: "w" }, { h: [82, 70], s: [112, 54], w: [108, 90] }],
  gm: [{ h: [100, 66], s: [101, 32], f: [100, 122], w: [108, 40], bar: "s" }, { h: [82, 70], s: [112, 54], w: [118, 63] }],
  dead: [{ h: [80, 88], s: [106, 66], f: [98, 122], w: [102, 102], bar: "w" }, { h: [100, 66], s: [99, 32], w: [104, 68] }],
  pullth: [{ h: [80, 72], s: [110, 56], f: [100, 122], w: [90, 84], cab: [20, 118] }, { h: [100, 66], s: [98, 32], w: [106, 66] }],
  thrust: [{ h: [80, 108], s: [54, 86], f: [114, 122], w: [82, 98], bar: "h", bench: [26, 92, 26, 36] }, { h: [88, 87], s: [54, 85], w: [86, 78] }],
  bridge: [{ h: [92, 118], s: [58, 120], f: [124, 122], w: [88, 124] }, { h: [88, 100], s: [58, 118], w: [88, 124] }],
  lunge: [{ h: [98, 70], s: [98, 36], f: [122, 122], g: [68, 122], w: [98, 71], db: 1 }, { h: [96, 96], s: [98, 62], g: [58, 122], w: [98, 97] }],
  bulgar: [{ h: [98, 72], s: [102, 38], f: [108, 122], g: [58, 92], w: [102, 73], db: 1, bench: [36, 98, 28, 30] }, { h: [90, 96], s: [102, 64], w: [104, 99] }],
  step: [{ h: [92, 70], s: [100, 37], f: [122, 102], g: [88, 122], w: [101, 72], box: [108, 108, 44, 20] }, { h: [120, 48], s: [122, 14], f: [122, 102], g: [112, 100], w: [123, 49] }],
  kick: [{ h: [92, 68], s: [106, 37], f: [92, 122], g: [94, 121], w: [132, 60], post: 136, cabg: [168, 122] }, { h: [92, 68], s: [110, 39], g: [48, 100] }],
  abd: [{ h: [100, 66], s: [100, 32], f: [95, 122], g: [105, 122], w: [90, 62], w2: [110, 62], front: 1 }, { g: [140, 104] }],
  seatabd: [{ h: [100, 92], s: [100, 58], f: [94, 124], g: [106, 124], w: [92, 86], w2: [108, 86], front: 1, l: 17, bench: [80, 98, 40, 8] }, { f: [70, 116], g: [130, 116], l: 19 }],
  side: [{ h: [94, 116], s: [60, 114], f: [150, 120], g: [150, 118], w: [76, 124] }, { g: [140, 84] }],
  donkey: [{ h: [84, 88], s: [118, 90], f: [60, 122], g: [62, 121], w: [118, 124] }, { g: [54, 58] }],
  birddog: [{ h: [84, 88], s: [118, 90], f: [60, 122], g: [62, 121], w: [118, 124], w2: [118, 123] }, { g: [30, 82], w2: [152, 80] }],
  bearh: [{ h: [82, 88], s: [116, 92], f: [58, 122], w: [116, 124] }, { h: [82, 86], s: [116, 91] }],
  legpress: [{ h: [70, 108], s: [44, 86], f: [94, 86], w: [66, 104], plate: 1, bench: [24, 100, 40, 8] }, { f: [111, 70] }],
  legext: [{ h: [80, 86], s: [70, 53], f: [106, 112], w: [84, 88], bench: [58, 94, 44, 8] }, { f: [135, 84] }],
  legcurls: [{ h: [80, 86], s: [70, 53], f: [135, 86], w: [90, 82], bench: [58, 94, 44, 8] }, { f: [102, 114] }],
  legcurl: [{ h: [92, 88], s: [58, 88], f: [147, 88], k: -1, w: [50, 104], bench: [44, 96, 80, 8] }, { f: [116, 61] }],
  calf: [{ h: [100, 62], s: [100, 28], f: [100, 118], w: [102, 63], toe: [9, 3], box: [100, 120, 24, 8] }, { h: [100, 54], s: [100, 20], f: [100, 110], w: [102, 55], toe: [8, 9] }],
  calfs: [{ h: [80, 90], s: [80, 56], f: [108, 118], w: [106, 82], toe: [9, 3], bench: [60, 97, 32, 8] }, { f: [108, 111], toe: [8, 9] }],
  hyper: [{ h: [94, 74], s: [116, 100], f: [60, 116], w: [108, 88], bench: [84, 80, 24, 8] }, { s: [123, 57], w: [112, 68] }],
  revhyper: [{ h: [96, 76], s: [62, 76], f: [104, 122], k: -1, w: [56, 98], bench: [52, 84, 44, 8] }, { f: [152, 74] }],
  row: [{ h: [76, 104], s: [80, 70], f: [126, 112], w: [115, 78], cab: [184, 90], bench: [54, 110, 40, 8] }, { s: [74, 70], w: [86, 88] }],
  brow: [{ h: [82, 70], s: [113, 55], f: [96, 122], w: [113, 91], db: 1 }, { w: [100, 74] }],
  pulldown: [{ h: [92, 100], s: [92, 66], f: [116, 122], w: [100, 31], cab: [102, -14], bench: [76, 107, 34, 8] }, { s: [88, 66], w: [102, 62] }],
  straight: [{ h: [94, 68], s: [104, 36], f: [98, 122], w: [138, 28], cab: [162, -14] }, { w: [108, 71] }],
  pullup: [{ h: [98, 84], s: [98, 50], f: [88, 128], w: [100, 14], barfix: 1 }, { h: [98, 58], s: [98, 24], f: [86, 100] }],
  hang: [{ h: [98, 82], s: [98, 48], f: [98, 128], w: [100, 12], barfix: 1 }, { h: [98, 80], s: [98, 46], f: [98, 126] }],
  hangk: [{ h: [98, 80], s: [98, 46], f: [98, 128], w: [100, 10], barfix: 1 }, { h: [100, 78], f: [122, 92] }],
  hangl: [{ h: [98, 80], s: [98, 46], f: [98, 128], w: [100, 10], barfix: 1 }, { h: [101, 78], f: [154, 66] }],
  pushup: [{ h: [92, 98], s: [124, 88], f: [38, 116], w: [126, 123] }, { h: [92, 110], s: [125, 108], f: [38, 118] }],
  pushupi: [{ h: [86, 88], s: [114, 68], f: [44, 122], w: [130, 100], bench: [118, 104, 40, 24] }, { h: [92, 98], s: [122, 82] }],
  bench: [{ h: [88, 92], s: [54, 90], f: [114, 122], w: [56, 80], bar: "w", bench: [36, 98, 62, 8] }, { w: [57, 54] }],
  cpress: [{ h: [80, 94], s: [78, 60], f: [108, 122], w: [92, 68], bench: [58, 102, 40, 8] }, { w: [114, 64] }],
  ohp: [{ h: [92, 96], s: [92, 62], f: [118, 122], w: [102, 56], db: 1, bench: [72, 104, 40, 8] }, { w: [96, 26] }],
  land: [{ h: [100, 68], s: [102, 34], f: [100, 122], w: [112, 42], barl: [26, 124] }, { s: [106, 35], w: [134, 14] }],
  lateral: [{ h: [100, 66], s: [100, 32], f: [94, 122], g: [106, 122], w: [90, 66], w2: [110, 66], front: 1, db: 2 }, { w: [58, 32], w2: [142, 32] }],
  front: [{ h: [100, 66], s: [100, 32], f: [100, 122], w: [104, 67], db: 1 }, { w: [135, 26] }],
  rear: [{ h: [100, 66], s: [100, 32], f: [94, 122], g: [106, 122], w: [94, 40], w2: [106, 40], front: 1 }, { w: [60, 34], w2: [140, 34] }],
  rearb: [{ h: [82, 72], s: [113, 58], f: [96, 122], w: [115, 93], db: 1 }, { w: [104, 26] }],
  face: [{ h: [98, 68], s: [96, 34], f: [98, 122], w: [131, 26], cab: [184, 18] }, { w: [106, 18] }],
  shrug: [{ h: [100, 66], s: [100, 34], f: [100, 122], w: [102, 70], db: 1 }, { s: [100, 28], w: [102, 63] }],
  curl: [{ h: [100, 66], s: [100, 32], f: [100, 122], w: [104, 67], db: 1 }, { w: [115, 41] }],
  pushdown: [{ h: [98, 68], s: [102, 34], f: [98, 122], w: [118, 47], cab: [126, -14] }, { w: [108, 69] }],
  trioh: [{ h: [100, 66], s: [100, 32], f: [100, 122], w: [84, 12], e: 1, db: 1 }, { w: [102, -3] }],
  dip: [{ h: [92, 80], s: [96, 46], f: [122, 122], w: [84, 80], bench: [60, 84, 28, 44] }, { h: [96, 100], s: [98, 66], w: [84, 80] }],
  plank: [{ h: [90, 104], s: [122, 94], f: [36, 118], w: [136, 122] }, { h: [90, 102], s: [122, 93] }],
  plankh: [{ h: [92, 98], s: [124, 88], f: [38, 116], w: [126, 123] }, { h: [92, 96], s: [124, 87] }],
  sideplank: [{ h: [88, 108], s: [118, 92], f: [36, 122], w: [124, 122] }, { h: [88, 102], s: [119, 90] }],
  crunch: [{ h: [98, 118], s: [64, 119], f: [128, 122], w: [54, 110] }, { s: [69, 100], w: [62, 90] }],
  ccrunch: [{ h: [84, 92], s: [98, 61], f: [58, 122], w: [106, 48], cab: [118, -14] }, { h: [82, 94], s: [110, 80], w: [122, 78] }],
  revcr: [{ h: [98, 118], s: [64, 119], f: [122, 98], w: [92, 124] }, { h: [92, 108], s: [64, 119], f: [94, 72] }],
  legraise: [{ h: [96, 118], s: [62, 119], f: [151, 112], w: [92, 124] }, { f: [104, 63] }],
  deadbug: [{ h: [96, 118], s: [62, 119], f: [122, 96], g: [122, 96], w: [64, 84], w2: [64, 84] }, { f: [150, 110], w2: [32, 102] }],
  hollow: [{ h: [98, 118], s: [66, 108], f: [152, 104], w: [40, 86] }, { s: [72, 98], f: [146, 90], w: [100, 78] }],
  mount: [{ h: [92, 96], s: [124, 88], f: [38, 118], g: [96, 118], w: [126, 123] }, { f: [96, 118], g: [38, 118] }],
  pallof: [{ h: [100, 68], s: [100, 34], f: [100, 122], w: [112, 46], cab: [22, 46] }, { w: [135, 42] }],
  super: [{ h: [100, 118], s: [134, 118], f: [44, 120], w: [168, 122] }, { s: [132, 107], f: [46, 106], w: [164, 94] }],
  wallsit: [{ h: [80, 94], s: [80, 60], f: [108, 122], w: [104, 84], post: 68 }, { s: [80, 59] }],
  nordic: [{ h: [88, 92], s: [90, 58], f: [62, 122], w: [100, 74] }, { h: [106, 100], s: [136, 84], w: [152, 116] }],
  jump: [{ h: [92, 84], s: [106, 53], f: [100, 122], w: [90, 78] }, { h: [100, 48], s: [101, 14], f: [100, 104], w: [118, -14] }],
  walk: [{ h: [100, 68], s: [103, 34], f: [120, 120], g: [78, 118], w: [90, 66], w2: [118, 64] }, { f: [78, 118], g: [120, 120], w: [118, 64], w2: [90, 66] }],
  bike: [{ h: [82, 66], s: [106, 42], f: [106, 118], g: [104, 92], w: [134, 62], bench: [70, 72, 24, 6], wheel: [118, 104] }, { f: [104, 92], g: [106, 118] }],
  hipflex: [{ h: [96, 92], s: [96, 58], f: [122, 122], g: [56, 122], w: [112, 84] }, { h: [102, 95], s: [100, 61], w: [116, 88] }],
  fold: [{ h: [92, 68], s: [118, 46], f: [100, 122], w: [118, 82] }, { h: [90, 68], s: [114, 90], w: [108, 118] }],
  child: [{ h: [76, 104], s: [108, 110], f: [54, 122], w: [144, 122] }, { h: [72, 106], s: [104, 114], w: [140, 123] }]
};
const lim = (a, b, l, k) => { const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, m = Math.min(d, l * 2 - .01), h = Math.sqrt(l * l - m * m / 4); return [[a[0] + dx / 2 + dy / d * h * k, a[1] + dy / 2 - dx / d * h * k], b]; };
const F = p => p[0].toFixed(1) + " " + p[1].toFixed(1);
/* одна поза: t = 0 начало, t = 1 конец */
function draw(pat, t, m, eq) {
  let [A, B0] = P[pat] || P.stand; if (eq === "bw" || eq === "bn" || eq === "m" && A.db) A = Object.assign({}, A, { bar: 0, db: 0 });
  const B = Object.assign({}, A, B0), mix = k => A[k] ? [A[k][0] + (B[k][0] - A[k][0]) * t, A[k][1] + (B[k][1] - A[k][1]) * t] : null;
  const h = mix("h"), s = mix("s"), f = mix("f"), g = mix("g"), w = mix("w"), w2 = mix("w2"), toe = A.toe ? mix("toe") : null, L = A.l ? A.l + (B.l - A.l) * t : 28.3, fr = A.front;
  const top = Object.entries(m || {}).filter(x => x[1] >= .6).map(x => x[0]), hot = (...k) => k.some(x => top.includes(x)) ? "hot" : "";
  const line = (d, W, c) => `<path d="${d}" class="${c}" stroke-width="${W}"/>`;
  const dx = s[0] - h[0], dy = s[1] - h[1], tl = Math.hypot(dx, dy) || 1, ux = dx / tl, uy = dy / tl, hd = [s[0] + ux * 13.5, s[1] + uy * 13.5];
  const leg = (ft, k, near, ox) => { const o = [h[0] + ox, h[1]], [kn, fo] = lim(o, ft, L, k), a = fo[0] - kn[0], b = fo[1] - kn[1], q = Math.hypot(a, b) || 1, tt = toe || (fr ? [ox < 0 ? -4 : 4, 4] : Math.abs(fo[1] - 121) < 5 && kn[1] < 112 ? [9, 2.5] : [b / q * 8, -a / q * 8]); return `<g class="${near ? "" : "far"}">${line(`M${F(kn)}L${F(fo)}L${F([fo[0] + tt[0], fo[1] + tt[1]])}`, 6, near ? hot("ca") : "")}${line(`M${F(o)}L${F(kn)}`, 9.5, near ? hot("q", "hm", "ad") : "")}</g>`; };
  const arm = (ht, e, near, ox) => { const o = [s[0] + ox - ux * 3, s[1] - uy * 3], [el, ha] = lim(o, ht, 18, e); return `<g class="${near ? "" : "far"}">${line(`M${F(o)}L${F(el)}L${F(ha)}`, 5, near ? hot("bi", "tri", "dl") : "")}</g>`; };
  const e = A.e || -1, k = A.k || 1, bar = q => `<circle cx="${q[0]}" cy="${q[1]}" r="11" class="wt"/><circle cx="${q[0]}" cy="${q[1]}" r="2.5" class="wd"/>`, db = q => `<rect x="${q[0] - 8}" y="${q[1] - 4}" width="16" height="8" rx="2" class="wt"/>`;
  let o = `<path d="M-60 128H260" class="fl"/>`;
  for (const q of ["bench", "box"]) if (A[q]) { const [x, y, W, H] = A[q]; o += `<rect x="${x}" y="${y}" width="${W}" height="${H}" rx="2.5" class="bn"/>${H < 12 && y + H < 122 ? `<path d="M${x + W / 2} ${y + H}V128" class="bl"/>` : ""}`; }
  if (A.post) o += `<path d="M${A.post} 4V128" class="bl"/>`;
  if (A.barfix) o += `<path d="M62 ${w[1] - 1}H138" class="bl"/>`;
  if (A.cab) o += `<path d="M${A.cab[0]} ${A.cab[1]}L${F(w)}" class="cb"/>`;
  if (A.cabg) o += `<path d="M${A.cabg[0]} ${A.cabg[1]}L${F(g)}" class="cb"/>`;
  if (A.barl) o += `<path d="M${A.barl[0]} ${A.barl[1]}L${F(w)}" class="bl"/>`;
  if (A.wheel) o += `<circle cx="${A.wheel[0] - 13}" cy="${A.wheel[1]}" r="13" class="cb"/><path d="M134 62L126 104" class="bl"/>`;
  if (A.plate) { const n = [f[0] + 6, f[1] - 5]; o += `<path d="M${n[0] - 14} ${n[1] - 15}L${n[0] + 14} ${n[1] + 15}" class="bl"/>`; }
  if (fr) o += arm(w, 1, 1, -8) + arm(w2, -1, 1, 8) + leg(f, -1, 1, -5) + leg(g, 1, 1, 5);
  else o += (w2 ? arm(w2, e, 0, 0) : "") + (g ? leg(g, k, 0, 1) : "");
  o += line(`M${F(h)}L${F(s)}`, fr ? 14 : 11, hot("ab", "ob", "bk", "lb", "ch", "tr"));
  o += `<circle cx="${hd[0]}" cy="${hd[1]}" r="7.5" class="hd"/>`;
  if (!fr) o += leg(f, k, 1, 0);
  if (hot("gl")) o += fr ? line(`M${F([h[0] - 4, h[1]])}L${F([h[0] + 4, h[1]])}`, 12, "hot") : `<circle cx="${h[0]}" cy="${h[1]}" r="7" class="hc"/>`;
  if (A.bar === "h") o += bar([h[0] + 2, h[1] - 13]); if (A.bar === "s") o += bar([s[0] - 5, s[1] - 2]);
  if (!fr) o += arm(w, e, 1, 0);
  if (A.bar === "w") o += bar(w); if (A.db === 1) o += db(w); if (A.db === 2) o += db(w) + db(w2);
  return o;
}
const BOX = {};
function box(pat) { if (BOX[pat]) return BOX[pat]; const [A, B0] = P[pat] || P.stand; let x0 = 999, x1 = -999, y0 = 999; for (const q of [A, Object.assign({}, A, B0)]) { const dx = q.s[0] - q.h[0], dy = q.s[1] - q.h[1], l = Math.hypot(dx, dy) || 1, pts = [q.h, q.s, q.f, q.w, [q.s[0] + dx / l * 24, q.s[1] + dy / l * 24]]; if (q.g) pts.push(q.g); if (q.w2) pts.push(q.w2); for (const [x, y] of pts) { x0 = Math.min(x0, x - 14); x1 = Math.max(x1, x + 16); y0 = Math.min(y0, y - 14); } } if (A.bar) y0 -= 6; if (A.bench) { x0 = Math.min(x0, A.bench[0] - 4); x1 = Math.max(x1, A.bench[0] + A.bench[2] + 4); } if (A.cab) { x0 = Math.min(x0, A.cab[0]); x1 = Math.max(x1, A.cab[0]); } if (A.post) x1 = Math.max(x1, A.post + 6); y0 = Math.max(-18, y0); const h = 133 - y0; let w = x1 - x0; if (w < h * 1.15) { const k = (h * 1.15 - w) / 2; x0 -= k; w = h * 1.15; } return BOX[pat] = [x0, y0, w, h].map(v => +v.toFixed(1)).join(" "); }
/* движущаяся подсказка, как в Comeback: пунктир показывает исходное положение, фигура двигается сама */
const far = pat => { const [A, B0] = P[pat] || P.stand, B = Object.assign({}, A, B0); let b = null; for (const k of ["w", "f", "g", "w2", "s", "h"]) { if (!A[k] || !B[k]) continue; const d = Math.hypot(B[k][0] - A[k][0], B[k][1] - A[k][1]) * (k === "s" || k === "h" ? .8 : 1); if (!b || d > b.d) b = { d, a: A[k], b: B[k], h: A.h }; } return b; };
function arrow(pat) { const m = far(pat); if (!m || m.d < 14) return ""; const { a, b, h } = m, d = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / d, uy = (b[1] - a[1]) / d; let nx = -uy, ny = ux; if (((a[0] + b[0]) / 2 - h[0]) * nx + ((a[1] + b[1]) / 2 - h[1]) * ny < 0) { nx = -nx; ny = -ny; }
  const o = 13, p = [a[0] + ux * d * .1 + nx * o, a[1] + uy * d * .1 + ny * o], q = [a[0] + ux * d * .9 + nx * o, a[1] + uy * d * .9 + ny * o];
  return `<path d="M${F(p)}L${F([q[0] - ux * 5, q[1] - uy * 5])}" class="arr"/><path d="M${F(q)}L${F([q[0] - ux * 8 + nx * 3.6, q[1] - uy * 8 + ny * 3.6])}L${F([q[0] - ux * 8 - nx * 3.6, q[1] - uy * 8 - ny * 3.6])}Z" class="ahead"/>`; }
function anim(ex) { let [x, y, w, h] = box(ex.pat).split(" ").map(Number); y -= 15; h += 15; if (h < 104) { y -= 104 - h; h = 104; } if (w < h * 1.42) { x -= (h * 1.42 - w) / 2; w = h * 1.42; } const m = far(ex.pat), mv = m && m.d >= 6, fr = (P[ex.pat] || P.stand)[0].front;
  return `<svg class="wart" viewBox="${x.toFixed(1)} ${y.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}" data-fig="${ex.id}" role="img" aria-label="Фигура показывает движение"><text x="${(x + w * .035).toFixed(1)}" y="${(y + w * .062).toFixed(1)}" class="lb" style="font-size:${(w / 34).toFixed(2)}px">${fr ? "ВИД СПЕРЕДИ" : "ВИД СБОКУ"} · ${mv ? "ПУНКТИР — НАЧАЛО" : "ДЕРЖИ ПОЛОЖЕНИЕ"}</text>${mv ? `<g class="ghost">${draw(ex.pat, 0, null, ex.eq)}</g>${arrow(ex.pat)}` : ""}<g class="mv">${draw(ex.pat, 0, ex.m, ex.eq)}</g></svg>`; }
let raf = 0;
const ez = x => x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2, phase = () => { const p = performance.now() % 3400 / 3400; return p < .38 ? ez(p / .38) : p < .55 ? 1 : p < .93 ? 1 - ez((p - .55) / .38) : 0; };
function loop() { const L = document.querySelectorAll("svg.wart[data-fig]"), t = phase(); L.forEach(s => { const e = window.LIB && LIB.EX[s.dataset.fig]; if (e && s.getClientRects().length) s.lastElementChild.innerHTML = draw(e.pat, t, e.m, e.eq); }); raf = L.length ? requestAnimationFrame(loop) : 0; }
window.FIG = { svg: (ex, t) => `<svg class="fig" viewBox="${box(ex.pat)}" role="img" aria-label="${t ? "Конечное" : "Начальное"} положение">${draw(ex.pat, t, ex.m, ex.eq)}</svg>`, pats: Object.keys(P), anim, play() { if (!raf) raf = requestAnimationFrame(loop); } };
})();
