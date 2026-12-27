/* Этикетка готовой еды: чтение фото (Tesseract в самом телефоне, без сервера) и разбор текста.
   LABEL.parse(text) -> { n, k, p, f, c, g, est, warn, found }: название, ккал и БЖУ на 100 г, масса упаковки.
   LABEL.read(file, onProgress) -> то же плюс text. Движок и русский словарь лежат в папке ocr/ и грузятся при первом фото. */
(function (G) {
"use strict";
const LAT = { a: "а", b: "в", c: "с", e: "е", h: "н", k: "к", m: "м", o: "о", p: "р", r: "г", t: "т", u: "и", x: "х", y: "у" };
/* приводим текст к одному виду: строчные, латинские двойники в кириллицу, запятая в числе в точку */
function norm(t) {
  return String(t || "").toLowerCase().replace(/ё/g, "е").replace(/[\u00a0\u2009\u202f\t]/g, " ").replace(/[–—−]/g, "-")
    .replace(/k\s?cal/g, "ккал").replace(/kj/g, "кдж").replace(/ккап|кkал|ккаn|kкал|кнал/g, "ккал")
    .replace(/[abcehkmoprtuxy]/g, c => LAT[c]).replace(/(?<![\dа-я.,])6(?=елк)/g, "б")
    .replace(/\d{1,2}[.\/]\d{1,2}[.\/]\d{2,4}|\d{1,2}:\d{2}|[+±]\s*\d+(?:[.,]\d+)?\s*(?:гр?(?![а-я])|%)?|\d+\s*°/g, " ")
    .replace(/(\d)[оo](?=[\d.,]|\s*(?:г|ккал))/g, "$10").replace(/(\d)\s?[,.]\s?(\d)/g, "$1.$2");
}
const RX = /(к?бжу)|((?:на|в)\s*100\s*(?:г|гр|мл)(?![а-я])|100\s*(?:г|гр|мл)\.?\s*(?:продукта|блюда|изделия))|(энергетическ\w*|калорийност\w*)|(ккал)|(кдж)|((?<![а-я])(?:белк(?:и|ов|а)|белок)(?![а-я])|(?<![а-я])б[\s:.\-]{0,3}(?=\d))|((?<![а-я])жир(?:ы|ов|а)?(?![а-я])|(?<![а-я])ж[\s:.\-]{0,3}(?=\d))|((?<![а-я])углевод(?:ы|ов|а)?(?![а-я])|(?<![а-я])у[\s:.\-]{0,3}(?=\d))|((?<![а-я])(?:масса|нетто|вес|срок|годен|годност\w*|хранить|хранени\w*|состав|изготов\w*|дата|упаков\w*)(?![а-я]))|(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)(?![\d.]|\s*\/\s*\d)|(\d+(?:\.\d+)?)\s*(ккал|кдж|мкг|мг|кг|гр(?![а-я])|г(?![а-я])|мл|л(?![а-я])|%|шт)?/g;
const KW = [, "bju", "per", "en", "kcal", "kj", "p", "f", "c", "brk"];
function tokens(s) { const T = []; let m; RX.lastIndex = 0; while ((m = RX.exec(s))) { let k = 0; for (let i = 1; i <= 9; i++) if (m[i] != null) k = i; T.push(k ? { t: KW[k], s: m[0] } : m[10] != null ? { t: "pair", a: parseFloat(m[10]), b: parseFloat(m[11]), s: m[10] + "." + m[11] } : { t: "n", v: parseFloat(m[12]), u: m[13] || "" }); } return T; }
function nutr(s) {
  const R = {}, q = []; let en = false;
  /* «КБЖУ на 100 г: 198/8.2/9.9/18.7» и «БЖУ 8.2/9.9/18.7» */
  s = s.replace(/(к?)бжу[^\d\n]{0,30}?(?:(?:на|в)\s*100\s*г\w*[^\d\n]{0,6})?(\d+(?:\.\d+)?)\s*[\/|]\s*(\d+(?:\.\d+)?)\s*[\/|]\s*(\d+(?:\.\d+)?)(?:\s*[\/|]\s*(\d+(?:\.\d+)?))?/, (m, k, a, b, c, d) => { const N = [a, b, c, d].filter(v => v != null).map(parseFloat); (k && N.length === 4 ? ["kcal", "p", "f", "c"] : ["p", "f", "c"]).forEach((key, i) => R[key] = N[i]); return " "; });
  const T = tokens(s);
  const push = k => { if (R[k] == null && !q.includes(k)) q.push(k); };
  for (let j = 0; j < T.length; j++) { const x = T[j];
    if (x.t === "bju") { /* «КБЖУ: 143/9.4/6.1/12.5» */ const N = []; let k = j + 1; while (T[k] && (T[k].t === "per" || T[k].t === "n" && N.length < 4)) { if (T[k].t === "n") N.push(T[k].v); k++; } const o = x.s[0] === "к" && N.length >= 4 ? ["kcal", "p", "f", "c"] : N.length >= 3 ? ["p", "f", "c"] : []; o.forEach((key, n) => { if (R[key] == null) R[key] = N[n]; }); if (o.length) j = k - 1; continue; }
    if (x.t === "per") continue;
    if (x.t === "brk") { q.length = 0; en = false; continue; }
    if (x.t === "en") { en = true; continue; }
    if (x.t === "pair") { /* «ккал/кДж 150/630» или «кДж/ккал 630/150»: порядок как в подписи, без подписи меньшее число это ккал */
      const ik = q.indexOf("kcal"), ij = q.indexOf("kj"); if (ik < 0 && ij < 0 && !en) { /* «6/1 г» после слова «жиры»: это запятая, прочитанная как косая черта */ if (q.length && /^\d+\.\d$/.test(x.s)) R[q.shift()] = parseFloat(x.s); continue; } let a = x.a, b = x.b; if (ik >= 0 && ij >= 0 ? ij < ik : a > b) [a, b] = [b, a];
      if (R.kcal == null) R.kcal = a; if (R.kj == null) R.kj = b; [ik, ij].filter(n => n >= 0).sort((u, v) => v - u).forEach(n => q.splice(n, 1)); en = false; continue; }
    if (x.t !== "n") { if (x.t === "kcal" || x.t === "kj") en = false; push(x.t); continue; }
    /* «У 4.9 ккал 48»: число перед словом «ккал» относится к углеводам, калории стоят после */
    if (x.u === "ккал" && q.length && q[0].length === 1 && T[j + 1] && T[j + 1].t === "n" && !T[j + 1].u) { R[q.shift()] = x.v; q.unshift("kcal"); continue; }
    if (x.u === "ккал" || x.u === "кдж") { const k = x.u === "ккал" ? "kcal" : "kj"; if (R[k] == null) R[k] = x.v; const n = q.indexOf(k); if (n >= 0) q.splice(n, 1); en = false; continue; }
    if (x.u && !/^гр?$/.test(x.u)) continue;
    if (en && !q.includes("kcal") && !q.includes("kj") && !x.u) { push("kcal"); en = false; }
    if (q.length) R[q.shift()] = x.v;
  }
  return R;
}
const STOP = /состав|пищев|ценност|масса|нетто|изготов|годен|годност|хранить|хранени|гост|дата|срок|энергет|белк|жир|углевод|ккал|адрес|ооо|ип |www|http|тел\.|температур|произв|упаков|россия|область|ул\.|содержит|аллерген|употреб|штрих|цена|руб/;
function name(raw) { for (const l of String(raw || "").split(/\n+/)) { const s = l.replace(/[^А-Яа-яЁё0-9 ,.\-«»"()%]/g, " ").replace(/\s+/g, " ").trim(), a = (s.match(/[А-Яа-яЁё]/g) || []).length; if (s.length < 5 || s.length > 60 || a < 5 || a / s.length < .6 || !/[А-Яа-яЁё]{4,}/.test(s) || STOP.test(s.toLowerCase())) continue; const t = s.replace(/^[^А-Яа-яЁё«"]+|[\s,.\-]+$/g, ""); return t === t.toUpperCase() ? t[0] + t.slice(1).toLowerCase() : t[0].toUpperCase() + t.slice(1); } return ""; }
function weight(s) {
  const U = (v, u) => Math.round(parseFloat(v) * (u === "кг" || u === "л" ? 1000 : 1)), ok = v => v >= 30 && v <= 3000;
  const m = /(?:масса(?:\s+нетто)?|нетто|вес(?:\s+порции)?|порци[яи]|объем)[^\d\n]{0,14}(\d+(?:\.\d+)?)\s*(кг|гр|г|мл|л)(?![а-я])/.exec(s); if (m && ok(U(m[1], m[2]))) return U(m[1], m[2]);
  const L = []; let x; const rx = /(?<![\d.\/])(\d+(?:\.\d+)?)\s*(кг|гр|г|мл)(?![а-я\d])/g; while ((x = rx.exec(s))) { const v = U(x[1], x[2]), pre = s.slice(Math.max(0, x.index - 26), x.index); if (ok(v) && v !== 100 && v >= 50 && Number.isInteger(parseFloat(x[1]) * (x[2] === "кг" ? 1000 : 1)) && !/(?:на|в)\s*$|(?:белк|жир|углевод|сахар|клетчат|волок|соль|соли|натри)[^\d]*$/.test(pre)) L.push(v); }
  return L.length ? Math.max(...L) : 0;
}
function parse(raw) {
  const s = norm(raw), a = s.search(/пищев|энергетич|калорийн|к?бжу|белк|ккал|(?:на|в)\s*100\s*г/); let R = nutr(a > 0 ? s.slice(a) : s);
  const cnt = r => ["kcal", "p", "f", "c"].filter(k => r[k] != null).length; if (a > 0 && cnt(R) < 4) { const R2 = nutr(s); if (cnt(R2) > cnt(R)) R = R2; }
  const warn = [], fix = k => { let v = R[k]; if (v == null) return; if (v > 100) { v = v / 10; if (v > 100) v = null; else warn.push(k); } R[k] = v; }; ["p", "f", "c"].forEach(fix);
  if (R.kcal != null && R.kj != null && R.kcal > R.kj) [R.kcal, R.kj] = [R.kj, R.kcal];
  if (R.kcal == null && R.kj != null) R.kcal = Math.round(R.kj / 4.184);
  const found = ["kcal", "p", "f", "c"].filter(k => R[k] != null).length, e = 4 * (R.p || 0) + 9 * (R.f || 0) + 4 * (R.c || 0); let est = false;
  if (R.kcal != null && (R.kcal > 950 || R.kcal < 0)) R.kcal = null;
  if (R.kcal == null && R.p != null && R.f != null && R.c != null) { R.kcal = Math.round(e); est = true; }
  else if (R.kcal != null && R.p != null && R.f != null && R.c != null && Math.abs(R.kcal - e) > Math.max(25, R.kcal * .25)) {
    /* калории не сходятся с БЖУ: чаще всего в числе потерялась запятая («61» вместо «6,1»). Ищем единственную правку, при которой сходятся */
    const K = ["p", "f", "c"].filter(k => R[k] >= 10 && Number.isInteger(R[k])), fit = [];
    for (let m = 1; m < 1 << K.length; m++) { const t = Object.assign({}, R); K.forEach((k, i) => { if (m >> i & 1) t[k] = R[k] / 10; }); if (Math.abs(R.kcal - 4 * t.p - 9 * t.f - 4 * t.c) <= Math.max(10, R.kcal * .07)) fit.push(t); }
    if (fit.length === 1) { ["p", "f", "c"].forEach(k => { if (fit[0][k] !== R[k]) { R[k] = fit[0][k]; warn.push(k); } }); } else warn.push("sum");
  }
  /* насколько можно верить: 6, когда найдены все четыре числа и калории сходятся с БЖУ без правок */
  const q = found + (found === 4 && !est ? warn.length ? warn.includes("sum") ? 0 : 1 : 2 : 0);
  const r1 = v => v == null ? 0 : Math.round(v * 10) / 10;
  return { n: name(raw), k: Math.round(R.kcal || 0), p: r1(R.p), f: r1(R.f), c: r1(R.c), g: weight(s), est, warn, found, q, err: found === 4 ? Math.abs((R.kcal || 0) - 4 * (R.p || 0) - 9 * (R.f || 0) - 4 * (R.c || 0)) : 999 };
}

/* ---------- фото в текст ---------- */
const BASE = new URL("ocr/", typeof document !== "undefined" && (document.currentScript || {}).src || "file:///").href;
let wk = null, lib = null, onP = null;
const script = src => new Promise((y, n) => { const s = document.createElement("script"); s.src = src; s.onload = y; s.onerror = () => { s.remove(); n(new Error("load")); }; document.head.append(s); });
async function engine() {
  if (!lib) lib = script(BASE + "tesseract.min.js").catch(e => { lib = null; throw e; }); await lib;
  if (!wk) wk = G.Tesseract.createWorker("rus", 1, { workerPath: BASE + "worker.min.js", corePath: BASE, langPath: BASE, workerBlobURL: false, gzip: true, logger: m => { if (onP) onP(m); } }).catch(e => { wk = null; throw e; });
  return wk;
}
/* Подготовка фото. Уменьшаем до 2400 точек по длинной стороне, переводим в серое и выравниваем свет:
   каждая точка делится на среднюю яркость вокруг, поэтому тени и блики не мешают. Затем убираем всё крупное
   и тёмное, что буквами быть не может: рамки таблиц, линии, край наклейки. С рамками Tesseract таблицу не читает. */
async function prep(file, max = 2400) {
  let b; try { b = await createImageBitmap(file, { imageOrientation: "from-image" }); } catch (e) { b = await new Promise((y, n) => { const i = new Image(); i.onload = () => y(i); i.onerror = n; i.src = URL.createObjectURL(file); }); }
  const k = Math.min(1, max / Math.max(b.width, b.height)), c = document.createElement("canvas"), W = c.width = Math.round(b.width * k), H = c.height = Math.round(b.height * k), N = W * H;
  const x = c.getContext("2d", { willReadFrequently: true }); x.drawImage(b, 0, 0, W, H);
  const im = x.getImageData(0, 0, W, H), d = im.data, g = new Uint8Array(N), o = new Uint8Array(N), m = new Uint8Array(N), I = new Uint32Array((W + 1) * (H + 1)), W1 = W + 1;
  for (let i = 0, j = 0; i < N; i++, j += 4) g[i] = (d[j] * 77 + d[j + 1] * 150 + d[j + 2] * 29) >> 8;
  for (let y = 0; y < H; y++) { let r = 0; for (let q = 0; q < W; q++) { r += g[y * W + q]; I[(y + 1) * W1 + q + 1] = I[y * W1 + q + 1] + r; } }
  const rad = Math.max(12, Math.round(Math.max(W, H) / 48)), avg = (q, y) => { const y0 = Math.max(0, y - rad), y1 = Math.min(H, y + rad + 1), x0 = Math.max(0, q - rad), x1 = Math.min(W, q + rad + 1); return (I[y1 * W1 + x1] - I[y0 * W1 + x1] - I[y1 * W1 + x0] + I[y0 * W1 + x0]) / ((x1 - x0) * (y1 - y0)); };
  /* светлый текст на тёмной упаковке: буквы всегда в меньшинстве среди соседних точек. Если светлых «штрихов» заметно больше, чем тёмных, переворачиваем яркость */
  let nd = 0, nb = 0; for (let y = 1; y < H; y += 3) for (let q = 1; q < W; q += 3) { const v = g[y * W + q], mean = avg(q, y); const dk = v < mean - 50; if (!dk && v <= mean + 50 || q < 12 || y < 12 || q >= W - 12 || y >= H - 12) continue;
    /* считаем только тонкие штрихи: по обе стороны от точки (по горизонтали или по вертикали) уже фон. Широкие перепады вроде края наклейки не в счёт */
    const bg = j => dk ? g[j] > mean - 20 : g[j] < mean + 20, i = y * W + q; if (bg(i - 12) && bg(i + 12) || bg(i - 12 * W) && bg(i + 12 * W)) dk ? nd++ : nb++; } const inv = nb > nd * 1.5;
  for (let y = 0; y < H; y++) for (let q = 0; q < W; q++) { const i = y * W + q, mean = inv ? 255 - avg(q, y) : avg(q, y), v = inv ? 255 - g[i] : g[i]; m[i] = v < mean * .8 ? 1 : 0; o[i] = Math.min(255, v * 243 / (mean + 1)); }
  /* связные тёмные области: заливка со стеком, для каждой считаем рамку */
  const st = new Int32Array(N), bigW = W * .25, bigH = H * .25, hts = [];
  for (let s0 = 0; s0 < N; s0++) { if (m[s0] !== 1) continue; let n = 0, h = 0, xa = W, xb = 0, ya = H, yb = 0; st[n++] = s0; m[s0] = 2;
    while (h < n) { const i = st[h++], q = i % W, y = (i - q) / W; if (q < xa) xa = q; if (q > xb) xb = q; if (y < ya) ya = y; if (y > yb) yb = y;
      for (let dy = -1; dy <= 1; dy++) { const yy = y + dy; if (yy < 0 || yy >= H) continue; for (let dx = -1; dx <= 1; dx++) { const xx = q + dx; if (xx < 0 || xx >= W) continue; const j = yy * W + xx; if (m[j] === 1) { m[j] = 2; st[n++] = j; } } } }
    const bw = xb - xa + 1, bh = yb - ya + 1;
    /* рамка таблицы и край наклейки: большая область, почти пустая внутри. Линия: длинная и тонкая. Слипшаяся строка текста толще и плотнее, её не трогаем */
    if ((bw > bigW || bh > bigH) && n < bw * bh * .2 || (bw > 120 && bw > 10 * bh || bh > 120 && bh > 10 * bw) && n < Math.max(bw, bh) * 6) for (let t = 0; t < n; t++) { const i = st[t], q = i % W, y = (i - q) / W; m[i] = 0; for (let dy = -2; dy <= 2; dy++) { const yy = y + dy; if (yy < 0 || yy >= H) continue; for (let dx = -2; dx <= 2; dx++) { const xx = q + dx; if (xx >= 0 && xx < W) o[yy * W + xx] = 255; } } }
    else if (bh >= 6 && bh <= 140 && bw >= 3) hts.push(bh);
  }
  for (let i = 0, j = 0; i < N; i++, j += 4) { d[j] = d[j + 1] = d[j + 2] = o[i]; d[j + 3] = 255; } x.putImageData(im, 0, 0);
  /* наклон: ищем угол, при котором строки текста ложатся в самые чёткие горизонтальные полосы, и доворачиваем снимок */
  const px = [], py = []; for (let y = 0; y < H; y += 2) for (let q = y % 4 ? 1 : 0; q < W; q += 2) if (m[y * W + q] === 2) { px.push(q - W / 2); py.push(y - H / 2); }
  let best = 0; if (px.length >= 400) { const D = Math.ceil(Math.hypot(W, H) / 2) + 2, hs = new Uint32Array(D), score = a => { const sn = Math.sin(a * Math.PI / 180), cs = Math.cos(a * Math.PI / 180); hs.fill(0); for (let i = 0; i < px.length; i++) hs[(py[i] * cs - px[i] * sn + D * 2 >> 2)]++; let t = 0; for (let i = 0; i < D; i++) t += hs[i] * hs[i]; return t; };
    let bs = score(0); for (let a = -12; a <= 12; a += 1) { const v = score(a); if (v > bs) { bs = v; best = a; } } for (let a = best - .75; a <= best + .75; a += .25) { const v = score(a); if (v > bs) { bs = v; best = a; } } if (Math.abs(best) < .5) best = 0; }
  /* мелкий текст: увеличиваем снимок так, чтобы буква была около 22 точек в высоту, мельче Tesseract читает плохо */
  hts.sort((u, v) => u - v); const med = hts.length > 20 ? hts[hts.length >> 1] : 0, z = med && med < 18 ? Math.min(2.2, 22 / med, Math.sqrt(9e6 / N)) : 1;
  if (!best && z <= 1.05) return c;
  const r = document.createElement("canvas"), rx = r.getContext("2d"); r.width = Math.round(W * z); r.height = Math.round(H * z); rx.fillStyle = "#fff"; rx.fillRect(0, 0, r.width, r.height); rx.imageSmoothingQuality = "high"; rx.translate(r.width / 2, r.height / 2); rx.rotate(-best * Math.PI / 180); rx.scale(z, z); rx.drawImage(c, -W / 2, -H / 2); r.skew = best; r.zoom = z; return r;
}
/* из двух прочтений берём то, которому больше веры, а название и массу добираем из другого */
const merge = (a, b) => { const r = Object.assign({}, a); ["g", "n"].forEach(k => { if (!r[k] && b[k]) r[k] = b[k]; }); if (a.q < 4) ["k", "p", "f", "c"].forEach(k => { if (!r[k] && b[k]) { r[k] = b[k]; r.found = Math.min(4, r.found + 1); } }); return r; };
async function read(file, progress) {
  const P = (t, v) => progress && progress(t, v); let pass = 0; onP = m => { if (m.status === "recognizing text") P("read", (pass + m.progress) / 2); else if (/load|initializ/.test(m.status)) P("load", m.progress); };
  P("load", 0); const [w, c] = await Promise.all([engine(), prep(file)]), run = async psm => { await w.setParameters({ tessedit_pageseg_mode: psm, preserve_interword_spaces: "1" }); const t = (await w.recognize(c)).data.text || ""; return Object.assign(parse(t), { text: t, psm }); };
  let r = await run("3");
  if (r.q < 6) { /* вторая попытка: этикетка как один блок текста, так лучше читаются таблицы */ pass = 1; const r2 = await run("6"), t = r.text + "\n" + r2.text; r = r2.q > r.q || r2.q === r.q && r2.err < r.err ? merge(r2, r) : merge(r, r2); r.text = t; }
  onP = null; P("read", 1); return r;
}
G.LABEL = { parse, read, norm, prep, ready: () => !!wk };
})(typeof window !== "undefined" ? window : globalThis);
