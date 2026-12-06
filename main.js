"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to2, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to2, key) && key !== except)
        __defProp(to2, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to2;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);

// src/main.ts
var main_exports = {};
__export(main_exports, {
  default: () => PenCanvasPlugin
});
module.exports = __toCommonJS(main_exports);
var import_obsidian5 = require("obsidian");

// src/i18n.ts
var import_obsidian = require("obsidian");
var lang = "auto";
function setLang(l2) {
  lang = l2;
}
function isZh() {
  if (lang !== "auto") return lang === "zh";
  return (0, import_obsidian.getLanguage)().startsWith("zh");
}
var tr = (zh, en) => isZh() ? zh : en;

// node_modules/perfect-freehand/dist/esm/index.mjs
var { PI: e } = Math;
var t = e + 1e-4;
var n = 0.5;
var r = [1, 1];
function i(e2, t2, n2, r2 = (e3) => e3) {
  return e2 * r2(0.5 - t2 * (0.5 - n2));
}
var { min: a } = Math;
function o(e2, t2, n2) {
  let r2 = a(1, t2 / n2);
  return a(1, e2 + (a(1, 1 - r2) - e2) * (r2 * 0.275));
}
function s(e2) {
  return [-e2[0], -e2[1]];
}
function c(e2, t2) {
  return [e2[0] + t2[0], e2[1] + t2[1]];
}
function l(e2, t2, n2) {
  return e2[0] = t2[0] + n2[0], e2[1] = t2[1] + n2[1], e2;
}
function u(e2, t2) {
  return [e2[0] - t2[0], e2[1] - t2[1]];
}
function d(e2, t2, n2) {
  return e2[0] = t2[0] - n2[0], e2[1] = t2[1] - n2[1], e2;
}
function f(e2, t2) {
  return [e2[0] * t2, e2[1] * t2];
}
function p(e2, t2, n2) {
  return e2[0] = t2[0] * n2, e2[1] = t2[1] * n2, e2;
}
function m(e2, t2) {
  return [e2[0] / t2, e2[1] / t2];
}
function h(e2) {
  return [e2[1], -e2[0]];
}
function g(e2, t2) {
  let n2 = t2[0];
  return e2[0] = t2[1], e2[1] = -n2, e2;
}
function ee(e2, t2) {
  return e2[0] * t2[0] + e2[1] * t2[1];
}
function _(e2, t2) {
  return e2[0] === t2[0] && e2[1] === t2[1];
}
function v(e2) {
  return Math.hypot(e2[0], e2[1]);
}
function y(e2, t2) {
  let n2 = e2[0] - t2[0], r2 = e2[1] - t2[1];
  return n2 * n2 + r2 * r2;
}
function b(e2) {
  return m(e2, v(e2));
}
function x(e2, t2) {
  return Math.hypot(e2[1] - t2[1], e2[0] - t2[0]);
}
function S(e2, t2, n2) {
  let r2 = Math.sin(n2), i2 = Math.cos(n2), a2 = e2[0] - t2[0], o2 = e2[1] - t2[1], s2 = a2 * i2 - o2 * r2, c2 = a2 * r2 + o2 * i2;
  return [s2 + t2[0], c2 + t2[1]];
}
function C(e2, t2, n2, r2) {
  let i2 = Math.sin(r2), a2 = Math.cos(r2), o2 = t2[0] - n2[0], s2 = t2[1] - n2[1], c2 = o2 * a2 - s2 * i2, l2 = o2 * i2 + s2 * a2;
  return e2[0] = c2 + n2[0], e2[1] = l2 + n2[1], e2;
}
function w(e2, t2, n2) {
  return c(e2, f(u(t2, e2), n2));
}
function te(e2, t2, n2, r2) {
  let i2 = n2[0] - t2[0], a2 = n2[1] - t2[1];
  return e2[0] = t2[0] + i2 * r2, e2[1] = t2[1] + a2 * r2, e2;
}
function T(e2, t2, n2) {
  return c(e2, f(t2, n2));
}
var E = [0, 0];
var D = [0, 0];
var O = [0, 0];
function k(e2, n2) {
  let r2 = T(e2, b(h(u(e2, c(e2, [1, 1])))), -n2), i2 = [], a2 = 1 / 13;
  for (let n3 = a2; n3 <= 1; n3 += a2) i2.push(S(r2, e2, t * 2 * n3));
  return i2;
}
function A(e2, n2, r2) {
  let i2 = [], a2 = 1 / r2;
  for (let r3 = a2; r3 <= 1; r3 += a2) i2.push(S(n2, e2, t * r3));
  return i2;
}
function j(e2, t2, n2) {
  let r2 = u(t2, n2), i2 = f(r2, 0.5), a2 = f(r2, 0.51);
  return [u(e2, i2), u(e2, a2), c(e2, a2), c(e2, i2)];
}
function M(e2, n2, r2, i2) {
  let a2 = [], o2 = T(e2, n2, r2), s2 = 1 / i2;
  for (let n3 = s2; n3 < 1; n3 += s2) a2.push(S(o2, e2, t * 3 * n3));
  return a2;
}
function ne(e2, t2, n2) {
  return [c(e2, f(t2, n2)), c(e2, f(t2, n2 * 0.99)), u(e2, f(t2, n2 * 0.99)), u(e2, f(t2, n2))];
}
function N(e2, t2, n2) {
  return e2 === false || e2 === void 0 ? 0 : e2 === true ? Math.max(t2, n2) : e2;
}
function re(e2, t2, n2) {
  return e2.slice(0, 10).reduce((e3, r2) => {
    let i2 = r2.pressure;
    return t2 && (i2 = o(e3, r2.distance, n2)), (e3 + i2) / 2;
  }, e2[0].pressure);
}
function P(e2, n2 = {}) {
  let { size: r2 = 16, smoothing: a2 = 0.5, thinning: f2 = 0.5, simulatePressure: m2 = true, easing: _2 = (e3) => e3, start: v2 = {}, end: b2 = {}, last: x2 = false } = n2, { cap: S2 = true, easing: w2 = (e3) => e3 * (2 - e3) } = v2, { cap: T2 = true, easing: P2 = (e3) => --e3 * e3 * e3 + 1 } = b2;
  if (e2.length === 0 || r2 <= 0) return [];
  let F2 = e2[e2.length - 1].runningLength, I2 = N(v2.taper, r2, F2), L2 = N(b2.taper, r2, F2), R2 = (r2 * a2) ** 2, z = [], B = [], V = re(e2, m2, r2), H = i(r2, f2, e2[e2.length - 1].pressure, _2), U, W2 = e2[0].vector, G = e2[0].point, K2 = G, q = G, J = K2, Y2 = false;
  for (let n3 = 0; n3 < e2.length; n3++) {
    let { pressure: a3 } = e2[n3], { point: s2, vector: h2, distance: v3, runningLength: b3 } = e2[n3], x3 = n3 === e2.length - 1;
    if (!x3 && F2 - b3 < 3) continue;
    f2 ? (m2 && (a3 = o(V, v3, r2)), H = i(r2, f2, a3, _2)) : H = r2 / 2, U === void 0 && (U = H);
    let S3 = b3 < I2 ? w2(b3 / I2) : 1, T3 = F2 - b3 < L2 ? P2((F2 - b3) / L2) : 1;
    H = Math.max(0.01, H * Math.min(S3, T3));
    let k3 = (x3 ? e2[n3] : e2[n3 + 1]).vector, A2 = x3 ? 1 : ee(h2, k3), j2 = ee(h2, W2) < 0 && !Y2, M3 = A2 !== null && A2 < 0;
    if (j2 || M3) {
      g(E, W2), p(E, E, H);
      for (let e3 = 0; e3 <= 1; e3 += 0.07692307692307693) d(D, s2, E), C(D, D, s2, t * e3), q = [D[0], D[1]], z.push(q), l(O, s2, E), C(O, O, s2, t * -e3), J = [O[0], O[1]], B.push(J);
      G = q, K2 = J, M3 && (Y2 = true);
      continue;
    }
    if (Y2 = false, x3) {
      g(E, h2), p(E, E, H), z.push(u(s2, E)), B.push(c(s2, E));
      continue;
    }
    te(E, k3, h2, A2), g(E, E), p(E, E, H), d(D, s2, E), q = [D[0], D[1]], (n3 <= 1 || y(G, q) > R2) && (z.push(q), G = q), l(O, s2, E), J = [O[0], O[1]], (n3 <= 1 || y(K2, J) > R2) && (B.push(J), K2 = J), V = a3, W2 = h2;
  }
  let X = [e2[0].point[0], e2[0].point[1]], Z = e2.length > 1 ? [e2[e2.length - 1].point[0], e2[e2.length - 1].point[1]] : c(e2[0].point, [1, 1]), Q = [], $ = [];
  if (e2.length === 1) {
    if (!(I2 || L2) || x2) return k(X, U || H);
  } else {
    I2 || L2 && e2.length === 1 || (S2 ? Q.push(...A(X, B[0], 13)) : Q.push(...j(X, z[0], B[0])));
    let t2 = h(s(e2[e2.length - 1].vector));
    L2 || I2 && e2.length === 1 ? $.push(Z) : T2 ? $.push(...M(Z, t2, H, 29)) : $.push(...ne(Z, t2, H));
  }
  return z.concat($, B.reverse(), Q);
}
var F = [0, 0];
function I(e2) {
  return e2 != null && e2 >= 0;
}
function L(e2, t2 = {}) {
  var _a;
  let { streamline: i2 = 0.5, size: a2 = 16, last: o2 = false } = t2;
  if (e2.length === 0) return [];
  let s2 = 0.15 + (1 - i2) * 0.85, l2 = Array.isArray(e2[0]) ? e2 : e2.map(({ x: e3, y: t3, pressure: r2 = n }) => [e3, t3, r2]);
  if (l2.length === 2) {
    let e3 = l2[1];
    l2 = l2.slice(0, -1);
    for (let t3 = 1; t3 < 5; t3++) l2.push(w(l2[0], e3, t3 / 4));
  }
  l2.length === 1 && (l2 = [...l2, [...c(l2[0], r), ...l2[0].slice(2)]]);
  let u2 = [{ point: [l2[0][0], l2[0][1]], pressure: I(l2[0][2]) ? l2[0][2] : 0.25, vector: [...r], distance: 0, runningLength: 0 }], f2 = false, p2 = 0, m2 = u2[0], h2 = l2.length - 1;
  for (let e3 = 1; e3 < l2.length; e3++) {
    let t3 = o2 && e3 === h2 ? [l2[e3][0], l2[e3][1]] : w(m2.point, l2[e3], s2);
    if (_(m2.point, t3)) continue;
    let r2 = x(t3, m2.point);
    if (p2 += r2, e3 < h2 && !f2) {
      if (p2 < a2) continue;
      f2 = true;
    }
    d(F, m2.point, t3), m2 = { point: t3, pressure: I(l2[e3][2]) ? l2[e3][2] : n, vector: b(F), distance: r2, runningLength: p2 }, u2.push(m2);
  }
  return u2[0].vector = ((_a = u2[1]) == null ? void 0 : _a.vector) || [0, 0], u2;
}
function R(e2, t2 = {}) {
  return P(L(e2, t2), t2);
}

// src/types.ts
var fillStyles = () => [
  ["solid", tr("\u5B9E\u5FC3", "Solid")],
  ["hatch", tr("\u659C\u7EBF", "Hatch")],
  ["cross", tr("\u7F51\u683C\u7EBF", "Crosshatch")],
  ["dots", tr("\u5706\u70B9", "Dots")],
  ["stipple", tr("\u7535\u5B50\u4E91\uFF08\u968F\u673A\u70B9\uFF09", "Stipple (random dots)")]
];
var BG_PATTERNS = ["grid", "dots", "lines"];
var DEFAULT_SETTINGS = {
  penOnly: true,
  thinning: 0.6,
  smoothing: 0.5,
  streamline: 0.3,
  pressureGamma: 1,
  prediction: true,
  desynchronized: true,
  defaultBackground: "#ffffff",
  bgChosen: false,
  defaultPattern: null,
  snap: true,
  leftHand: false,
  fillGap: 5,
  glFill: true,
  hubX: 0,
  hubY: 0,
  recentColors: [],
  lastShape: "rect",
  eraserSize: 24,
  lang: "auto",
  hmerEnabled: true,
  hmerDir: "",
  hmerKeepInk: false,
  hmerSamples: true,
  hmerSampleDir: "Pen Canvas samples"
};

// src/geometry.ts
var cache = /* @__PURE__ */ new WeakMap();
function strokeOutlinePath(points, s2) {
  const outline = R(points, {
    size: s2.size,
    thinning: s2.thinning,
    smoothing: s2.smoothing,
    streamline: s2.streamline,
    simulatePressure: s2.sim,
    last: true
    // same for live and final render -> no shape change on pen-up
  });
  const p2 = new Path2D();
  const n2 = outline.length;
  if (n2 < 2) return p2;
  p2.moveTo(outline[0][0], outline[0][1]);
  for (let i2 = 0; i2 < n2; i2++) {
    const a2 = outline[i2], b2 = outline[(i2 + 1) % n2];
    p2.quadraticCurveTo(a2[0], a2[1], (a2[0] + b2[0]) / 2, (a2[1] + b2[1]) / 2);
  }
  p2.closePath();
  return p2;
}
function polygonPath(pts) {
  const p2 = new Path2D();
  if (!pts.length) return p2;
  p2.moveTo(pts[0][0], pts[0][1]);
  for (let i2 = 1; i2 < pts.length; i2++) p2.lineTo(pts[i2][0], pts[i2][1]);
  p2.closePath();
  return p2;
}
function arrowGeom(it) {
  const dx = it.x2 - it.x1, dy = it.y2 - it.y1;
  const len = Math.hypot(dx, dy) || 1;
  let h2 = Math.max(it.size * 3.5, 10);
  if (h2 > len * 0.6) h2 = len * 0.6;
  const ux = dx / len, uy = dy / len;
  const bx = it.x2 - ux * h2, by = it.y2 - uy * h2;
  const w2 = h2 * 0.55;
  return {
    shaftEnd: [bx + ux * h2 * 0.2, by + uy * h2 * 0.2],
    head: [[it.x2, it.y2], [bx - uy * w2, by + ux * w2], [bx + uy * w2, by - ux * w2]]
  };
}
function shapePath(it) {
  const p2 = new Path2D();
  const x2 = Math.min(it.x1, it.x2), y2 = Math.min(it.y1, it.y2);
  const w2 = Math.abs(it.x2 - it.x1), h2 = Math.abs(it.y2 - it.y1);
  switch (it.type) {
    case "rect":
      p2.rect(x2, y2, w2, h2);
      return { path: p2 };
    case "ellipse":
      p2.ellipse(x2 + w2 / 2, y2 + h2 / 2, w2 / 2, h2 / 2, 0, 0, Math.PI * 2);
      return { path: p2 };
    case "line":
      p2.moveTo(it.x1, it.y1);
      p2.lineTo(it.x2, it.y2);
      return { path: p2 };
    case "arrow": {
      const g2 = arrowGeom(it);
      p2.moveTo(it.x1, it.y1);
      p2.lineTo(g2.shaftEnd[0], g2.shaftEnd[1]);
      return { path: p2, head: polygonPath(g2.head) };
    }
  }
}
function polyline(it) {
  if (it.type === "stroke") return { pts: it.points, closed: !!it.fill };
  if (it.type === "polygon") return { pts: it.points, closed: true };
  if (it.type === "formula") return { pts: [[it.x, it.y], [it.x + it.w, it.y], [it.x + it.w, it.y + it.h], [it.x, it.y + it.h]], closed: true };
  if (it.type === "rect") return { pts: [[it.x1, it.y1], [it.x2, it.y1], [it.x2, it.y2], [it.x1, it.y2]], closed: true };
  if (it.type === "ellipse") {
    const cx = (it.x1 + it.x2) / 2, cy = (it.y1 + it.y2) / 2;
    const rx = Math.abs(it.x2 - it.x1) / 2, ry = Math.abs(it.y2 - it.y1) / 2;
    const pts = [];
    for (let i2 = 0; i2 < 48; i2++) {
      const a2 = i2 / 48 * Math.PI * 2;
      pts.push([cx + rx * Math.cos(a2), cy + ry * Math.sin(a2)]);
    }
    return { pts, closed: true };
  }
  return { pts: [[it.x1, it.y1], [it.x2, it.y2]], closed: false };
}
function getCache(it) {
  var _a;
  let c2 = cache.get(it);
  if (c2) return c2;
  const pl = polyline(it).pts;
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const q of pl) {
    if (q[0] < x0) x0 = q[0];
    if (q[0] > x1) x1 = q[0];
    if (q[1] < y0) y0 = q[1];
    if (q[1] > y1) y1 = q[1];
  }
  const pad = it.size * (it.type === "arrow" ? 4 : 1) + 1;
  const bbox = { x0: x0 - pad, y0: y0 - pad, x1: x1 + pad, y1: y1 + pad };
  const gbox = { x0, y0, x1, y1 };
  if (it.type === "stroke") {
    c2 = { path: strokeOutlinePath(it.points, it), bbox, gbox, fillPath: it.fill ? polygonPath(it.points) : void 0 };
  } else if (it.type === "polygon") {
    c2 = { path: polygonPath(it.points), bbox, gbox };
    for (const h2 of (_a = it.holes) != null ? _a : []) c2.path.addPath(polygonPath(h2));
  } else if (it.type === "formula") {
    c2 = { path: new Path2D(), bbox, gbox };
  } else {
    const sp = shapePath(it);
    c2 = { path: sp.path, head: sp.head, bbox, gbox };
  }
  cache.set(it, c2);
  return c2;
}
function itemBBox(it) {
  return getCache(it).bbox;
}
function itemGeomBBox(it) {
  return getCache(it).gbox;
}
function intersects(a2, b2) {
  return a2.x0 <= b2.x1 && a2.x1 >= b2.x0 && a2.y0 <= b2.y1 && a2.y1 >= b2.y0;
}
var RES = 4;
var specs = /* @__PURE__ */ new Map();
var patterns = /* @__PURE__ */ new Map();
var screens = /* @__PURE__ */ new Map();
function tileSpec(style, density) {
  const key = `${style}|${density}`;
  const hit = specs.get(key);
  if (hit) return hit;
  const d2 = density <= 10 ? density * 10 : density;
  const TILE = Math.round(800 / Math.max(10, Math.min(100, d2)));
  const size = style === "stipple" ? 512 : TILE;
  const dots = [], lines = [];
  if (style === "hatch" || style === "cross") {
    lines.push(-1, size + 1, size + 1, -1, -1, 1, 1, -1, size - 1, size + 1, size + 1, size - 1);
    if (style === "cross") lines.push(-1, -1, size + 1, size + 1, size - 1, -1, size + 1, 1, -1, size - 1, 1, size + 1);
  } else if (style === "dots") {
    dots.push(size / 4, size / 4, 1.6, size * 3 / 4, size * 3 / 4, 1.6);
  } else {
    let seed = 12345;
    const rnd = () => {
      seed = seed + 1831565813 | 0;
      let t2 = Math.imul(seed ^ seed >>> 15, 1 | seed);
      t2 = t2 + Math.imul(t2 ^ t2 >>> 7, 61 | t2) ^ t2;
      return ((t2 ^ t2 >>> 14) >>> 0) / 4294967296;
    };
    for (let i2 = 0, n2 = Math.round(size * size * 0.025 * (16 / TILE) ** 2); i2 < n2; i2++) dots.push(rnd() * size, rnd() * size, 0.6 + rnd() * 0.9);
  }
  const nc = Math.max(1, Math.round(size / 32)), cell = size / nc;
  const cellOf = (k3) => Math.min(nc - 1, Math.floor(dots[k3 + 1] / cell)) * nc + Math.min(nc - 1, Math.floor(dots[k3] / cell));
  const start = new Uint32Array(nc * nc + 1);
  for (let k3 = 0; k3 < dots.length; k3 += 3) start[cellOf(k3) + 1]++;
  for (let i2 = 0; i2 < nc * nc; i2++) start[i2 + 1] += start[i2];
  const fill = start.slice(0, nc * nc), sorted = new Float32Array(dots.length);
  for (let k3 = 0; k3 < dots.length; k3 += 3) {
    const at = fill[cellOf(k3)]++ * 3;
    sorted[at] = dots[k3];
    sorted[at + 1] = dots[k3 + 1];
    sorted[at + 2] = dots[k3 + 2];
  }
  const spec = { size, res: Math.min(RES, 2048 / size), dots: sorted, lines, cell, nc, start };
  specs.set(key, spec);
  return spec;
}
function paintTiles(t2, sp, r2) {
  const { size, dots, lines } = sp;
  const i0 = Math.floor((r2.x0 - 2) / size), i1 = Math.floor((r2.x1 + 2) / size);
  const j0 = Math.floor((r2.y0 - 2) / size), j1 = Math.floor((r2.y1 + 2) / size);
  if (dots.length) {
    t2.beginPath();
    const { cell, nc, start } = sp;
    for (let j2 = j0; j2 <= j1; j2++) for (let i2 = i0; i2 <= i1; i2++) {
      const ox = i2 * size, oy = j2 * size;
      const cx0 = Math.max(0, Math.floor((r2.x0 - ox - 2) / cell)), cx1 = Math.min(nc - 1, Math.floor((r2.x1 - ox + 2) / cell));
      const cy0 = Math.max(0, Math.floor((r2.y0 - oy - 2) / cell)), cy1 = Math.min(nc - 1, Math.floor((r2.y1 - oy + 2) / cell));
      for (let cy = cy0; cy <= cy1; cy++) for (let cx = cx0; cx <= cx1; cx++) {
        const q = cy * nc + cx;
        for (let k3 = start[q] * 3, e2 = start[q + 1] * 3; k3 < e2; k3 += 3) {
          const x2 = ox + dots[k3], y2 = oy + dots[k3 + 1], rr = dots[k3 + 2];
          if (x2 + rr < r2.x0 || x2 - rr > r2.x1 || y2 + rr < r2.y0 || y2 - rr > r2.y1) continue;
          t2.moveTo(x2 + rr, y2);
          t2.arc(x2, y2, rr, 0, Math.PI * 2);
        }
      }
    }
    t2.fill();
  }
  if (lines.length) {
    t2.lineWidth = 1.2;
    t2.lineCap = "square";
    t2.beginPath();
    for (let j2 = j0; j2 <= j1; j2++) for (let i2 = i0; i2 <= i1; i2++) {
      const ox = i2 * size, oy = j2 * size;
      for (let k3 = 0; k3 < lines.length; k3 += 4) {
        t2.moveTo(ox + lines[k3], oy + lines[k3 + 1]);
        t2.lineTo(ox + lines[k3 + 2], oy + lines[k3 + 3]);
      }
    }
    t2.stroke();
  }
}
function fillPattern(ctx, color, sp, key) {
  const hit = patterns.get(key);
  if (hit) return hit.pat;
  const cv = createEl("canvas");
  cv.width = cv.height = Math.ceil(sp.size * sp.res);
  const t2 = cv.getContext("2d");
  t2.scale(sp.res, sp.res);
  t2.strokeStyle = t2.fillStyle = color;
  paintTiles(t2, sp, { x0: 0, y0: 0, x1: sp.size, y1: sp.size });
  const pat = ctx.createPattern(cv, "repeat");
  if (!pat) return color;
  pat.setTransform(new DOMMatrix().scale(1 / sp.res));
  if (patterns.size >= 12) patterns.delete(patterns.keys().next().value);
  patterns.set(key, { pat, res: sp.res });
  return pat;
}
function patternFill(ctx, it, clip, rule, bbox) {
  var _a, _b;
  const style = it.fillStyle, density = (_a = it.fillDensity) != null ? _a : 50, color = it.fill;
  const sp = tileSpec(style, density);
  const m2 = ctx.getTransform();
  const px = Math.hypot(m2.a, m2.b);
  if (px <= sp.res * 1.1) {
    ctx.fillStyle = fillPattern(ctx, color, sp, `${color}|${style}|${density}`);
    ctx.fill(clip, rule);
    return;
  }
  const cw = ctx.canvas.width, ch = ctx.canvas.height;
  const key = `${color}|${style}|${density}|${m2.a},${m2.b},${m2.c},${m2.d},${m2.e},${m2.f},${cw},${ch}`;
  let L2 = screens.get(key);
  if (!L2) {
    let cv;
    if (screens.size >= 6) {
      const k0 = screens.keys().next().value;
      cv = (_b = screens.get(k0)) == null ? void 0 : _b.cv;
      screens.delete(k0);
    }
    cv != null ? cv : cv = createEl("canvas");
    if (cv.width !== cw || cv.height !== ch) {
      cv.width = cw;
      cv.height = ch;
    }
    const t2 = cv.getContext("2d");
    t2.setTransform(1, 0, 0, 1, 0, 0);
    t2.clearRect(0, 0, cw, ch);
    t2.setTransform(m2);
    t2.fillStyle = t2.strokeStyle = color;
    const inv = m2.inverse();
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const [sx, sy] of [[0, 0], [cw, 0], [0, ch], [cw, ch]]) {
      const p2 = inv.transformPoint(new DOMPoint(sx, sy));
      x0 = Math.min(x0, p2.x);
      y0 = Math.min(y0, p2.y);
      x1 = Math.max(x1, p2.x);
      y1 = Math.max(y1, p2.y);
    }
    paintTiles(t2, sp, { x0, y0, x1, y1 });
    L2 = { cv };
    screens.set(key, L2);
  }
  ctx.save();
  ctx.clip(clip, rule);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.drawImage(L2.cv, 0, 0);
  ctx.restore();
  void bbox;
}
function isFillOnly(it) {
  return it.type === "polygon" && it.size <= 0;
}
function drawItem(ctx, it) {
  drawFill(ctx, it);
  drawLine(ctx, it);
}
function drawFill(ctx, it) {
  if (!it.fill || it.type === "line" || it.type === "arrow") return;
  const c2 = getCache(it);
  const path = it.type === "stroke" ? c2.fillPath : c2.path;
  if (!path) return;
  const rule = it.type === "stroke" ? "nonzero" : "evenodd";
  if (it.fillStyle && it.fillStyle !== "solid") {
    patternFill(ctx, it, path, rule, c2.bbox);
    return;
  }
  ctx.fillStyle = it.fill;
  ctx.fill(path, rule);
}
function drawLine(ctx, it) {
  if (it.type === "formula") return;
  const c2 = getCache(it);
  if (it.type === "stroke") {
    ctx.fillStyle = it.color;
    ctx.fill(c2.path);
    return;
  }
  if (it.size <= 0) return;
  ctx.strokeStyle = it.color;
  ctx.lineWidth = it.size;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.stroke(c2.path);
  if (c2.head) {
    ctx.fillStyle = it.color;
    ctx.fill(c2.head);
    ctx.stroke(c2.head);
  }
}
var OPEN_GAP = 0.6;
function strokeGap(it) {
  if (it.type !== "stroke" || it.points.length < 3) return null;
  const pts = it.points, a2 = pts[0], z = pts[pts.length - 1];
  const b2 = getCache(it).gbox;
  const gap = Math.hypot(a2[0] - z[0], a2[1] - z[1]);
  return gap < Math.max(8, OPEN_GAP * Math.hypot(b2.x1 - b2.x0, b2.y1 - b2.y0)) ? [z, a2] : null;
}
function fillTouchesCircle(it, x2, y2, r2) {
  if (!it.fill || it.type === "line" || it.type === "arrow") return false;
  const b2 = getCache(it).gbox;
  if (x2 < b2.x0 - r2 || x2 > b2.x1 + r2 || y2 < b2.y0 - r2 || y2 > b2.y1 + r2) return false;
  const pts = polyline(it).pts;
  const holes = it.type === "polygon" && it.holes ? it.holes : [];
  if (inPoly(x2, y2, pts) && !holes.some((h2) => inPoly(x2, y2, h2))) return true;
  for (const ring of [pts, ...holes]) for (let i2 = 0; i2 < ring.length; i2++) {
    const p2 = ring[i2], q = ring[(i2 + 1) % ring.length];
    if (distSeg(x2, y2, p2[0], p2[1], q[0], q[1]) <= r2) return true;
  }
  return false;
}
function polygonArea(pts) {
  let a2 = 0;
  for (let i2 = 0, j2 = pts.length - 1; i2 < pts.length; j2 = i2++) a2 += (pts[j2][0] + pts[i2][0]) * (pts[j2][1] - pts[i2][1]);
  return Math.abs(a2 / 2);
}
function closedOutline(it) {
  if (it.type === "line" || it.type === "arrow" || it.type === "formula" || isFillOnly(it)) return null;
  const { pts } = polyline(it);
  if (it.type !== "stroke") return pts;
  if (pts.length < 3) return null;
  const b2 = getCache(it).gbox;
  const gap = Math.hypot(pts[0][0] - pts[pts.length - 1][0], pts[0][1] - pts[pts.length - 1][1]);
  return gap < Math.max(8, OPEN_GAP * Math.hypot(b2.x1 - b2.x0, b2.y1 - b2.y0)) ? pts : null;
}
function pointInPoly(x2, y2, pts) {
  return inPoly(x2, y2, pts);
}
function drawShape(ctx, it) {
  if (it.type === "polygon") {
    drawShapeWith(ctx, it, polygonPath(it.points));
    return;
  }
  const sp = shapePath(it);
  drawShapeWith(ctx, it, sp.path, sp.head);
}
function drawShapeWith(ctx, it, path, head) {
  if (it.fill && (it.type === "rect" || it.type === "ellipse" || it.type === "polygon")) {
    ctx.fillStyle = it.fill;
    ctx.fill(path);
  }
  ctx.strokeStyle = it.color;
  ctx.lineWidth = it.size;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.stroke(path);
  if (head) {
    ctx.fillStyle = it.color;
    ctx.fill(head);
    ctx.stroke(head);
  }
}
function distSeg(px, py, ax, ay, bx, by) {
  const dx = bx - ax, dy = by - ay;
  const l2 = dx * dx + dy * dy;
  let t2 = l2 ? ((px - ax) * dx + (py - ay) * dy) / l2 : 0;
  t2 = Math.max(0, Math.min(1, t2));
  return Math.hypot(ax + t2 * dx - px, ay + t2 * dy - py);
}
function inPoly(x2, y2, pts) {
  let inside = false;
  for (let i2 = 0, j2 = pts.length - 1; i2 < pts.length; j2 = i2++) {
    const xi = pts[i2][0], yi = pts[i2][1], xj = pts[j2][0], yj = pts[j2][1];
    if (yi > y2 !== yj > y2 && x2 < (xj - xi) * (y2 - yi) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}
function distBox(x2, y2, b2) {
  return Math.hypot(Math.max(b2.x0 - x2, 0, x2 - b2.x1), Math.max(b2.y0 - y2, 0, y2 - b2.y1));
}
function hitItem(it, x2, y2, r2, linesOnly = false) {
  var _a;
  if (it.type === "formula") return distBox(x2, y2, getCache(it).gbox) <= r2;
  const b2 = getCache(it).bbox;
  if (x2 < b2.x0 - r2 || x2 > b2.x1 + r2 || y2 < b2.y0 - r2 || y2 > b2.y1 + r2) return false;
  const { pts, closed } = polyline(it);
  const tol = it.size / 2 + r2;
  if (linesOnly && isFillOnly(it)) return false;
  if (pts.length === 1) return Math.hypot(pts[0][0] - x2, pts[0][1] - y2) < tol;
  for (let i2 = 1; i2 < pts.length; i2++) if (distSeg(x2, y2, pts[i2 - 1][0], pts[i2 - 1][1], pts[i2][0], pts[i2][1]) < tol) return true;
  if (closed && it.type !== "stroke" && distSeg(x2, y2, pts[pts.length - 1][0], pts[pts.length - 1][1], pts[0][0], pts[0][1]) < tol) return true;
  if (!linesOnly && it.fill && closed && inPoly(x2, y2, pts)) {
    if (it.type === "polygon" && ((_a = it.holes) == null ? void 0 : _a.some((h2) => inPoly(x2, y2, h2)))) return false;
    return true;
  }
  return false;
}
function translateItem(it, dx, dy) {
  if (it.type === "stroke") {
    return { ...it, points: it.points.map((p2) => [round(p2[0] + dx, 2), round(p2[1] + dy, 2), p2[2]]) };
  }
  if (it.type === "formula") return { ...it, x: round(it.x + dx, 2), y: round(it.y + dy, 2) };
  if (it.type === "polygon") {
    const mv = (ring) => ring.map((p2) => [round(p2[0] + dx, 2), round(p2[1] + dy, 2)]);
    return { ...it, points: mv(it.points), ...it.holes ? { holes: it.holes.map(mv) } : {} };
  }
  return { ...it, x1: round(it.x1 + dx, 2), y1: round(it.y1 + dy, 2), x2: round(it.x2 + dx, 2), y2: round(it.y2 + dy, 2) };
}
function round(v2, d2) {
  const m2 = Math.pow(10, d2);
  return Math.round(v2 * m2) / m2;
}
function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}
function serialize(d2) {
  const head = JSON.stringify({ type: d2.type, version: d2.version, background: d2.background, ...d2.pattern ? { pattern: d2.pattern } : {} });
  const items = d2.items.map((i2) => JSON.stringify(i2));
  return head.slice(0, -1) + ',"items":[' + (items.length ? "\n" + items.join(",\n") + "\n" : "") + "]}\n";
}
function emptyDoc(bg, pattern = null) {
  return { type: "pen-canvas", version: 1, background: bg, ...pattern ? { pattern } : {}, items: [] };
}
function parseDoc(text) {
  if (!text.trim()) return null;
  const raw = JSON.parse(text);
  if (raw.type !== "pen-canvas" || !Array.isArray(raw.items)) throw new Error(tr("\u4E0D\u662F pen-canvas \u6587\u4EF6", "Not a pen-canvas file"));
  const items = raw.items.filter((i2) => i2 && typeof i2 === "object" && typeof i2.type === "string" && (i2.type === "stroke" || i2.type === "polygon" ? Array.isArray(i2.points) && i2.points.length > 0 : i2.type === "formula" ? typeof i2.tex === "string" && isFinite(i2.x) && isFinite(i2.y) : ["rect", "ellipse", "line", "arrow"].includes(i2.type)));
  for (const i2 of items) {
    if (!i2.id) i2.id = uid();
    if (typeof i2.size !== "number") i2.size = 3;
    if (!i2.color) i2.color = "#1e1e1e";
    if (i2.fill === void 0) i2.fill = null;
    if (i2.type === "formula") {
      i2.fill = null;
      if (!(i2.fontSize > 0)) i2.fontSize = 24;
      if (!(i2.w > 0)) i2.w = Math.max(1, i2.tex.length) * i2.fontSize * 0.5;
      if (!(i2.h > 0)) i2.h = i2.fontSize * 1.2;
    }
    if (i2.type === "stroke") {
      if (typeof i2.thinning !== "number") i2.thinning = 0.6;
      if (typeof i2.smoothing !== "number") i2.smoothing = 0.5;
      if (typeof i2.streamline !== "number") i2.streamline = 0.3;
      if (typeof i2.sim !== "boolean") i2.sim = false;
      i2.points = i2.points.map((p2) => [p2[0], p2[1], typeof p2[2] === "number" ? p2[2] : 0.5]);
    }
  }
  const pattern = BG_PATTERNS.includes(raw.pattern) ? { pattern: raw.pattern } : {};
  return { type: "pen-canvas", version: 1, background: typeof raw.background === "string" ? raw.background : "#ffffff", ...pattern, items };
}
function segsCross(ax, ay, bx, by, cx, cy, dx, dy) {
  const o2 = (px, py, qx, qy, rx, ry) => Math.sign((qx - px) * (ry - py) - (qy - py) * (rx - px));
  return o2(ax, ay, bx, by, cx, cy) !== o2(ax, ay, bx, by, dx, dy) && o2(cx, cy, dx, dy, ax, ay) !== o2(cx, cy, dx, dy, bx, by);
}
function itemTouchesBox(it, b2) {
  if (!intersects(getCache(it).gbox, b2)) return false;
  if (it.type === "formula") return true;
  const { pts, closed } = polyline(it);
  const inBox = (p2) => p2[0] >= b2.x0 && p2[0] <= b2.x1 && p2[1] >= b2.y0 && p2[1] <= b2.y1;
  if (pts.some(inBox)) return true;
  const edges = [[b2.x0, b2.y0, b2.x1, b2.y0], [b2.x1, b2.y0, b2.x1, b2.y1], [b2.x1, b2.y1, b2.x0, b2.y1], [b2.x0, b2.y1, b2.x0, b2.y0]];
  const n2 = pts.length;
  for (let i2 = 0; i2 < (closed ? n2 : n2 - 1); i2++) {
    const p2 = pts[i2], q = pts[(i2 + 1) % n2];
    for (const e2 of edges) if (segsCross(p2[0], p2[1], q[0], q[1], e2[0], e2[1], e2[2], e2[3])) return true;
  }
  return false;
}
function fillRings(it) {
  var _a;
  if (!it.fill || it.type === "line" || it.type === "arrow") return null;
  if (it.type === "stroke") return { rings: [it.points], evenodd: false };
  if (it.type === "polygon") return { rings: [it.points, ...(_a = it.holes) != null ? _a : []], evenodd: true };
  if (it.type === "ellipse") {
    const cx = (it.x1 + it.x2) / 2, cy = (it.y1 + it.y2) / 2;
    const rx = Math.abs(it.x2 - it.x1) / 2, ry = Math.abs(it.y2 - it.y1) / 2;
    const pts = [];
    for (let i2 = 0; i2 < 128; i2++) {
      const a2 = i2 / 128 * Math.PI * 2;
      pts.push([cx + rx * Math.cos(a2), cy + ry * Math.sin(a2)]);
    }
    return { rings: [pts], evenodd: true };
  }
  return { rings: [polyline(it).pts], evenodd: true };
}
function patternTile(density) {
  const d2 = density <= 10 ? density * 10 : density;
  return Math.round(800 / Math.max(10, Math.min(100, d2)));
}
function scaleFormula(it, ax, ay, f2) {
  return { ...it, x: round(ax + (it.x - ax) * f2, 2), y: round(ay + (it.y - ay) * f2, 2), fontSize: round(it.fontSize * f2, 2), w: round(it.w * f2, 2), h: round(it.h * f2, 2) };
}

// src/fill.ts
var MAX_CELLS = 4e6;
function bucketRegion(items, vb, scale, wx, wy, gapPx = 5) {
  let k3 = scale;
  let W2 = Math.ceil((vb.x1 - vb.x0) * k3), H = Math.ceil((vb.y1 - vb.y0) * k3);
  if (W2 * H > MAX_CELLS) {
    const f2 = Math.sqrt(MAX_CELLS / (W2 * H));
    k3 *= f2;
    W2 = Math.ceil(W2 * f2);
    H = Math.ceil(H * f2);
  }
  const cv = createEl("canvas");
  cv.width = W2;
  cv.height = H;
  const ctx = cv.getContext("2d", { willReadFrequently: true });
  ctx.setTransform(k3, 0, 0, k3, -vb.x0 * k3, -vb.y0 * k3);
  for (const it of items) {
    if (!intersects(itemBBox(it), vb)) continue;
    drawLine(ctx, it);
    const g2 = strokeGap(it);
    if (g2) {
      ctx.strokeStyle = "#000";
      ctx.lineWidth = Math.max(it.size, 1.5 / k3);
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(g2[0][0], g2[0][1]);
      ctx.lineTo(g2[1][0], g2[1][1]);
      ctx.stroke();
    }
  }
  const data = ctx.getImageData(0, 0, W2, H).data;
  const wall = new Uint8Array(W2 * H);
  for (let i2 = 0; i2 < W2 * H; i2++) if (data[i2 * 4 + 3] > 8) wall[i2] = 1;
  const close = 1 + Math.round(gapPx / 2 * (k3 / scale));
  const wall2 = dilate(wall, W2, H, close, null);
  const sx = Math.floor((wx - vb.x0) * k3), sy = Math.floor((wy - vb.y0) * k3);
  if (sx < 0 || sy < 0 || sx >= W2 || sy >= H) return { kind: "open" };
  if (wall2[sy * W2 + sx]) return { kind: "wall" };
  const reg = new Uint8Array(W2 * H);
  const stack = new Int32Array(W2 * H);
  let sp = 0;
  stack[sp++] = sy * W2 + sx;
  reg[sy * W2 + sx] = 1;
  while (sp) {
    const i2 = stack[--sp];
    const x2 = i2 % W2, y2 = (i2 - x2) / W2;
    if (x2 === 0 || y2 === 0 || x2 === W2 - 1 || y2 === H - 1) return { kind: "open" };
    for (const j2 of [i2 - 1, i2 + 1, i2 - W2, i2 + W2]) if (!reg[j2] && !wall2[j2]) {
      reg[j2] = 1;
      stack[sp++] = j2;
    }
  }
  let cur = dilate(reg, W2, H, close, wall);
  let filled = 0;
  for (let i2 = 0; i2 < W2 * H; i2++) filled += cur[i2];
  cur = dilate(cur, W2, H, Math.max(2, Math.round(2 * k3 / scale)), null);
  const rings = traceRings(cur, W2, H).map(
    (ring) => simplifyClosed(ring, 0.8).map(([x2, y2]) => [round(vb.x0 + (x2 + 0.5) / k3, 2), round(vb.y0 + (y2 + 0.5) / k3, 2)])
  ).filter((r2) => r2.length >= 3);
  return { kind: "region", rings, area: filled / (k3 * k3) };
}
var CASES = [
  [],
  ["LB"],
  ["BR"],
  ["LR"],
  ["TR"],
  ["TR", "LB"],
  ["TB"],
  ["TL"],
  ["TL"],
  ["TB"],
  ["TL", "BR"],
  ["TR"],
  ["LR"],
  ["BR"],
  ["LB"],
  []
];
function traceRings(m2, W2, H) {
  const at = (x2, y2) => x2 >= 0 && y2 >= 0 && x2 < W2 && y2 < H ? m2[y2 * W2 + x2] : 0;
  const key = (x2, y2) => (y2 + 2) * (2 * W2 + 8) + (x2 + 2);
  const adj = /* @__PURE__ */ new Map();
  const pos = /* @__PURE__ */ new Map();
  const link = (a2, b2) => {
    const la = adj.get(a2), lb = adj.get(b2);
    if (la) la.push(b2);
    else adj.set(a2, [b2]);
    if (lb) lb.push(a2);
    else adj.set(b2, [a2]);
  };
  for (let y2 = -1; y2 < H; y2++) for (let x2 = -1; x2 < W2; x2++) {
    const c2 = at(x2, y2) << 3 | at(x2 + 1, y2) << 2 | at(x2 + 1, y2 + 1) << 1 | at(x2, y2 + 1);
    for (const seg of CASES[c2]) {
      const pts = seg.split("").map((e2) => {
        const p2 = e2 === "T" ? [x2 + 0.5, y2] : e2 === "R" ? [x2 + 1, y2 + 0.5] : e2 === "B" ? [x2 + 0.5, y2 + 1] : [x2, y2 + 0.5];
        const kk = key(Math.round(p2[0] * 2), Math.round(p2[1] * 2));
        pos.set(kk, p2);
        return kk;
      });
      link(pts[0], pts[1]);
    }
  }
  const used = /* @__PURE__ */ new Set();
  const rings = [];
  for (const start of adj.keys()) {
    if (used.has(start)) continue;
    const ring = [];
    let prev = -1, cur = start;
    while (!used.has(cur)) {
      used.add(cur);
      ring.push(pos.get(cur));
      const n2 = adj.get(cur);
      const next = n2[0] !== prev ? n2[0] : n2[1];
      prev = cur;
      cur = next;
    }
    rings.push(ring);
  }
  return rings;
}
function rdp(pts, eps) {
  if (pts.length < 3) return pts.slice();
  const [ax, ay] = pts[0], [bx, by] = pts[pts.length - 1];
  const dx = bx - ax, dy = by - ay, len = Math.hypot(dx, dy);
  let maxD = -1, idx = 0;
  for (let i2 = 1; i2 < pts.length - 1; i2++) {
    const d2 = len ? Math.abs((pts[i2][0] - ax) * dy - (pts[i2][1] - ay) * dx) / len : Math.hypot(pts[i2][0] - ax, pts[i2][1] - ay);
    if (d2 > maxD) {
      maxD = d2;
      idx = i2;
    }
  }
  if (maxD <= eps) return [pts[0], pts[pts.length - 1]];
  return rdp(pts.slice(0, idx + 1), eps).slice(0, -1).concat(rdp(pts.slice(idx), eps));
}
function simplifyClosed(ring, eps) {
  if (ring.length < 8) return ring;
  const half = Math.floor(ring.length / 2);
  const a2 = rdp(ring.slice(0, half + 1), eps), b2 = rdp(ring.slice(half).concat([ring[0]]), eps);
  return a2.slice(0, -1).concat(b2.slice(0, -1));
}
function dilate(src, W2, H, n2, block) {
  let cur = src;
  for (let step = 0; step < n2; step++) {
    const nx = cur.slice();
    for (let y2 = 1; y2 < H - 1; y2++) for (let x2 = 1; x2 < W2 - 1; x2++) {
      const i2 = y2 * W2 + x2;
      if (cur[i2] || block && block[i2]) continue;
      if (cur[i2 - 1] || cur[i2 + 1] || cur[i2 - W2] || cur[i2 + W2]) nx[i2] = 1;
    }
    cur = nx;
  }
  return cur;
}

// src/glfill.ts
var VS = `#version 300 es
in vec2 a_pos;
uniform vec2 u_scale;
uniform vec2 u_off;
uniform vec2 u_shift;
out vec2 v_world;
void main() {
	v_world = a_pos;
	gl_Position = vec4((a_pos + u_shift) * u_scale + u_off, 0.0, 1.0);
}`;
var FS = `#version 300 es
precision highp float;
precision highp int;
in vec2 v_world;
uniform vec4 u_color;
uniform int u_style;
uniform float u_tile;
uniform float u_px;
out vec4 o;

uint hash(uvec2 p) {
	uint h = p.x * 1597334677u ^ p.y * 3812015801u;
	h ^= h >> 16; h *= 0x7feb352du; h ^= h >> 15; h *= 0x846ca68bu; h ^= h >> 16;
	return h;
}
float rnd(inout uint s) {
	s = s * 747796405u + 2891336453u;
	uint w = ((s >> ((s >> 28u) + 4u)) ^ s) * 277803737u;
	w = (w >> 22u) ^ w;
	return float(w) / 4294967296.0;
}
float cover(float r, float d, float px) { return clamp((r - d) / px + 0.5, 0.0, 1.0); }

void main() {
	vec2 p = v_world;
	float T = u_tile, px = u_px, a = 1.0;
	if (u_style == 1 || u_style == 2) {
		float s = T * 0.70710678; // distance between parallel lines
		float c = cover(0.6, abs(fract((p.x + p.y) / T + 0.5) - 0.5) * s, px);
		float mean = 1.2 / s;
		if (u_style == 2) {
			c = max(c, cover(0.6, abs(fract((p.x - p.y) / T + 0.5) - 0.5) * s, px));
			mean = 2.0 * mean - mean * mean;
		}
		a = mix(c, min(mean, 1.0), smoothstep(0.25 * s, 0.7 * s, px));
	} else if (u_style == 3) {
		vec2 q = mod(p, T);
		float d = min(length(q - vec2(T * 0.25)), length(q - vec2(T * 0.75)));
		float mean = 2.0 * 3.14159265 * 1.6 * 1.6 / (T * T);
		a = mix(cover(1.6, d, px), min(mean, 1.0), smoothstep(1.0, 3.2, px));
	} else if (u_style == 4) {
		// "Electron cloud": each cell holds a dot with probability KEEP at a hashed position. Dot radius is
		// capped at half a cell, so only the 2x2 cells nearest the pixel can touch it.
		float rho = 0.025 * (16.0 / T) * (16.0 / T);
		const float KEEP = 0.6;
		float cs = sqrt(KEEP / rho);
		float mean = min(rho * 3.676, 1.0);
		float w = smoothstep(0.6, 2.4, px);
		if (w >= 1.0) { a = mean; } else {
			vec2 q = p / cs - 0.5;
			vec2 g = floor(q);
			float best = 0.0;
			for (int j = 0; j <= 1; j++) for (int i = 0; i <= 1; i++) {
				vec2 cc = g + vec2(float(i), float(j));
				uint s = hash(uvec2(ivec2(cc)));
				float keep = rnd(s);
				vec2 c = (cc + vec2(rnd(s), rnd(s))) * cs;
				float r = min(0.6 + 0.9 * rnd(s), 0.5 * cs);
				if (keep < KEEP) best = max(best, cover(r, length(p - c), px));
			}
			a = mix(best, mean, w);
		}
	}
	// No discard: the cover pass must run on every marked pixel so it can clear the stencil.
	float al = u_color.a * a;
	o = vec4(u_color.rgb * al, al);
}`;
var STYLE = { solid: 0, hatch: 1, cross: 2, dots: 3, stipple: 4 };
var geoCache = /* @__PURE__ */ new WeakMap();
function geometry(it) {
  const hit = geoCache.get(it);
  if (hit) return hit;
  const fr2 = fillRings(it);
  if (!fr2) return null;
  const tri = [];
  for (const ring of fr2.rings) {
    if (ring.length < 3) continue;
    const x02 = ring[0][0], y02 = ring[0][1];
    for (let i2 = 1; i2 < ring.length - 1; i2++) tri.push(x02, y02, ring[i2][0], ring[i2][1], ring[i2 + 1][0], ring[i2 + 1][1]);
  }
  const b2 = itemGeomBBox(it);
  const x0 = b2.x0 - 1, y0 = b2.y0 - 1, x1 = b2.x1 + 1, y1 = b2.y1 + 1;
  const g2 = { tri: Float32Array.from(tri), quad: Float32Array.of(x0, y0, x1, y0, x1, y1, x0, y0, x1, y1, x0, y1), evenodd: fr2.evenodd };
  geoCache.set(it, g2);
  return g2;
}
var colorCache = /* @__PURE__ */ new Map();
var colorCtx = null;
function parseColor(c2) {
  const hit = colorCache.get(c2);
  if (hit) return hit;
  if (!colorCtx) {
    const cv = createEl("canvas");
    cv.width = cv.height = 1;
    colorCtx = cv.getContext("2d", { willReadFrequently: true });
  }
  const ctx = colorCtx;
  if (!ctx) return [0, 0, 0, 1];
  ctx.clearRect(0, 0, 1, 1);
  ctx.fillStyle = "#000";
  ctx.fillStyle = c2;
  ctx.fillRect(0, 0, 1, 1);
  const d2 = ctx.getImageData(0, 0, 1, 1).data;
  const v2 = [d2[0] / 255, d2[1] / 255, d2[2] / 255, d2[3] / 255];
  if (colorCache.size > 256) colorCache.clear();
  colorCache.set(c2, v2);
  return v2;
}
var GLFillLayer = class _GLFillLayer {
  constructor(gl) {
    this.loc = {};
    // Uploaded vertex data: all fills of the document, rebuilt only when the item list changes.
    this.uploaded = [];
    this.offsets = /* @__PURE__ */ new Map();
    this.lost = false;
    var _a;
    this.gl = gl;
    const sh = (type, src) => {
      var _a2;
      const s2 = gl.createShader(type);
      gl.shaderSource(s2, src);
      gl.compileShader(s2);
      if (!gl.getShaderParameter(s2, gl.COMPILE_STATUS)) throw new Error((_a2 = gl.getShaderInfoLog(s2)) != null ? _a2 : "shader");
      return s2;
    };
    const p2 = gl.createProgram();
    gl.attachShader(p2, sh(gl.VERTEX_SHADER, VS));
    gl.attachShader(p2, sh(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(p2);
    if (!gl.getProgramParameter(p2, gl.LINK_STATUS)) throw new Error((_a = gl.getProgramInfoLog(p2)) != null ? _a : "link");
    this.prog = p2;
    for (const n2 of ["u_scale", "u_off", "u_shift", "u_color", "u_style", "u_tile", "u_px"]) this.loc[n2] = gl.getUniformLocation(p2, n2);
    this.aPos = gl.getAttribLocation(p2, "a_pos");
    this.buf = gl.createBuffer();
    gl.canvas.addEventListener("webglcontextlost", (e2) => {
      e2.preventDefault();
      this.lost = true;
    });
  }
  static create(cv) {
    try {
      const gl = cv.getContext("webgl2", { stencil: true, antialias: true, premultipliedAlpha: true, alpha: true, depth: false });
      if (!gl) return null;
      return new _GLFillLayer(gl);
    } catch (e2) {
      console.warn("[pen-canvas] WebGL fill layer unavailable", e2);
      return null;
    }
  }
  upload(items) {
    const same = items.length === this.uploaded.length && items.every((it, i2) => it === this.uploaded[i2]);
    if (same) return;
    const gl = this.gl;
    const parts = [];
    let n2 = 0;
    this.offsets.clear();
    for (const it of items) {
      const g2 = geometry(it);
      if (!g2) continue;
      this.offsets.set(it, { tri: n2 / 2, triN: g2.tri.length / 2, quad: (n2 + g2.tri.length) / 2 });
      parts.push(g2.tri, g2.quad);
      n2 += g2.tri.length + g2.quad.length;
    }
    const all = new Float32Array(n2);
    let at = 0;
    for (const p2 of parts) {
      all.set(p2, at);
      at += p2.length;
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, this.buf);
    gl.bufferData(gl.ARRAY_BUFFER, all, gl.DYNAMIC_DRAW);
    this.uploaded = items.slice();
  }
  /**
   * Draw all fills. k = device pixels per world unit, (tx, ty) = device-pixel translation,
   * vb = visible world box, shift(it) = extra world offset for items being dragged.
   */
  render(items, k3, tx, ty, vb, shift) {
    var _a, _b, _c, _d;
    if (this.lost) return;
    const gl = this.gl;
    const W2 = gl.canvas.width, H = gl.canvas.height;
    gl.viewport(0, 0, W2, H);
    gl.clearColor(0, 0, 0, 0);
    gl.clearStencil(0);
    gl.stencilMask(255);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.STENCIL_BUFFER_BIT);
    const fills = items.filter((it) => it.fill && it.type !== "line" && it.type !== "arrow");
    if (!fills.length) return;
    this.upload(fills);
    gl.useProgram(this.prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.buf);
    gl.enableVertexAttribArray(this.aPos);
    gl.vertexAttribPointer(this.aPos, 2, gl.FLOAT, false, 0, 0);
    gl.uniform2f(this.loc.u_scale, 2 * k3 / W2, -2 * k3 / H);
    gl.uniform2f(this.loc.u_off, 2 * tx / W2 - 1, 1 - 2 * ty / H);
    gl.uniform1f(this.loc.u_px, 1 / k3);
    gl.enable(gl.STENCIL_TEST);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.disable(gl.CULL_FACE);
    for (const it of fills) {
      const off = this.offsets.get(it);
      if (!off || !off.triN) continue;
      const sh = (_a = shift == null ? void 0 : shift(it)) != null ? _a : null;
      const b2 = itemGeomBBox(it);
      const bb = sh ? { x0: b2.x0 + sh[0], y0: b2.y0 + sh[1], x1: b2.x1 + sh[0], y1: b2.y1 + sh[1] } : b2;
      if (!intersects(bb, vb)) continue;
      gl.uniform2f(this.loc.u_shift, sh ? sh[0] : 0, sh ? sh[1] : 0);
      const evenodd = geoCache.get(it).evenodd;
      gl.colorMask(false, false, false, false);
      gl.stencilFunc(gl.ALWAYS, 0, 255);
      if (evenodd) {
        gl.stencilMask(1);
        gl.stencilOp(gl.KEEP, gl.KEEP, gl.INVERT);
      } else {
        gl.stencilMask(255);
        gl.stencilOpSeparate(gl.FRONT, gl.KEEP, gl.KEEP, gl.INCR_WRAP);
        gl.stencilOpSeparate(gl.BACK, gl.KEEP, gl.KEEP, gl.DECR_WRAP);
      }
      gl.drawArrays(gl.TRIANGLES, off.tri, off.triN);
      gl.colorMask(true, true, true, true);
      gl.stencilMask(255);
      gl.stencilFunc(gl.NOTEQUAL, 0, 255);
      gl.stencilOp(gl.ZERO, gl.ZERO, gl.ZERO);
      const [r2, g2, bl, a2] = parseColor(it.fill);
      gl.uniform4f(this.loc.u_color, r2, g2, bl, a2);
      const style = (_b = it.fillStyle) != null ? _b : "solid";
      gl.uniform1i(this.loc.u_style, (_c = STYLE[style]) != null ? _c : 0);
      gl.uniform1f(this.loc.u_tile, patternTile((_d = it.fillDensity) != null ? _d : 50));
      gl.drawArrays(gl.TRIANGLES, off.quad, 6);
    }
    gl.disable(gl.STENCIL_TEST);
  }
  clear() {
    if (this.lost) return;
    const gl = this.gl;
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
  }
  dispose() {
    var _a;
    (_a = this.gl.getExtension("WEBGL_lose_context")) == null ? void 0 : _a.loseContext();
  }
};

// src/livestroke.ts
var FIXED_PI = Math.PI + 1e-4;
var RATE = 0.275;
var START_SEG = 13;
var END_SEG = 29;
var CORNER_SEG = 13;
var END_NOISE = 3;
var MIN_RADIUS = 0.01;
var DEFAULT_FIRST_PRESSURE = 0.25;
var DEFAULT_PRESSURE = 0.5;
var add = (a2, b2) => [a2[0] + b2[0], a2[1] + b2[1]];
var sub = (a2, b2) => [a2[0] - b2[0], a2[1] - b2[1]];
var mul = (a2, n2) => [a2[0] * n2, a2[1] * n2];
var per = (a2) => [a2[1], -a2[0]];
var neg = (a2) => [-a2[0], -a2[1]];
var dpr = (a2, b2) => a2[0] * b2[0] + a2[1] * b2[1];
var uni = (a2) => {
  const l2 = Math.hypot(a2[0], a2[1]);
  return [a2[0] / l2, a2[1] / l2];
};
var dist = (a2, b2) => Math.hypot(a2[1] - b2[1], a2[0] - b2[0]);
var dist2 = (a2, b2) => {
  const dx = a2[0] - b2[0], dy = a2[1] - b2[1];
  return dx * dx + dy * dy;
};
var lrp = (a2, b2, t2) => add(a2, mul(sub(b2, a2), t2));
var prj = (a2, b2, c2) => add(a2, mul(b2, c2));
function rot(a2, c2, r2) {
  const s2 = Math.sin(r2), co2 = Math.cos(r2), px = a2[0] - c2[0], py = a2[1] - c2[1];
  return [px * co2 - py * s2 + c2[0], px * s2 + py * co2 + c2[1]];
}
var validP = (p2) => p2 != null && p2 >= 0;
function simP(prev, distance, size) {
  const sp = Math.min(1, distance / size), rp = Math.min(1, 1 - sp);
  return Math.min(1, prev + (rp - prev) * (sp * RATE));
}
function startCap(first, right0) {
  const cap = [], step = 1 / START_SEG;
  for (let t2 = step; t2 <= 1; t2 += step) cap.push(rot(right0, first, FIXED_PI * t2));
  return cap;
}
var LiveOutline = class {
  constructor(o2) {
    this.o = o2;
    /** Frozen outline points (left and right side), never change once added. */
    this.L = [];
    this.R = [];
    /** Raw input points consumed into the frozen prefix. */
    this.rawFrozen = 0;
    this.sp = [];
    this.a = null;
    this.b = null;
    this.initP = 0;
    this.t = 0.15 + (1 - o2.streamline) * 0.85;
    this.minD = Math.pow(o2.size * o2.smoothing, 2);
  }
  stepA(out, st, p2, isLast) {
    const point = isLast ? [p2[0], p2[1]] : lrp(st.prev.point, p2, this.t);
    if (st.prev.point[0] === point[0] && st.prev.point[1] === point[1]) return;
    const distance = dist(point, st.prev.point);
    st.rl += distance;
    if (!isLast && !st.reached) {
      if (st.rl < this.o.size) return;
      st.reached = true;
    }
    const d2 = sub(st.prev.point, point);
    st.prev = { point, pressure: validP(p2[2]) ? p2[2] : DEFAULT_PRESSURE, vector: uni(d2), distance, runningLength: st.rl };
    out.push(st.prev);
  }
  /** One iteration of getStrokeOutlinePoints' main loop. */
  stepB(get, n2, total, st, L2, R2) {
    const j2 = st.j++;
    const o2 = this.o;
    const { point, vector, distance, runningLength } = get(j2);
    let { pressure } = get(j2);
    const isLast = j2 === n2 - 1;
    if (!isLast && total - runningLength < END_NOISE) return;
    let radius;
    if (o2.thinning) {
      if (o2.sim) pressure = simP(st.prevPressure, distance, o2.size);
      radius = o2.size * (0.5 - o2.thinning * (0.5 - pressure));
    } else radius = o2.size / 2;
    radius = Math.max(MIN_RADIUS, radius * 1);
    st.radius = radius;
    const nextVector = (!isLast ? get(j2 + 1) : get(j2)).vector;
    const nextDpr = !isLast ? dpr(vector, nextVector) : 1;
    const prevDpr = dpr(vector, st.prevVector);
    const isSharp = prevDpr < 0 && !st.sharpPrev;
    const isNextSharp = nextDpr !== null && nextDpr < 0;
    if (isSharp || isNextSharp) {
      const off2 = mul(per(st.prevVector), radius);
      const step = 1 / CORNER_SEG;
      let tl2 = st.prevL, tr3 = st.prevR;
      for (let t2 = 0; t2 <= 1; t2 += step) {
        tl2 = rot(sub(point, off2), point, FIXED_PI * t2);
        L2.push(tl2);
        tr3 = rot(add(point, off2), point, FIXED_PI * -t2);
        R2.push(tr3);
      }
      st.prevL = tl2;
      st.prevR = tr3;
      if (isNextSharp) st.sharpPrev = true;
      return;
    }
    st.sharpPrev = false;
    if (isLast) {
      const off2 = mul(per(vector), radius);
      L2.push(sub(point, off2));
      R2.push(add(point, off2));
      return;
    }
    const off = mul(per(lrp(nextVector, vector, nextDpr)), radius);
    const tl = sub(point, off);
    if (j2 <= 1 || dist2(st.prevL, tl) > this.minD) {
      L2.push(tl);
      st.prevL = tl;
    }
    const tr2 = add(point, off);
    if (j2 <= 1 || dist2(st.prevR, tr2) > this.minD) {
      R2.push(tr2);
      st.prevR = tr2;
    }
    st.prevPressure = pressure;
    st.prevVector = vector;
  }
  initialPressure() {
    const o2 = this.o;
    return this.sp.slice(0, 10).reduce((acc, cur) => {
      const p2 = o2.sim ? simP(acc, cur.distance, o2.size) : cur.pressure;
      return (acc + p2) / 2;
    }, this.sp[0].pressure);
  }
  /**
   * Freeze raw points [rawFrozen, upto). Only call with at least a few dozen raw points left unfrozen
   * after upto. Returns true when new outline points were frozen.
   */
  advance(raw, upto) {
    if (upto <= this.rawFrozen || upto >= raw.length) return false;
    if (!this.a) {
      if (raw.length < 3) return false;
      const p0 = raw[0];
      this.sp.push({ point: [p0[0], p0[1]], pressure: validP(p0[2]) ? p0[2] : DEFAULT_FIRST_PRESSURE, vector: [1, 1], distance: 0, runningLength: 0 });
      this.a = { prev: this.sp[0], rl: 0, reached: false };
      this.rawFrozen = 1;
    }
    for (let i2 = this.rawFrozen; i2 < upto; i2++) this.stepA(this.sp, this.a, raw[i2], false);
    this.rawFrozen = upto;
    const sp = this.sp, n2 = sp.length;
    if (n2 < 12) return false;
    if (!this.b) {
      sp[0].vector = sp[1].vector;
      this.initP = this.initialPressure();
      this.b = { j: 0, prevPressure: this.initP, prevVector: sp[0].vector, prevL: sp[0].point, prevR: sp[0].point, sharpPrev: false, radius: 0 };
    }
    const safe = sp[n2 - 1].runningLength - END_NOISE - 1;
    const before = this.L.length + this.R.length;
    const get = (j2) => sp[j2];
    while (this.b.j < n2 - 2 && sp[this.b.j].runningLength < safe) this.stepB(get, Infinity, Infinity, this.b, this.L, this.R);
    return this.L.length + this.R.length > before;
  }
  get first() {
    return this.sp[0].point;
  }
  /** True once advance() has frozen outline points; tail() is only valid then. */
  get ready() {
    return !!this.b && this.R.length > 0 && this.L.length > 0;
  }
  /** Outline of the not-yet-frozen part: left points, end cap, right points (all in forward order). */
  tail(raw, pred) {
    const a0 = this.a, b0 = this.b;
    const st = { prev: a0.prev, rl: a0.rl, reached: a0.reached };
    const T2 = [];
    const total = raw.length + pred.length;
    for (let i2 = this.rawFrozen; i2 < total; i2++) {
      const p2 = i2 < raw.length ? raw[i2] : pred[i2 - raw.length];
      this.stepA(T2, st, p2, i2 === total - 1);
    }
    const sp = this.sp, n0 = sp.length, n2 = n0 + T2.length;
    const get = (j2) => j2 < n0 ? sp[j2] : T2[j2 - n0];
    const tl = get(n2 - 1).runningLength;
    const bs2 = { ...b0 };
    const L2 = [], R2 = [];
    while (bs2.j < n2) this.stepB(get, n2, tl, bs2, L2, R2);
    const last = get(n2 - 1);
    const lastPoint = [last.point[0], last.point[1]];
    const dir = per(neg(last.vector));
    const cap = [], step = 1 / END_SEG, start = prj(lastPoint, dir, bs2.radius);
    for (let t2 = step; t2 < 1; t2 += step) cap.push(rot(start, lastPoint, FIXED_PI * 3 * t2));
    return { L: L2, R: R2, cap };
  }
  /** Full outline, identical to getStroke(raw ++ pred, { ..., last: true }). For tests. */
  full(raw, pred = []) {
    const t2 = this.tail(raw, pred);
    const L2 = this.L.concat(t2.L), R2 = this.R.concat(t2.R);
    const sc = startCap(this.sp[0].point, R2[0]);
    return L2.concat(t2.cap, R2.reverse(), sc);
  }
};
function smoothPath(pts, fromVertex = true) {
  const p2 = new Path2D();
  const n2 = pts.length;
  if (n2 < 2) return p2;
  if (fromVertex) p2.moveTo(pts[0][0], pts[0][1]);
  else p2.moveTo((pts[n2 - 1][0] + pts[0][0]) / 2, (pts[n2 - 1][1] + pts[0][1]) / 2);
  for (let i2 = 0; i2 < n2; i2++) {
    const a2 = pts[i2], b2 = pts[(i2 + 1) % n2];
    p2.quadraticCurveTo(a2[0], a2[1], (a2[0] + b2[0]) / 2, (a2[1] + b2[1]) / 2);
  }
  p2.closePath();
  return p2;
}

// src/view.ts
var import_obsidian3 = require("obsidian");

// src/picker.ts
var clamp01 = (v2) => Math.max(0, Math.min(1, v2));
function dragArea(area, onMove, onEnd) {
  let id = null;
  const at = (e2) => {
    const b2 = area.getBoundingClientRect();
    onMove(clamp01((e2.clientX - b2.left) / b2.width), clamp01((e2.clientY - b2.top) / b2.height));
  };
  area.addEventListener("pointerdown", (e2) => {
    if (area.hasClass("is-disabled")) return;
    id = e2.pointerId;
    try {
      area.setPointerCapture(id);
    } catch (e3) {
    }
    e2.preventDefault();
    e2.stopPropagation();
    at(e2);
  });
  area.addEventListener("pointermove", (e2) => {
    if (e2.pointerId === id) at(e2);
  });
  const end = (e2) => {
    if (e2.pointerId !== id) return;
    id = null;
    onEnd == null ? void 0 : onEnd();
  };
  area.addEventListener("pointerup", end);
  area.addEventListener("pointercancel", end);
}
function hexToRgb(hex) {
  const m2 = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m2) return null;
  const n2 = parseInt(m2[1], 16);
  return [n2 >> 16 & 255, n2 >> 8 & 255, n2 & 255];
}
function rgbToHex(r2, g2, b2) {
  return "#" + [r2, g2, b2].map((v2) => Math.round(Math.max(0, Math.min(255, v2))).toString(16).padStart(2, "0")).join("");
}
function rgbToHsv(r2, g2, b2) {
  r2 /= 255;
  g2 /= 255;
  b2 /= 255;
  const max = Math.max(r2, g2, b2), d2 = max - Math.min(r2, g2, b2);
  let h2 = 0;
  if (d2) h2 = max === r2 ? (g2 - b2) / d2 % 6 : max === g2 ? (b2 - r2) / d2 + 2 : (r2 - g2) / d2 + 4;
  return [(h2 * 60 + 360) % 360, max ? d2 / max : 0, max];
}
function hsvToRgb(h2, s2, v2) {
  const f2 = (n2) => {
    const k3 = (n2 + h2 / 60) % 6;
    return v2 - v2 * s2 * Math.max(0, Math.min(k3, 4 - k3, 1));
  };
  return [f2(5) * 255, f2(3) * 255, f2(1) * 255];
}
var ColorPicker = class {
  constructor(parent) {
    this.h = 0;
    this.s = 0;
    this.v = 0;
    this.start = "#000000";
    this.opts = null;
    this.rgbIn = [];
    this.hsvIn = [];
    const el = parent.createDiv({ cls: "pc-picker is-hidden" });
    this.el = el;
    this.sv = el.createDiv({ cls: "pc-picker-sv" });
    this.svThumb = this.sv.createDiv({ cls: "pc-picker-thumb" });
    this.hue = el.createDiv({ cls: "pc-picker-hue" });
    this.hueThumb = this.hue.createDiv({ cls: "pc-picker-hue-thumb" });
    dragArea(this.sv, (fx, fy) => {
      this.s = fx;
      this.v = 1 - fy;
      this.update();
    });
    dragArea(this.hue, (fx) => {
      this.h = Math.min(359.9, fx * 360);
      this.update();
    });
    const row = el.createDiv({ cls: "pc-picker-row" });
    const pv = row.createDiv({ cls: "pc-picker-preview" });
    this.oldSw = pv.createDiv({ cls: "pc-picker-old", attr: { "aria-label": tr("\u539F\u6765\u7684\u989C\u8272", "Previous color") } });
    this.newSw = pv.createDiv({ cls: "pc-picker-new" });
    this.oldSw.addEventListener("click", () => this.set(this.start));
    const hexWrap = row.createEl("label", { cls: "pc-picker-field pc-picker-hex" });
    hexWrap.createSpan({ text: "HEX" });
    this.hexIn = hexWrap.createEl("input", { attr: { type: "text", maxlength: "7", spellcheck: "false", autocomplete: "off" } });
    this.hexIn.addEventListener("input", () => {
      const rgb = hexToRgb(this.hexIn.value);
      if (rgb) this.fromRgb(rgb, this.hexIn);
    });
    this.hexIn.addEventListener("change", () => this.update());
    const num = (cls, names, max, inputs, read) => {
      const r2 = el.createDiv({ cls: `pc-picker-row ${cls}` });
      names.forEach((n2, i2) => {
        const f2 = r2.createEl("label", { cls: "pc-picker-field" });
        f2.createSpan({ text: n2 });
        const inp = f2.createEl("input", { attr: { type: "number", min: "0", max: String(max[i2]), step: "1", inputmode: "numeric" } });
        inp.addEventListener("input", () => {
          if (inp.value !== "" && !Number.isNaN(Number(inp.value))) read();
        });
        inp.addEventListener("change", () => this.update());
        inputs.push(inp);
      });
    };
    const val = (inp, max) => Math.max(0, Math.min(max, Number(inp.value) || 0));
    num("pc-picker-rgb", ["R", "G", "B"], [255, 255, 255], this.rgbIn, () => {
      const src = this.rgbIn.find((x2) => x2 === activeDocument.activeElement);
      this.fromRgb([val(this.rgbIn[0], 255), val(this.rgbIn[1], 255), val(this.rgbIn[2], 255)], src);
    });
    num("pc-picker-hsv", ["H", "S", "B"], [360, 100, 100], this.hsvIn, () => {
      this.h = Math.min(359.9, val(this.hsvIn[0], 360));
      this.s = val(this.hsvIn[1], 100) / 100;
      this.v = val(this.hsvIn[2], 100) / 100;
      this.update(this.hsvIn.find((x2) => x2 === activeDocument.activeElement));
    });
    const acts = el.createDiv({ cls: "pc-picker-acts" });
    const cancel = acts.createEl("button", { text: tr("\u53D6\u6D88", "Cancel") });
    const done = acts.createEl("button", { cls: "mod-cta", text: tr("\u5B8C\u6210", "Done") });
    cancel.addEventListener("click", () => {
      var _a;
      (_a = this.opts) == null ? void 0 : _a.onInput(this.start);
      this.close(false);
    });
    done.addEventListener("click", () => this.close(true));
  }
  isOpen() {
    return !this.el.hasClass("is-hidden");
  }
  open(opts) {
    this.opts = opts;
    this.start = hexToRgb(opts.value) ? opts.value.toLowerCase() : "#000000";
    this.oldSw.style.setProperty("--pc-c", this.start);
    this.el.removeClass("is-hidden");
    this.set(this.start, false);
  }
  /** Done (commit) or close without a final callback. */
  close(commit) {
    if (!this.isOpen()) return;
    this.el.addClass("is-hidden");
    const o2 = this.opts;
    this.opts = null;
    if (commit && o2) o2.onDone(this.hex());
  }
  hex() {
    const [r2, g2, b2] = hsvToRgb(this.h, this.s, this.v);
    return rgbToHex(r2, g2, b2);
  }
  set(hex, notify = true) {
    const rgb = hexToRgb(hex);
    if (!rgb) return;
    [this.h, this.s, this.v] = rgbToHsv(...rgb);
    this.update(void 0, notify);
  }
  fromRgb(rgb, src) {
    const [h2, s2, v2] = rgbToHsv(...rgb);
    if (s2 > 0 && v2 > 0) this.h = h2;
    this.s = s2;
    this.v = v2;
    this.update(src);
  }
  /** Redraw and fill every field except the one being typed in. */
  update(src, notify = true) {
    var _a;
    const hex = this.hex(), rgb = hsvToRgb(this.h, this.s, this.v);
    this.sv.style.setProperty("--pc-hue", String(Math.round(this.h)));
    this.svThumb.style.left = `${this.s * 100}%`;
    this.svThumb.style.top = `${(1 - this.v) * 100}%`;
    this.svThumb.style.setProperty("--pc-c", hex);
    this.hueThumb.style.left = `${this.h / 360 * 100}%`;
    this.newSw.style.setProperty("--pc-c", hex);
    if (src !== this.hexIn) this.hexIn.value = hex.toUpperCase();
    this.rgbIn.forEach((inp, i2) => {
      if (inp !== src) inp.value = String(Math.round(rgb[i2]));
    });
    const hsv = [Math.round(this.h), Math.round(this.s * 100), Math.round(this.v * 100)];
    this.hsvIn.forEach((inp, i2) => {
      if (inp !== src) inp.value = String(hsv[i2]);
    });
    if (notify) (_a = this.opts) == null ? void 0 : _a.onInput(hex);
  }
};

// src/formula.ts
var import_obsidian2 = require("obsidian");
var mathJax = null;
var loaded = false;
function mathReady() {
  mathJax != null ? mathJax : mathJax = (0, import_obsidian2.loadMathJax)().then(() => loaded = true, (e2) => {
    console.error("[pen-canvas] MathJax failed to load", e2);
    return false;
  });
  return mathJax;
}
function mathLoaded() {
  return loaded;
}
var flushTimer = 0;
function flushMath() {
  if (flushTimer) return;
  flushTimer = window.setTimeout(() => {
    flushTimer = 0;
    void (0, import_obsidian2.finishRenderMath)();
  }, 0);
}
function renderTex(el, tex) {
  el.empty();
  try {
    el.appendChild((0, import_obsidian2.renderMath)(tex, true));
    flushMath();
    return true;
  } catch (e2) {
    console.error("[pen-canvas] formula render failed", e2);
    el.createSpan({ cls: "pc-math-raw", text: tex });
    return false;
  }
}
var FormulaEditor = class {
  constructor(parent, original, onInput, onDone, onCancel) {
    this.original = original;
    this.timer = 0;
    this.el = parent.createDiv({ cls: "pc-formula-panel" });
    this.input = this.el.createEl("input", { cls: "pc-formula-input", attr: {
      type: "text",
      "aria-label": "LaTeX",
      spellcheck: "false",
      autocapitalize: "off",
      autocomplete: "off",
      placeholder: "LaTeX"
    } });
    this.initialLine = original.replace(/\r\n|[\r\n]/g, " ");
    this.input.value = this.initialLine;
    this.el.addEventListener("pointerdown", (e2) => {
      if (e2.target !== this.input) e2.preventDefault();
    });
    this.input.addEventListener("input", () => {
      window.clearTimeout(this.timer);
      this.timer = window.setTimeout(() => onInput(this.value), 120);
    });
    this.input.addEventListener("keydown", (e2) => {
      e2.stopPropagation();
      if (e2.isComposing || e2.keyCode === 229 || e2.key !== "Enter" && e2.key !== "Escape") return;
      e2.preventDefault();
      if (e2.key === "Enter") onDone();
      else onCancel();
    });
    this.el.createDiv({ cls: "pc-formula-hint", text: tr("Enter \u5B8C\u6210 \xB7 Esc \u53D6\u6D88", "Enter to finish \xB7 Esc to cancel") });
    this.focusTimer = window.setTimeout(() => {
      this.input.focus();
      this.input.setSelectionRange(this.input.value.length, this.input.value.length);
    }, 30);
  }
  get value() {
    return this.input.value === this.initialLine ? this.original : this.input.value.trim();
  }
  destroy() {
    window.clearTimeout(this.focusTimer);
    window.clearTimeout(this.timer);
    this.el.remove();
  }
};

// src/view.ts
var VIEW_TYPE = "pen-canvas-view";
function mixHex(a2, b2, t2) {
  const p2 = (h2, i2) => parseInt(h2.slice(1 + 2 * i2, 3 + 2 * i2), 16);
  return "#" + [0, 1, 2].map((i2) => Math.round(p2(a2, i2) + (p2(b2, i2) - p2(a2, i2)) * t2).toString(16).padStart(2, "0")).join("");
}
function textOn(c2) {
  const p2 = (i2) => parseInt(c2.slice(1 + 2 * i2, 3 + 2 * i2), 16) / 255;
  return 0.2126 * p2(0) + 0.7152 * p2(1) + 0.0722 * p2(2) > 0.55 ? "#1e1e1e" : "#ffffff";
}
var FAN_COLUMNS = [
  ["#1e1e1e", "#5c5c5c", "#8a8a8a", "#ffffff"],
  ...[
    "#e93147",
    "#ec7500",
    "#e0ac00",
    "#08b94e",
    "#00bfbc",
    "#086ddd",
    "#7852ee",
    "#d53984",
    "#8b5a2b",
    "#7cb342",
    "#00897b",
    "#3f51b5",
    "#ad1457",
    "#6d4c41"
  ].map((c2) => [mixHex(c2, "#000000", 0.35), c2, mixHex(c2, "#ffffff", 0.4), mixHex(c2, "#ffffff", 0.7)]),
  ["custom"]
];
function fittedFont(box, per2) {
  const w2 = box.x1 - box.x0, h2 = box.y1 - box.y0;
  return Math.min(h2 / 1.25, w2 / per2.w, h2 / per2.h);
}
function inkBox(strokes) {
  const box = { ...itemGeomBBox(strokes[0]) };
  for (const stroke of strokes) {
    const b2 = itemGeomBBox(stroke);
    box.x0 = Math.min(box.x0, b2.x0);
    box.y0 = Math.min(box.y0, b2.y0);
    box.x1 = Math.max(box.x1, b2.x1);
    box.y1 = Math.max(box.y1, b2.y1);
  }
  return box;
}
function typing() {
  const a2 = activeDocument.activeElement;
  return !!a2 && (a2.tagName === "TEXTAREA" || a2.tagName === "INPUT" || a2.isContentEditable);
}
var SLOW_MS = 10;
var clipboard = [];
var pasteCount = 0;
(0, import_obsidian3.addIcon)("pc-left-hand", '<g transform="translate(100,0) scale(-4.1667,4.1667)" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></g>');
var EXT = "pencanvas";
var DARK_BG = "#1e1e1e";
var DARK_BG_CONST = DARK_BG;
var backgrounds = () => [
  [tr("\u6697\u8272", "Dark"), DARK_BG_CONST],
  [tr("\u767D\u8272", "White"), "#ffffff"],
  [tr("\u7C73\u9EC4", "Cream"), "#fbf6e9"],
  [tr("\u6D45\u7070", "Light grey"), "#f1f3f5"],
  [tr("\u6D45\u7EFF", "Light green"), "#eef6ee"],
  [tr("\u6DF1\u7070", "Dark grey"), "#2b2b2b"]
];
var patterns2 = () => [
  [null, tr("\u65E0\u56FE\u6848", "Plain")],
  ["grid", tr("\u65B9\u683C", "Grid")],
  ["dots", tr("\u70B9\u9635", "Dots")],
  ["lines", tr("\u6A2A\u7EBF", "Lines")]
];
var PATTERN_STEP = 32;
var _PenCanvasView = class _PenCanvasView extends import_obsidian3.TextFileView {
  constructor(leaf, plugin) {
    super(leaf);
    this.doc = emptyDoc("#ffffff");
    this.broken = null;
    this.fLayer = null;
    this.fRO = null;
    /** Rendered formulas by item id: el, and what it was rendered / measured for. */
    this.fEls = /* @__PURE__ */ new Map();
    this.lastTap = null;
    this.toolBtns = /* @__PURE__ */ new Map();
    this.colorBtns = [];
    // icon slot of the colour key (empty: the key itself shows the colour)
    this.brushSwatch = null;
    // the colour key itself (popover anchor)
    this.popovers = /* @__PURE__ */ new Map();
    this.vx = 0;
    this.vy = 0;
    this.scale = 1;
    this.dpr = 1;
    this.w = 0;
    this.h = 0;
    this.rect = null;
    this.needFit = true;
    this.raf = 0;
    this.tool = "pen";
    this.color = "#1e1e1e";
    // base #rrggbb
    this.opacity = 1;
    this.fillStyle = "solid";
    this.fillDensity = 50;
    // percent
    this.fillPanel = null;
    this.picker = null;
    this.fillSwatches = [];
    this.size = 3;
    this.undoStack = [];
    this.redoStack = [];
    this.selected = /* @__PURE__ */ new Set();
    this.moveDx = 0;
    this.moveDy = 0;
    this.g = null;
    this.touches = /* @__PURE__ */ new Map();
    this.gl = null;
    this.glCanvas = null;
    this.lastRenderMs = 0;
    this.viewTimer = 0;
    this.snap = null;
    this.moveLayers = null;
    this.pinch = null;
    /** "Recognize formula" button shown next to selected handwriting. */
    this.hmerBtn = null;
    this.writingLine = null;
    this.lineTimer = 0;
    this.lineGuide = null;
    this.disabledHintShown = false;
    this.lines = /* @__PURE__ */ new Set();
    this.lineBusy = null;
    this.recognitionQueue = Promise.resolve();
    this.pendingRecognitions = 0;
    this.interaction = 0;
    this.diag = { desyncRequested: false, desyncGranted: false, types: /* @__PURE__ */ new Set(), last: "", glFill: false, math: false };
    this.swallowClickUntil = 0;
    /** Last pointer events on the disc, shown in the diagnostics (to debug pens that behave differently). */
    this.hubEvents = [];
    // Keys: path, icon, centre angle (deg, screen coords: 0 = right, 90 = down; mirrored in left-hand mode), radii.
    this.hubKeys = [];
    this.hubSeps = [];
    // group separator lines and their angle (right-hand frame)
    this.quickBtns = /* @__PURE__ */ new Map();
    this.keyIcon = /* @__PURE__ */ new WeakMap();
    this.drawerBtns = /* @__PURE__ */ new Map();
    this.drawerOpen = false;
    this.backTool = "pen";
    this.shapeKey = null;
    this.hubSvg = null;
    this.hubLeft = null;
    this.fanDir = 45;
    this.fanOff = 0;
    this.patternKey = "";
    this.slidersDrawnOff = false;
    this.sizeFixTimer = 0;
    /**
     * Formula being edited in place: the panel with the source, the live result on the canvas (preview) and, for a
     * formula drawn as a box, the box (the formula is fitted into it while typing).
     */
    this.fEdit = null;
    this.onDown = (e2) => {
      if (this.broken !== null) return;
      this.diag.types.add(e2.pointerType);
      this.rect = this.stage.getBoundingClientRect();
      if (this.drawerOpen) this.setDrawer(false);
      if (this.fEdit) {
        this.finishEdit(true);
        return;
      }
      if (e2.pointerType === "touch") {
        if (this.g && this.g.pointerType !== "touch") return;
        this.touches.set(e2.pointerId, { x: e2.clientX, y: e2.clientY });
        this.capture(e2.pointerId);
        if (this.touches.size >= 2) {
          if (this.g) this.cancelGesture();
          this.startPinch();
          return;
        }
        if (this.plugin.settings.penOnly || this.tool === "hand") {
          this.g = this.newGesture(e2, "pan");
          return;
        }
        this.startTool(e2, this.tool);
        return;
      }
      if (this.g && this.g.pointerType === "touch") this.cancelGesture();
      this.pinch = null;
      if (this.g) return;
      this.capture(e2.pointerId);
      if (e2.pointerType === "mouse" && (e2.button === 1 || this.tool === "hand")) {
        this.g = this.newGesture(e2, "pan");
        return;
      }
      if (e2.pointerType === "mouse" && e2.button !== 0) return;
      let tool = this.tool;
      if (e2.pointerType === "pen" && (e2.button === 5 || (e2.buttons & 32) !== 0 || (e2.buttons & 2) !== 0)) tool = "eraser";
      if (tool === "hand") {
        this.g = this.newGesture(e2, "pan");
        return;
      }
      this.startTool(e2, tool);
    };
    this.onMove = (e2) => {
      var _a, _b;
      const pe2 = e2;
      if (e2.pointerType === "touch" && this.touches.has(e2.pointerId)) {
        this.touches.set(e2.pointerId, { x: e2.clientX, y: e2.clientY });
        if (this.pinch) {
          this.updatePinch();
          return;
        }
      }
      const g2 = this.g;
      if (!g2 || g2.pid !== e2.pointerId) return;
      g2.events++;
      const evs = (_b = (_a = pe2.getCoalescedEvents) == null ? void 0 : _a.call(pe2)) != null ? _b : [];
      const list = evs.length ? evs : [e2];
      g2.coalesced += list.length;
      const [x2, y2] = this.toWorld(e2);
      g2.cx = x2;
      g2.cy = y2;
      switch (g2.kind) {
        case "pan":
          this.vx += e2.clientX - g2.lx;
          this.vy += e2.clientY - g2.ly;
          g2.lx = e2.clientX;
          g2.ly = e2.clientY;
          this.scheduleViewRender();
          break;
        case "stroke": {
          const s2 = g2.stroke;
          for (const ev of list) {
            const [wx, wy] = this.toWorld(ev);
            const p2 = this.pressure(ev);
            if (p2 < g2.pmin) g2.pmin = p2;
            if (p2 > g2.pmax) g2.pmax = p2;
            s2.points.push([wx, wy, p2]);
            const b2 = g2.lineInkBox;
            if (b2) {
              b2.x0 = Math.min(b2.x0, wx);
              b2.y0 = Math.min(b2.y0, wy);
              b2.x1 = Math.max(b2.x1, wx);
              b2.y1 = Math.max(b2.y1, wy);
            }
          }
          let pred = [];
          if (this.plugin.settings.prediction && pe2.getPredictedEvents) {
            pred = pe2.getPredictedEvents().slice(0, 1).map((ev) => {
              const [wx, wy] = this.toWorld(ev);
              return [wx, wy, this.pressure(ev)];
            });
          }
          if (g2.line) this.layoutLineGuide();
          this.drawLiveStroke(pred);
          break;
        }
        case "erase":
          for (const ev of list) {
            const [wx, wy] = this.toWorld(ev);
            this.eraseAt(wx, wy);
          }
          break;
        case "shape": {
          const sh = g2.shape;
          const rx = this.snap1([x2], g2.snapX), ry = this.snap1([y2], g2.snapY);
          sh.x2 = x2 + rx.d;
          sh.y2 = y2 + ry.d;
          const label = this.stickyShape(sh);
          g2.cx = sh.x2;
          g2.cy = sh.y2;
          this.clearCtx(this.lctx);
          this.applyT(this.lctx);
          drawShape(this.lctx, sh);
          if (label) this.drawLabel(label, sh.x2, sh.y2);
          else this.drawGuides(rx.at, ry.at);
          break;
        }
        case "scale": {
          const [ax, ay, bx, by] = g2.anchor;
          const ux = bx - ax, uy = by - ay, l2 = ux * ux + uy * uy;
          if (!l2) break;
          let f2 = ((x2 - ax) * ux + (y2 - ay) * uy) / l2;
          let minFs = Infinity;
          for (const it of g2.orig) if (it.type === "formula" && this.selected.has(it.id)) minFs = Math.min(minFs, it.fontSize);
          f2 = Math.max(f2, 4 / this.scale / minFs);
          this.doc.items = g2.orig.map((it) => it.type === "formula" && this.selected.has(it.id) ? scaleFormula(it, ax, ay, f2) : it);
          this.scheduleRender();
          break;
        }
        case "formula":
        case "box": {
          const c2 = this.lctx;
          this.clearCtx(c2);
          this.applyT(c2);
          c2.setLineDash([6 / this.scale, 4 / this.scale]);
          c2.lineWidth = 1 / this.scale;
          c2.strokeStyle = "#4c8bf5";
          c2.strokeRect(g2.sx, g2.sy, x2 - g2.sx, y2 - g2.sy);
          c2.setLineDash([]);
          break;
        }
        case "move": {
          let dx = x2 - g2.sx, dy = y2 - g2.sy;
          let gx = null, gy = null;
          const b2 = g2.sel0;
          if (b2) {
            const rx = this.snap1([b2.x0 + dx, (b2.x0 + b2.x1) / 2 + dx, b2.x1 + dx], g2.snapX);
            const ry = this.snap1([b2.y0 + dy, (b2.y0 + b2.y1) / 2 + dy, b2.y1 + dy], g2.snapY);
            dx += rx.d;
            dy += ry.d;
            gx = rx.at;
            gy = ry.at;
          }
          this.moveDx = dx;
          this.moveDy = dy;
          this.scheduleRender();
          this.clearCtx(this.lctx);
          this.applyT(this.lctx);
          this.drawGuides(gx, gy);
          break;
        }
      }
    };
    this.onUp = (e2) => {
      if (e2.pointerType === "touch") {
        this.touches.delete(e2.pointerId);
        if (this.pinch) {
          if (this.touches.size < 2) this.pinch = null;
          return;
        }
      }
      const g2 = this.g;
      if (!g2 || g2.pid !== e2.pointerId) return;
      this.g = null;
      switch (g2.kind) {
        case "stroke": {
          const s2 = g2.stroke;
          if (g2.hitId && e2.type !== "pointercancel" && s2.points.every(([x2, y2]) => Math.hypot(x2 - g2.sx, y2 - g2.sy) * this.scale < 8)) {
            const target = this.doc.items.find((it) => it.id === g2.hitId);
            if ((target == null ? void 0 : target.type) === "formula") {
              this.clearCtx(this.lctx);
              this.endLine();
              this.editFormula(target);
              break;
            }
          }
          s2.points = s2.points.map((p2) => [round(p2[0], 2), round(p2[1], 2), round(p2[2], 3)]);
          this.commit(s2);
          if (g2.line && g2.line === this.writingLine) {
            g2.line.strokes.push(s2);
            this.layoutLineGuide();
            this.armLineTimer(g2.line);
          }
          const dur = e2.timeStamp - g2.t0;
          const pps = (g2.coalesced / (dur / 1e3)).toFixed(0), eps = (g2.events / (dur / 1e3)).toFixed(0);
          this.diag.last = tr(`${g2.pointerType}\uFF1A${g2.events} \u6B21 move \u4E8B\u4EF6\uFF0C${s2.points.length} \u4E2A\u91C7\u6837\u70B9\uFF0C${dur.toFixed(0)} ms`, `${g2.pointerType}: ${g2.events} move events, ${s2.points.length} samples, ${dur.toFixed(0)} ms`) + (dur > 0 ? tr(`\uFF08\u7EA6 ${pps} \u70B9/\u79D2\uFF0C\u4E8B\u4EF6 ${eps} \u6B21/\u79D2\uFF09`, ` (about ${pps} samples/s, ${eps} events/s)`) : "") + tr(`\uFF0C\u538B\u611F ${g2.pmin.toFixed(2)}\u2013${g2.pmax.toFixed(2)}`, `, pressure ${g2.pmin.toFixed(2)}\u2013${g2.pmax.toFixed(2)}`);
          break;
        }
        case "shape": {
          const sh = g2.shape;
          sh.x2 = g2.cx;
          sh.y2 = g2.cy;
          this.clearCtx(this.lctx);
          if (Math.hypot(sh.x2 - sh.x1, sh.y2 - sh.y1) * this.scale < 4) break;
          sh.x1 = round(sh.x1, 2);
          sh.y1 = round(sh.y1, 2);
          sh.x2 = round(sh.x2, 2);
          sh.y2 = round(sh.y2, 2);
          this.commit(sh);
          break;
        }
        case "erase":
          this.clearCtx(this.lctx);
          if (g2.snapped) this.requestSave();
          break;
        case "box": {
          this.clearCtx(this.lctx);
          const b2 = { x0: Math.min(g2.sx, g2.cx), y0: Math.min(g2.sy, g2.cy), x1: Math.max(g2.sx, g2.cx), y1: Math.max(g2.sy, g2.cy) };
          for (const it of this.doc.items) if (itemTouchesBox(it, b2)) this.selected.add(it.id);
          this.scheduleRender();
          break;
        }
        case "move": {
          const dx = this.moveDx, dy = this.moveDy;
          this.moveDx = this.moveDy = 0;
          this.clearCtx(this.lctx);
          if (dx || dy) {
            this.snapshot();
            this.doc.items = this.doc.items.map((it) => this.selected.has(it.id) ? translateItem(it, dx, dy) : it);
            this.requestSave();
            this.lastTap = null;
          } else if (g2.hitId && Math.hypot(e2.clientX - g2.lx, e2.clientY - g2.ly) < 10) {
            const now = performance.now(), lt = this.lastTap;
            const hit = this.doc.items.find((it) => it.id === g2.hitId);
            if (lt && lt.id === g2.hitId && now - lt.t < 450 && Math.hypot(e2.clientX - lt.x, e2.clientY - lt.y) < 24 && (hit == null ? void 0 : hit.type) === "formula") {
              this.lastTap = null;
              this.editFormula(hit);
            } else this.lastTap = { id: g2.hitId, t: now, x: e2.clientX, y: e2.clientY };
          }
          this.scheduleRender();
          break;
        }
        case "scale": {
          if (this.doc.items === g2.orig) this.undoStack.pop();
          else this.requestSave();
          this.scheduleRender();
          break;
        }
        case "formula": {
          this.clearCtx(this.lctx);
          if (e2.type === "pointercancel") break;
          if (Math.hypot(e2.clientX - g2.lx, e2.clientY - g2.ly) >= 10) {
            const x0 = Math.min(g2.sx, g2.cx), y0 = Math.min(g2.sy, g2.cy);
            let x1 = Math.max(g2.sx, g2.cx), y1 = Math.max(g2.sy, g2.cy);
            if ((x1 - x0) * this.scale < 24) x1 = x0 + 24 / this.scale;
            if ((y1 - y0) * this.scale < 20) y1 = y0 + 30 / this.scale;
            const box = { x0, y0, x1, y1 };
            this.editFormula(null, x0, y0, box);
            break;
          }
          const hit = g2.hitId ? this.doc.items.find((it) => it.id === g2.hitId) : void 0;
          if ((hit == null ? void 0 : hit.type) === "formula") this.editFormula(hit);
          else this.editFormula(null, g2.sx, g2.sy);
          break;
        }
        case "pan":
          break;
      }
    };
    this.bakeCv = null;
    this.onWheel = (e2) => {
      e2.preventDefault();
      const r2 = this.stage.getBoundingClientRect();
      if (e2.ctrlKey || e2.metaKey) {
        const mx = e2.clientX - r2.left, my = e2.clientY - r2.top;
        const s2 = Math.min(8, Math.max(0.05, this.scale * Math.exp(-e2.deltaY * 0.01)));
        this.vx = mx - (mx - this.vx) / this.scale * s2;
        this.vy = my - (my - this.vy) / this.scale * s2;
        this.scale = s2;
      } else {
        this.vx -= e2.shiftKey ? e2.deltaY : e2.deltaX;
        this.vy -= e2.shiftKey ? 0 : e2.deltaY;
      }
      this.scheduleViewRender();
    };
    this.plugin = plugin;
    this.color = activeDocument.body.classList.contains("theme-dark") ? "#ffffff" : "#1e1e1e";
    this.scope = new import_obsidian3.Scope(this.app.scope);
    this.scope.register(["Mod"], "z", () => {
      if (typing()) return true;
      this.undo();
      return false;
    });
    this.scope.register(["Mod", "Shift"], "z", () => {
      if (typing()) return true;
      this.redo();
      return false;
    });
    this.scope.register(["Mod"], "y", () => {
      if (typing()) return true;
      this.redo();
      return false;
    });
    this.scope.register(["Mod"], "c", () => {
      if (typing()) return true;
      if (!this.selected.size) return true;
      this.copySelected();
      return false;
    });
    this.scope.register(["Mod"], "x", () => {
      if (typing()) return true;
      if (!this.selected.size) return true;
      this.copySelected();
      this.deleteSelected();
      return false;
    });
    this.scope.register(["Mod"], "v", () => {
      if (typing()) return true;
      if (!clipboard.length) return true;
      this.paste();
      return false;
    });
    this.scope.register(["Mod"], "d", () => {
      if (typing()) return true;
      if (!this.selected.size) return true;
      this.copySelected();
      this.paste();
      return false;
    });
    this.scope.register([], "Escape", (e2) => {
      if (e2.isComposing || e2.keyCode === 229) return true;
      if (this.fEdit) {
        this.finishEdit(false);
        return false;
      }
      if (typing() || !this.writingLine) return true;
      this.endLine();
      return false;
    });
    this.scope.register([], "Delete", () => {
      if (typing()) return true;
      this.deleteSelected();
      return false;
    });
    this.scope.register([], "Backspace", () => {
      if (typing()) return true;
      this.deleteSelected();
      return false;
    });
  }
  getViewType() {
    return VIEW_TYPE;
  }
  getDisplayText() {
    var _a, _b;
    return (_b = (_a = this.file) == null ? void 0 : _a.basename) != null ? _b : tr("\u624B\u5199\u753B\u5E03", "Pen canvas");
  }
  getIcon() {
    return "pen-tool";
  }
  canAcceptExtension(ext) {
    return ext === EXT;
  }
  getViewData() {
    return this.broken !== null ? this.broken : serialize({ ...this.doc, items: this.visibleItems() });
  }
  setViewData(data, clear) {
    var _a;
    this.resetWritingLines();
    try {
      this.doc = (_a = parseDoc(data)) != null ? _a : emptyDoc(this.plugin.newBackground());
      this.broken = null;
    } catch (e2) {
      this.broken = data;
      this.doc = emptyDoc(this.plugin.newBackground());
      new import_obsidian3.Notice(tr("\u624B\u5199\u753B\u5E03\uFF1A\u6587\u4EF6\u65E0\u6CD5\u89E3\u6790\uFF0C\u5DF2\u8FDB\u5165\u53EA\u8BFB\u4FDD\u62A4\uFF0C\u4E0D\u4F1A\u5199\u56DE\u3002", "Pen canvas: this file could not be read. It is open read-only and will not be saved. ") + String(e2));
    }
    if (this.fEdit) {
      const original = this.fEdit.target;
      const incoming = original && this.doc.items.find((it) => it.id === original.id);
      const compatible = !original || (incoming == null ? void 0 : incoming.type) === "formula" && incoming.tex === original.tex;
      this.finishEdit(!clear && this.broken === null && compatible);
    }
    if (clear) {
      this.undoStack = [];
      this.redoStack = [];
      this.selected.clear();
      this.needFit = true;
    }
    if (this.stage) {
      this.applyBackground();
      this.msgEl.toggleClass("is-hidden", this.broken === null);
      if (this.needFit && this.w) this.fit();
      this.scheduleRender();
    }
  }
  clear() {
    this.finishEdit(false);
    this.resetWritingLines();
    this.doc = emptyDoc(this.plugin.newBackground());
    this.broken = null;
    this.undoStack = [];
    this.redoStack = [];
    this.selected.clear();
    this.needFit = true;
  }
  async onOpen() {
    var _a, _b;
    const root = this.contentEl;
    root.empty();
    root.addClass("pc-root");
    this.stage = root.createDiv({ cls: "pc-stage" });
    if (this.plugin.settings.glFill) {
      const gcv = this.stage.createEl("canvas", { cls: "pc-gl" });
      this.gl = GLFillLayer.create(gcv);
      if (!this.gl) gcv.remove();
      else this.glCanvas = gcv;
    }
    this.diag.glFill = !!this.gl;
    this.base = this.stage.createEl("canvas", { cls: "pc-base" });
    this.fLayer = this.stage.createDiv({ cls: "pc-formulas" });
    this.fRO = new ResizeObserver((es) => this.measureFormulas(es));
    this.live = this.stage.createEl("canvas", { cls: "pc-live" });
    void mathReady().then((ok) => {
      this.diag.math = ok;
      if (ok) this.scheduleRender();
    });
    this.buildToolbar(root);
    this.buildHmerButton(root);
    this.lineBusy = root.createDiv({ cls: "pc-line-busy is-hidden", text: tr("\u6B63\u5728\u8BC6\u522B\u2026", "Recognizing\u2026"), attr: { role: "status" } });
    this.msgEl = this.stage.createDiv({ cls: "pc-msg is-hidden", text: tr("\u6587\u4EF6\u5185\u5BB9\u65E0\u6CD5\u89E3\u6790\u4E3A\u624B\u5199\u753B\u5E03\uFF0C\u5DF2\u6682\u505C\u7F16\u8F91\u4EE5\u4FDD\u62A4\u539F\u6587\u4EF6\u3002", "This file could not be read as a pen canvas. Editing is paused to protect it.") });
    this.bctx = this.base.getContext("2d");
    const want = this.plugin.settings.desynchronized;
    this.diag.desyncRequested = want;
    this.lctx = this.live.getContext("2d", { desynchronized: want });
    const attrs = (_b = (_a = this.lctx).getContextAttributes) == null ? void 0 : _b.call(_a);
    this.diag.desyncGranted = attrs == null ? void 0 : attrs.desynchronized;
    const s2 = this.stage;
    s2.addEventListener("pointerdown", this.onDown);
    s2.addEventListener("pointermove", this.onMove);
    s2.addEventListener("pointerup", this.onUp);
    s2.addEventListener("pointercancel", this.onUp);
    s2.addEventListener("wheel", this.onWheel, { passive: false });
    s2.addEventListener("contextmenu", (e2) => e2.preventDefault());
    const stopTouch = (e2) => {
      e2.stopPropagation();
      if (e2.cancelable) e2.preventDefault();
    };
    s2.addEventListener("touchstart", stopTouch, { passive: false });
    s2.addEventListener("touchmove", stopTouch, { passive: false });
    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(s2);
    this.applyBackground();
    this.setTool("pen");
    this.refreshToolbar();
  }
  async onUnloadFile(file) {
    await this.flushLines();
    await super.onUnloadFile(file);
  }
  async flushLines() {
    if (this.fEdit) this.finishEdit(true);
    this.endLine();
    if (this.g) this.cancelGesture();
    await this.recognitionQueue;
  }
  async onClose() {
    var _a, _b, _c;
    await this.flushLines();
    (_a = this.ro) == null ? void 0 : _a.disconnect();
    this.resetWritingLines();
    this.fLayer = null;
    (_b = this.fRO) == null ? void 0 : _b.disconnect();
    if (this.raf) window.cancelAnimationFrame(this.raf);
    (_c = this.gl) == null ? void 0 : _c.dispose();
    this.gl = null;
  }
  // ---------- toolbar ----------
  /**
   * Keep touches on the menu disc and its panels away from Obsidian, whose mobile swipe gestures would
   * otherwise open the side panes while the colour fan is turned. No preventDefault on touchstart, so taps
   * still produce clicks.
   */
  shield(el) {
    el.addEventListener("touchstart", (e2) => e2.stopPropagation(), { passive: true });
    el.addEventListener("touchmove", (e2) => {
      e2.stopPropagation();
      if (e2.cancelable) e2.preventDefault();
    }, { passive: false });
    el.addEventListener("touchend", (e2) => e2.stopPropagation(), { passive: true });
  }
  /**
   * Tap = pointerdown and pointerup on the element without moving away. Does not wait for the browser's click,
   * which some pen/WebView combinations never send (or send late) for a stylus tap. Clicks right after a handled
   * tap are ignored; a click without one (keyboard, synthetic) still works.
   */
  onTap(el, fn) {
    let down = null;
    const on = (type, f2) => el.addEventListener(type, (ev) => {
      const e2 = ev;
      this.hubLog(e2);
      f2(e2);
    });
    on("pointerdown", (e2) => {
      if (e2.pointerType === "mouse" && e2.button !== 0) return;
      down = { id: e2.pointerId, x: e2.clientX, y: e2.clientY };
    });
    on("pointerup", (e2) => {
      const d2 = down;
      down = null;
      if (!d2 || d2.id !== e2.pointerId || Math.hypot(e2.clientX - d2.x, e2.clientY - d2.y) > 16) return;
      this.swallowClickUntil = performance.now() + 800;
      this.runTap(fn);
    });
    on("pointercancel", () => {
      down = null;
    });
    on("click", () => {
      if (performance.now() >= this.swallowClickUntil) this.runTap(fn);
      else this.hubNote("click ignored");
    });
  }
  runTap(fn) {
    try {
      fn();
    } catch (err) {
      this.hubNote(`error: ${err instanceof Error ? err.message : String(err)}`);
      throw err;
    }
  }
  hubLog(e2) {
    var _a, _b, _c, _d;
    const pe2 = e2;
    const t2 = e2.target;
    const cls = ((_c = (_b = (_a = t2 == null ? void 0 : t2.getAttribute) == null ? void 0 : _a.call(t2, "class")) != null ? _b : t2 == null ? void 0 : t2.nodeName) != null ? _c : "").split(" ")[0];
    this.hubNote(`${e2.type}:${(_d = pe2.pointerType) != null ? _d : "-"} b${e2.button}/${e2.buttons} ${cls}`);
  }
  hubNote(text) {
    this.hubEvents.push(`${(performance.now() / 1e3).toFixed(2)} ${text}`);
    if (this.hubEvents.length > 20) this.hubEvents.shift();
  }
  btn(parent, icon, label, onClick) {
    const b2 = parent.createEl("button", { cls: "pc-btn", attr: { "aria-label": label } });
    (0, import_obsidian3.setIcon)(b2, icon);
    b2.addEventListener("click", onClick);
    return b2;
  }
  setDrawer(open) {
    var _a;
    if (open) {
      for (const q of this.popovers.values()) q.el.addClass("is-hidden");
      this.closeFillPanel();
    }
    this.drawerOpen = open;
    (_a = this.toolbarEl) == null ? void 0 : _a.toggleClass("is-drawer", open);
  }
  static get TOOLS() {
    return [
      ["pen", "pencil", tr("\u7B14", "Pen")],
      ["eraser", "eraser", tr("\u6A61\u76AE\uFF08\u6574\u7B14\u64E6\u9664\uFF1B\u6709\u9009\u4E2D\u5185\u5BB9\u65F6\u70B9\u5B83\u76F4\u63A5\u5220\u9664\u9009\u4E2D\uFF09", "Eraser (removes whole strokes; with a selection, tap to delete it)")],
      ["select", "mouse-pointer-2", tr("\u6846\u9009 / \u79FB\u52A8", "Select / move")],
      ["fill", "paint-bucket", tr("\u586B\u5145\uFF08\u70B9\u5C01\u95ED\u533A\u57DF\uFF09", "Fill (tap a closed area)")],
      ["hand", "move", tr("\u5E73\u79FB", "Pan")],
      ["rect", "square", tr("\u77E9\u5F62", "Rectangle")],
      ["ellipse", "circle", tr("\u692D\u5706", "Ellipse")],
      ["line", "minus", tr("\u76F4\u7EBF", "Line")],
      ["arrow", "move-up-right", tr("\u7BAD\u5934", "Arrow")],
      ["formula", "sigma", tr("\u516C\u5F0F (LaTeX)\uFF1A\u7528\u7B14\u624B\u5199\uFF0C\u7528\u9F20\u6807\u8F93\u5165\uFF0C\u70B9\u5DF2\u6709\u516C\u5F0F\u7F16\u8F91", "Formula (LaTeX): write with a pen, type with a mouse, tap a formula to edit")]
    ];
  }
  buildToolbar(root) {
    const H = _PenCanvasView.HUB;
    const hub = root.createDiv({ cls: "pc-hub" });
    this.shield(hub);
    this.toolbarEl = hub;
    hub.style.width = hub.style.height = `${2 * H.R}px`;
    this.hubSvg = createSvg("svg");
    this.hubSvg.classList.add("pc-hub-disk");
    hub.appendChild(this.hubSvg);
    const core = hub.createEl("button", { cls: "pc-btn pc-hub-core", attr: { "aria-label": tr("\u5E73\u79FB\uFF08\u518D\u70B9\u4E00\u6B21\u56DE\u5230\u4E0A\u4E00\u4E2A\u5DE5\u5177\uFF09", "Pan (tap again for the previous tool)") } });
    this.coreIcon = core.createSpan({ cls: "pc-core-icon" });
    this.coreText = core.createSpan({ cls: "pc-core-text" });
    this.onTap(core, () => {
      if (this.drawerOpen) {
        this.setDrawer(false);
        return;
      }
      this.setTool(this.tool === "hand" ? this.backTool : "hand");
    });
    const keys = createSvg("svg");
    keys.classList.add("pc-hub-keys");
    keys.setAttribute("viewBox", `0 0 ${2 * H.R} ${2 * H.R}`);
    hub.appendChild(keys);
    for (const [cls, mid, span] of [["pc-key-work", 18, 180], ["pc-key-aux", 216, 72], ["pc-key-aux", 144, 72]]) {
      const bgp = createSvg("path");
      bgp.setAttribute("class", `pc-key-bg ${cls}`);
      keys.appendChild(bgp);
      this.hubKeys.push({ path: bgp, ic: null, mid, span });
    }
    const key = (zone, label, mid, span, fn, icon) => {
      const path = createSvg("path");
      path.setAttribute("class", `pc-key ${zone}`);
      path.setAttribute("aria-label", label);
      path.setAttribute("role", "button");
      const title = createSvg("title");
      title.textContent = label;
      path.appendChild(title);
      this.onTap(path, fn);
      keys.appendChild(path);
      const ic = hub.createSpan({ cls: "pc-key-icon" });
      if (icon) (0, import_obsidian3.setIcon)(ic, icon);
      this.hubKeys.push({ path, ic, mid, span });
      this.keyIcon.set(path, ic);
      return { path, ic };
    };
    const main = [];
    this.brushSwatch = createSvg("path");
    this.brushSwatch.classList.add("pc-key-swatch");
    keys.appendChild(this.brushSwatch);
    const brush = key("pc-key-work", tr("\u989C\u8272 / \u900F\u660E\u5EA6", "Color / opacity"), -90, 36, () => this.togglePopover("colors"));
    this.brushKey = brush.path;
    this.brushBtn = brush.ic;
    this.brushBtn.addClass("pc-brush");
    for (const [t2, mid] of [["pen", -54], ["select", -18], ["eraser", 18], ["fill", 54]]) {
      const ti = _PenCanvasView.TOOLS.find(([x2]) => x2 === t2);
      const back = _PenCanvasView.TOGGLE_TOOLS.includes(t2);
      const toggle = () => this.setTool(this.tool === t2 ? this.backTool : t2);
      const fn = t2 === "fill" ? () => this.fillStyleMenu() : t2 === "eraser" ? () => {
        if (this.selected.size) this.deleteSelected();
        else toggle();
      } : back ? toggle : () => this.setTool(t2);
      const k3 = key("pc-key-work", back ? ti[2] + tr("\uFF08\u518D\u70B9\u4E00\u6B21\u56DE\u5230\u4E0A\u4E00\u4E2A\u5DE5\u5177\uFF09", " (tap again for the previous tool)") : ti[2], mid, 36, fn, ti[1]);
      main.push(k3);
      this.quickBtns.set(t2, k3.path);
    }
    const shape = key("pc-key-work", tr("\u5F62\u72B6 / \u516C\u5F0F\uFF08\u9009\u4E2D\u65F6\u518D\u70B9\u4E00\u6B21\u6362\u522B\u7684\uFF09", "Shapes / formula (tap again while active to pick another)"), 90, 36, () => {
      if (_PenCanvasView.DRAWER.includes(this.tool)) this.setDrawer(true);
      else this.setTool(this.plugin.settings.lastShape);
    });
    main.push(shape);
    shape.ic.addClass("pc-shape-ic");
    this.shapeKey = shape.path;
    for (const k3 of main) {
      k3.path.classList.add("pc-key-main");
      k3.ic.addClass("pc-key-main-ic");
    }
    const rest = _PenCanvasView.DRAWER.map((x2) => _PenCanvasView.TOOLS.find(([t2]) => t2 === x2));
    const step = 180 / rest.length;
    rest.forEach(([t2, icon, label], i2) => {
      const k3 = key("pc-key-work", label, -72 + step * (i2 + 0.5), step, () => {
        this.setTool(t2);
        this.setDrawer(false);
      }, icon);
      k3.path.classList.add("pc-key-drawer");
      k3.ic.addClass("pc-key-drawer-ic");
      this.drawerBtns.set(t2, k3.path);
    });
    key("pc-key-aux", tr("\u64A4\u9500", "Undo"), 234, 36, () => this.undo(), "undo-2");
    key("pc-key-aux", tr("\u91CD\u505A", "Redo"), 198, 36, () => this.redo(), "redo-2");
    key("pc-key-aux", tr("\u590D\u5236\u6240\u9009 (Ctrl+C)", "Copy selection (Ctrl+C)"), 162, 36, () => this.copySelected(), "copy");
    key("pc-key-aux", tr("\u7C98\u8D34 (Ctrl+V)", "Paste (Ctrl+V)"), 126, 36, () => this.paste(), "clipboard-paste");
    for (const a2 of [-72, 108, 180, 252]) {
      const line = createSvg("path");
      line.setAttribute("class", "pc-key-sep");
      keys.appendChild(line);
      this.hubSeps.push([line, a2]);
    }
    let mode = null;
    let grab = [0, 0], down = [0, 0], grip = false, moved = false;
    const polar = (e2) => {
      const b2 = hub.getBoundingClientRect();
      const dx = e2.clientX - (b2.left + b2.width / 2), dy = e2.clientY - (b2.top + b2.height / 2);
      return { r: Math.hypot(dx, dy) * (2 * H.R / b2.width), deg: Math.atan2(dy, dx) * 180 / Math.PI };
    };
    const slide = (e2) => {
      const d2 = this.sliderFrame(polar(e2).deg);
      const [a0, a1] = _PenCanvasView.SLIDERS[mode === "size" ? "size" : "op"];
      const t2 = Math.max(0, Math.min(1, (d2 - a0) / (a1 - a0)));
      if (mode === "size") this.setSizeT(t2, false);
      else this.setOpacity(Math.round(5 + t2 * 95), false);
    };
    const svg = this.hubSvg;
    svg.addEventListener("pointerdown", (e2) => {
      this.hubLog(e2);
      const { r: r2, deg } = polar(e2);
      if (r2 > H.R + 2) return;
      try {
        svg.setPointerCapture(e2.pointerId);
      } catch (e3) {
      }
      e2.preventDefault();
      const ring = r2 >= H.slideR - 14;
      const d2 = this.sliderFrame(deg);
      if (ring && Math.abs(d2) < _PenCanvasView.WORK) {
        if (this.slidersOff()) {
          mode = null;
          return;
        }
        mode = d2 < 0 ? "size" : "op";
        slide(e2);
        return;
      }
      mode = "drag";
      const [b0, b1] = _PenCanvasView.GRIPS.bottom;
      grip = ring && d2 >= b0 && d2 <= b1;
      moved = false;
      down = [e2.clientX, e2.clientY];
      grab = [e2.clientX - hub.offsetLeft, e2.clientY - hub.offsetTop];
    });
    svg.addEventListener("pointermove", (e2) => {
      if (mode === "drag") {
        if (!moved && Math.hypot(e2.clientX - down[0], e2.clientY - down[1]) < 6) return;
        moved = true;
        this.moveHub(e2.clientX - grab[0], e2.clientY - grab[1], false);
        return;
      }
      if (mode) slide(e2);
    });
    const end = (e2) => {
      this.hubLog(e2);
      const was = mode;
      mode = null;
      if (was === "size") this.setSizeT(this.sizeT(), true);
      else if (was === "op") this.setOpacity(Math.round(this.opacity * 100), true);
      else if (was === "drag" && moved) this.moveHub(hub.offsetLeft, hub.offsetTop, true);
      else if (was === "drag" && grip) this.togglePopover("more");
    };
    svg.addEventListener("pointerup", end);
    svg.addEventListener("pointercancel", end);
    this.opRange = createEl("input");
    this.opNum = createEl("input");
    this.opNum.className = "pc-op-num";
    Object.assign(this.opNum, { type: "number", min: "5", max: "100", step: "1" });
    this.opNum.addEventListener("change", () => this.setOpacity(Number(this.opNum.value), true));
    this.opNum.addEventListener("keydown", (e2) => {
      if (e2.key === "Enter") this.opNum.blur();
      e2.stopPropagation();
    });
    this.layoutHub();
  }
  /**
   * Place the disc at (x, y) px inside the view, kept fully inside with a margin. The position is stored
   * as a fraction of the free space so it survives resizes; left-hand mode mirrors it horizontally.
   */
  moveHub(x2, y2, save) {
    const hub = this.toolbarEl, root = this.contentEl;
    const M3 = 8, freeX = Math.max(1, root.clientWidth - hub.offsetWidth - 2 * M3), freeY = Math.max(1, root.clientHeight - hub.offsetHeight - 2 * M3);
    const fx = Math.max(0, Math.min(1, (x2 - M3) / freeX)), fy = Math.max(0, Math.min(1, (y2 - M3) / freeY));
    hub.style.left = `${M3 + fx * freeX}px`;
    hub.style.top = `${M3 + fy * freeY}px`;
    if (save) {
      const st = this.plugin.settings;
      st.hubX = fx;
      st.hubY = fy;
      void this.plugin.saveSettings();
    }
  }
  /** Apply the stored position (default: top-left). Left-hand mode does not move the disc. */
  placeHub() {
    const st = this.plugin.settings, hub = this.toolbarEl, root = this.contentEl;
    if (!root.clientWidth) return;
    const M3 = 8, freeX = Math.max(1, root.clientWidth - hub.offsetWidth - 2 * M3), freeY = Math.max(1, root.clientHeight - hub.offsetHeight - 2 * M3);
    const fx = st.hubX;
    hub.style.left = `${M3 + fx * freeX}px`;
    hub.style.top = `${M3 + st.hubY * freeY}px`;
  }
  /** Outline of an annular sector key in the right-hand frame, as x/y relative to the disc centre. */
  static keyOutline(mid, span, N2 = 24) {
    const H = _PenCanvasView.HUB, a0 = mid - span / 2;
    const at = (deg, r2) => [r2 * Math.cos(deg * Math.PI / 180), r2 * Math.sin(deg * Math.PI / 180)];
    const arc = (r2, from, to2) => Array.from({ length: N2 + 1 }, (_2, i2) => at(from + (to2 - from) * i2 / N2, r2));
    return [...arc(H.r1, a0, a0 + span), ...arc(H.r0, a0 + span, a0)];
  }
  /** A key's sector inset by g px (sides by gs px; corners rounded with radius about k, 0 = sharp), as an SVG path. */
  static swatchPath(mid, span, g2 = 3, k3 = 6, gs2 = g2) {
    const H = _PenCanvasView.HUB, D2 = 180 / Math.PI, ro2 = H.r1 - g2, ri = H.r0 + g2, a0 = mid - span / 2, a1 = mid + span / 2;
    const P2 = (deg, r2) => [H.R + r2 * Math.cos(deg / D2), H.R + r2 * Math.sin(deg / D2)];
    const oa0 = a0 + Math.asin(gs2 / ro2) * D2, oa1 = a1 - Math.asin(gs2 / ro2) * D2, ia0 = a0 + Math.asin(gs2 / ri) * D2, ia1 = a1 - Math.asin(gs2 / ri) * D2;
    const kO = k3 / ro2 * D2, kI = k3 / ri * D2;
    const O0 = P2(oa0, ro2), O1 = P2(oa1, ro2), I0 = P2(ia0, ri), I1 = P2(ia1, ri);
    const toward = (a2, b2, d2) => {
      const l2 = Math.hypot(b2[0] - a2[0], b2[1] - a2[1]);
      return [a2[0] + (b2[0] - a2[0]) * d2 / l2, a2[1] + (b2[1] - a2[1]) * d2 / l2];
    };
    const f2 = (q) => `${q[0].toFixed(2)} ${q[1].toFixed(2)}`;
    return `M ${f2(P2(oa0 + kO, ro2))} A ${ro2} ${ro2} 0 0 1 ${f2(P2(oa1 - kO, ro2))} Q ${f2(O1)} ${f2(toward(O1, I1, k3))} L ${f2(toward(I1, O1, k3))} Q ${f2(I1)} ${f2(P2(ia1 - kI, ri))} A ${ri} ${ri} 0 0 0 ${f2(P2(ia0 + kI, ri))} Q ${f2(I0)} ${f2(toward(I0, O0, k3))} L ${f2(toward(O0, I0, k3))} Q ${f2(O0)} ${f2(P2(oa0 + kO, ro2))} Z`;
  }
  /** Key shapes and icon positions; the inner ring is mirrored left-right in left-hand mode. */
  layoutHub() {
    var _a;
    const H = _PenCanvasView.HUB, left = this.plugin.settings.leftHand;
    const sx = left ? -1 : 1;
    for (const [line, a2] of this.hubSeps) {
      const c2 = Math.cos(a2 * Math.PI / 180) * sx, si = Math.sin(a2 * Math.PI / 180);
      line.setAttribute("d", `M ${(H.R + c2 * H.r0).toFixed(2)} ${(H.R + si * H.r0).toFixed(2)} L ${(H.R + c2 * H.r1).toFixed(2)} ${(H.R + si * H.r1).toFixed(2)}`);
    }
    for (const k3 of this.hubKeys) {
      const pts = _PenCanvasView.keyOutline(k3.mid, k3.span);
      k3.path.setAttribute("d", "M " + pts.map(([x2, y2]) => `${(H.R + sx * x2).toFixed(2)} ${(H.R + y2).toFixed(2)}`).join(" L ") + " Z");
      if (!k3.ic) continue;
      const a2 = k3.mid * Math.PI / 180, r2 = Math.sqrt((H.r0 * H.r0 + H.r1 * H.r1) / 2);
      k3.ic.style.left = `${H.R + sx * r2 * Math.cos(a2)}px`;
      k3.ic.style.top = `${H.R + r2 * Math.sin(a2)}px`;
    }
    (_a = this.brushSwatch) == null ? void 0 : _a.setAttribute("d", _PenCanvasView.swatchPath(-90, 36, 2, 0, 5));
    const core = this.coreIcon.parentElement;
    core.style.left = core.style.top = `${H.R}px`;
    this.placeHub();
    this.drawHubDisk();
  }
  sliderAngle(a2) {
    return this.plugin.settings.leftHand ? 180 - a2 : a2;
  }
  /** Screen angle (deg) -> angle in the right-hand frame, in (-180, 180]. */
  sliderFrame(deg) {
    const d2 = this.plugin.settings.leftHand ? 180 - deg : deg;
    return (d2 + 540) % 360 - 180;
  }
  drawHubDisk() {
    var _a;
    const svg = this.hubSvg;
    if (!svg) return;
    const H = _PenCanvasView.HUB, R2 = H.R, W2 = 2 * R2, c2 = R2, r2 = H.slideR;
    svg.setAttribute("width", String(W2));
    svg.setAttribute("height", String(W2));
    svg.setAttribute("viewBox", `0 0 ${W2} ${W2}`);
    const pt2 = (deg, rad = r2) => [c2 + rad * Math.cos(deg * Math.PI / 180), c2 + rad * Math.sin(deg * Math.PI / 180)];
    const arc = (a0, a1) => {
      const [x0, y0] = pt2(a0), [x1, y1] = pt2(a1);
      return `M ${x0} ${y0} A ${r2} ${r2} 0 0 ${a1 > a0 ? 1 : 0} ${x1} ${y1}`;
    };
    const S2 = _PenCanvasView.SLIDERS, A2 = (a2) => this.sliderAngle(a2);
    const at = (ends, t2) => A2(ends[0] + (ends[1] - ends[0]) * t2);
    const sA = at(S2.size, this.sizeT()), oA = at(S2.op, (this.opacity * 100 - 5) / 95);
    const [hx1, hy1] = pt2(sA), [hx2, hy2] = pt2(oA);
    svg.empty();
    const off = this.slidersOff();
    this.slidersDrawnOff = off;
    const el = (tag, cls, attr, parent = svg) => createSvg(tag, { cls, attr, parent });
    el("circle", "pc-disk", { cx: c2, cy: c2, r: R2 - 1 });
    el("circle", "pc-disk-sep", { cx: c2, cy: c2, r: H.slideR - 15 });
    const gg = el("g", "pc-grip-g", {});
    const band = (g0, g1) => {
      const a0 = Math.min(g0, g1), a1 = Math.max(g0, g1), ri = r2 - 8.5, ro2 = r2 + 8.5, k3 = 4;
      const dO = k3 / ro2 * (180 / Math.PI), dI = k3 / ri * (180 / Math.PI), P2 = (a2, rad) => pt2(a2, rad).join(" ");
      return `M ${P2(a0 + dO, ro2)} A ${ro2} ${ro2} 0 0 1 ${P2(a1 - dO, ro2)} Q ${P2(a1, ro2)} ${P2(a1, ro2 - k3)} L ${P2(a1, ri + k3)} Q ${P2(a1, ri)} ${P2(a1 - dI, ri)} A ${ri} ${ri} 0 0 0 ${P2(a0 + dI, ri)} Q ${P2(a0, ri)} ${P2(a0, ri + k3)} L ${P2(a0, ro2 - k3)} Q ${P2(a0, ro2)} ${P2(a0 + dO, ro2)} Z`;
    };
    for (const [g0, g1] of [_PenCanvasView.GRIPS.top, _PenCanvasView.GRIPS.bottom]) el("path", "pc-grip-band", { d: band(A2(g0), A2(g1)) }, gg);
    const tc = A2(180), tId = `pc-ring-text-${++_PenCanvasView.ringTextSeq}`, tr2 = r2;
    const [tx0, ty0] = pt2(tc - 34, tr2), [tx1, ty1] = pt2(tc + 34, tr2);
    el("path", "pc-ring-text-path", { id: tId, d: `M ${tx0} ${ty0} A ${tr2} ${tr2} 0 0 1 ${tx1} ${ty1}` });
    const label = el("text", "pc-ring-text", {});
    const tp = el("textPath", "pc-ring-text-tp", { href: `#${tId}`, startOffset: "50%" }, label);
    tp.textContent = "Pen Canvas";
    const sl = el("g", "pc-sliders", {});
    if (off) sl.classList.add("is-off");
    el("path", "pc-slide-track", { d: arc(A2(S2.size[0]), A2(S2.size[1])) }, sl);
    el("path", "pc-slide-track", { d: arc(A2(S2.op[0]), A2(S2.op[1])) }, sl);
    el("path", "pc-slide-fill", { d: arc(A2(S2.size[0]), sA) }, sl);
    el("path", "pc-slide-fill", { d: arc(A2(S2.op[0]), oA) }, sl);
    el("circle", "pc-slide-handle", { cx: hx1, cy: hy1, r: 10 }, sl);
    el("circle", "pc-slide-handle", { cx: hx2, cy: hy2, r: 10 }, sl);
    const mid = (g2) => (g2[0] + g2[1]) / 2;
    for (const o2 of [-5, 0, 5]) for (const dr2 of [-3.5, 3.5]) {
      const [x2, y2] = pt2(A2(mid(_PenCanvasView.GRIPS.top) + o2), H.slideR + dr2);
      el("circle", "pc-grip", { cx: x2, cy: y2, r: 1.8 });
    }
    for (const o2 of [-8, 0, 8]) {
      const [x2, y2] = pt2(A2(mid(_PenCanvasView.GRIPS.bottom) + o2));
      el("circle", "pc-grip", { cx: x2, cy: y2, r: 3 });
    }
    (_a = this.coreText) == null ? void 0 : _a.setText(this.tool === "eraser" ? `${this.eraserSize()}px` : `${this.size}px \xB7 ${Math.round(this.opacity * 100)}%`);
  }
  /** Popovers open beside the disc (below it when there is room, else above). */
  placeAboveHub(el) {
    el.removeClass("is-hidden");
    const root = this.contentEl.getBoundingClientRect();
    const hub = this.toolbarEl.getBoundingClientRect();
    const x2 = hub.left - root.left + hub.width / 2 - el.offsetWidth / 2;
    let y2 = hub.bottom - root.top + 6;
    if (y2 + el.offsetHeight > root.height - 4) y2 = hub.top - root.top - el.offsetHeight - 6;
    el.style.left = `${Math.min(Math.max(4, x2), root.width - el.offsetWidth - 4)}px`;
    el.style.top = `${Math.max(4, y2)}px`;
  }
  /** Fill-style panel: pattern swatches on the left, density on the right (solid is fixed at 100%). */
  fillStyleMenu() {
    const wasFill = this.tool === "fill";
    this.setTool("fill");
    if (wasFill && this.fillPanel && !this.fillPanel.hasClass("is-hidden")) {
      this.closeFillPanel();
      return;
    }
    if (!this.fillPanel) this.buildFillPanel();
    this.placeAboveHub(this.fillPanel);
    this.refreshFillPanel();
  }
  closeFillPanel() {
    var _a;
    (_a = this.fillPanel) == null ? void 0 : _a.addClass("is-hidden");
  }
  buildFillPanel() {
    const p2 = this.contentEl.createDiv({ cls: "pc-fill-panel is-hidden" });
    this.shield(p2);
    this.fillPanel = p2;
    const grid = p2.createDiv({ cls: "pc-fill-grid" });
    for (const [st, label] of fillStyles()) {
      const b2 = grid.createEl("button", { cls: "pc-fill-swatch", attr: { "aria-label": label, "data-style": st } });
      const cv = b2.createEl("canvas");
      cv.width = cv.height = 40 * (window.devicePixelRatio || 1);
      b2.addEventListener("click", () => {
        this.fillStyle = st;
        this.refreshFillPanel();
        if (this.selected.size) this.mutateSelected((it) => it.fill ? this.withFillStyle({ ...it }) : it);
      });
      this.fillSwatches.push(b2);
    }
    const side = p2.createDiv({ cls: "pc-fill-density" });
    side.createSpan({ text: tr("\u5BC6\u5EA6", "Density") });
    const range = side.createDiv({ cls: "pc-range", attr: { role: "slider", tabindex: "0", "aria-label": tr("\u5BC6\u5EA6", "Density"), "aria-valuemin": "10", "aria-valuemax": "100" } });
    range.createDiv({ cls: "pc-range-fill" });
    range.createDiv({ cls: "pc-range-thumb" });
    this.densityRange = range;
    this.densityLabel = side.createSpan({ cls: "pc-fill-density-val" });
    const commit = () => {
      if (this.selected.size) this.mutateSelected((it) => it.fill ? this.withFillStyle({ ...it }) : it);
    };
    const setD = (v2) => {
      v2 = Math.max(10, Math.min(100, Math.round(v2 / 10) * 10));
      if (v2 !== this.fillDensity) {
        this.fillDensity = v2;
        this.refreshFillPanel();
      }
    };
    dragArea(range, (fx) => setD(10 + fx * 90), commit);
    range.addEventListener("keydown", (e2) => {
      if (range.hasClass("is-disabled")) return;
      const d2 = e2.key === "ArrowRight" || e2.key === "ArrowUp" ? 10 : e2.key === "ArrowLeft" || e2.key === "ArrowDown" ? -10 : 0;
      if (!d2) return;
      e2.preventDefault();
      setD(this.fillDensity + d2);
      commit();
    });
    this.registerDomEvent(activeDocument, "pointerdown", (e2) => {
      var _a, _b;
      const t2 = e2.target;
      if (!p2.contains(t2) && !((_b = (_a = this.quickBtns.get("fill")) != null ? _a : this.toolBtns.get("fill")) == null ? void 0 : _b.contains(t2))) this.closeFillPanel();
    }, true);
  }
  refreshFillPanel() {
    var _a;
    if (!this.fillPanel) return;
    const solid = this.fillStyle === "solid";
    for (const b2 of this.fillSwatches) {
      const st = b2.dataset.style;
      b2.toggleClass("is-active", st === this.fillStyle);
      const cv = b2.querySelector("canvas");
      const c2 = cv.getContext("2d");
      const k3 = cv.width / 40;
      c2.setTransform(1, 0, 0, 1, 0, 0);
      c2.clearRect(0, 0, cv.width, cv.height);
      c2.setTransform(k3, 0, 0, k3, 0, 0);
      const mono = activeDocument.body.classList.contains("theme-dark") ? "#ffffff" : "#000000";
      drawFillIcon(c2, st, mono);
    }
    const dv = solid ? 100 : this.fillDensity;
    this.densityRange.toggleClass("is-disabled", solid);
    (_a = this.densityRange.parentElement) == null ? void 0 : _a.toggleClass("is-disabled", solid);
    this.densityRange.setAttribute("aria-valuenow", String(dv));
    this.densityRange.setAttribute("aria-disabled", String(solid));
    this.densityRange.style.setProperty("--pc-t", String((dv - 10) / 90));
    this.densityLabel.setText(`${solid ? 100 : this.fillDensity}%`);
  }
  withFillStyle(it) {
    delete it.fillStyle;
    delete it.fillDensity;
    if (this.fillStyle !== "solid") {
      it.fillStyle = this.fillStyle;
      if (this.fillDensity !== 50) it.fillDensity = this.fillDensity;
    }
    return it;
  }
  /** Opacity in percent. Applies to new ink and, on commit, to the selection. */
  setOpacity(pct, commit) {
    if (!isFinite(pct)) return;
    pct = Math.max(5, Math.min(100, Math.round(pct)));
    this.opacity = pct / 100;
    this.opRange.value = String(pct);
    this.opNum.value = String(pct);
    if (commit && this.selected.size) this.mutateSelected((it) => this.recolor(it, it.color.slice(0, 7)));
    this.refreshToolbar();
  }
  /** New colour (current opacity) for an item; its fill follows. */
  recolor(it, base) {
    const ink = this.withAlpha(base, this.opacity);
    return { ...it, color: ink, fill: it.fill ? ink : null };
  }
  withAlpha(c2, a2) {
    if (a2 >= 1 || !/^#[0-9a-fA-F]{6}$/.test(c2)) return c2;
    return c2 + Math.round(a2 * 255).toString(16).padStart(2, "0");
  }
  /** Current pen colour including opacity. */
  get ink() {
    return this.withAlpha(this.color, this.opacity);
  }
  // ---------- popovers (fill styles, background, brush ring) ----------
  /** Opens the custom colour picker beside the disc; a tap outside it counts as Done. */
  openPicker(opts) {
    if (!this.picker) {
      const pk = new ColorPicker(this.contentEl);
      this.picker = pk;
      this.shield(pk.el);
      this.registerDomEvent(activeDocument, "pointerdown", (e2) => {
        if (pk.isOpen() && !pk.el.contains(e2.target)) pk.close(true);
      }, true);
    }
    this.closeFillPanel();
    this.picker.open(opts);
    this.placeAboveHub(this.picker.el);
  }
  togglePopover(name) {
    var _a;
    (_a = this.picker) == null ? void 0 : _a.close(true);
    if (!this.popovers.has(name)) this.buildPopover(name);
    const p2 = this.popovers.get(name);
    if (!p2) return;
    const open = !p2.el.hasClass("is-hidden");
    for (const q of this.popovers.values()) q.el.addClass("is-hidden");
    this.closeFillPanel();
    this.hubNote(`${name} ${open ? "close" : "open"}`);
    if (open) return;
    this.placePopover(p2.el, p2.anchor());
    p2.refresh();
    const b2 = p2.el.getBoundingClientRect();
    this.hubNote(`${name} at ${Math.round(b2.left)},${Math.round(b2.top)} ${Math.round(b2.width)}x${Math.round(b2.height)} hidden=${p2.el.hasClass("is-hidden")}`);
  }
  placePopover(el, _anchor) {
    if (!el.hasClass("pc-fan")) {
      this.placeAboveHub(el);
      return;
    }
    el.removeClass("is-hidden");
    const root = this.contentEl.getBoundingClientRect(), hub = this.toolbarEl.getBoundingClientRect();
    const cx = hub.left + hub.width / 2 - root.left, cy = hub.top + hub.height / 2 - root.top;
    this.fanDir = Math.atan2(root.height / 2 - cy, root.width / 2 - cx) * 180 / Math.PI;
    const F2 = _PenCanvasView.HUB.R + 8 + 4 * 30 + 60;
    el.style.left = `${cx - F2}px`;
    el.style.top = `${cy - F2}px`;
    el.style.width = el.style.height = `${2 * F2}px`;
  }
  buildPopover(name) {
    const el = this.contentEl.createDiv({ cls: `pc-popover pc-pop-${name} is-hidden` });
    this.shield(el);
    const anchor = () => name === "more" ? this.toolbarEl : name === "colors" ? this.brushKey : this.coreIcon.parentElement;
    let refresh = () => {
    };
    if (name === "more") {
      el.createDiv({ cls: "pc-more-title", text: tr("\u753B\u5E03\u80CC\u666F", "Canvas background") });
      const bg = el.createDiv({ cls: "pc-bg-grid" });
      const swatches = [];
      for (const [label, c2] of backgrounds()) {
        const sw = bg.createEl("button", { cls: "pc-bg-swatch", attr: { "aria-label": label, "data-color": c2 } });
        sw.style.setProperty("--pc-c", c2);
        sw.addEventListener("click", () => {
          this.setBackground(c2);
          refresh();
        });
        swatches.push(sw);
      }
      el.createDiv({ cls: "pc-more-title", text: tr("\u80CC\u666F\u56FE\u6848", "Background pattern") });
      const pg = el.createDiv({ cls: "pc-bg-grid" });
      const pats = [];
      for (const [pat, label] of patterns2()) {
        const b2 = pg.createEl("button", { cls: "pc-bg-swatch pc-bg-pattern", attr: { "aria-label": label, "data-pattern": pat != null ? pat : "" } });
        b2.addEventListener("click", () => {
          this.setPattern(pat);
          refresh();
        });
        pats.push(b2);
      }
      const customBtn = bg.createEl("button", { cls: "pc-bg-swatch pc-bg-custom-btn", attr: { "aria-label": tr("\u81EA\u5B9A\u4E49\u80CC\u666F\u8272", "Custom background color") } });
      customBtn.addEventListener("click", () => {
        el.addClass("is-hidden");
        this.openPicker({
          value: this.doc.background,
          onInput: (c2) => {
            this.doc.background = c2;
            this.applyBackground();
          },
          // preview only
          onDone: (c2) => {
            this.setBackground(c2);
            refresh();
          }
        });
      });
      const acts = el.createDiv({ cls: "pc-more-acts" });
      const act = (icon, text, fn) => {
        const b2 = acts.createEl("button", { cls: "pc-more-act" });
        (0, import_obsidian3.setIcon)(b2.createSpan(), icon);
        b2.createSpan({ text });
        b2.addEventListener("click", fn);
        return b2;
      };
      act("scan", tr("\u663E\u793A\u5168\u90E8", "Fit all"), () => {
        el.addClass("is-hidden");
        this.fit();
        this.scheduleRender();
      });
      this.leftBtn = act("pc-left-hand", tr("\u5DE6\u624B\u6A21\u5F0F", "Left-hand mode"), () => {
        void this.plugin.setLeftHand(!this.plugin.settings.leftHand);
      });
      this.leftBtn.toggleClass("is-active", this.plugin.settings.leftHand);
      refresh = () => {
        var _a, _b;
        for (const sw of swatches) sw.toggleClass("is-active", sw.dataset.color === this.doc.background);
        for (const b2 of pats) {
          const pat = b2.dataset.pattern || null;
          b2.toggleClass("is-active", pat === ((_a = this.doc.pattern) != null ? _a : null));
          const css = this.patternCss(pat, 8);
          b2.style.backgroundColor = this.doc.background;
          b2.style.backgroundImage = (_b = css == null ? void 0 : css.image) != null ? _b : "none";
          b2.style.backgroundSize = css ? `${css.size}px ${css.size}px` : "";
          b2.style.backgroundPosition = css ? `${css.size / 2 - 1}px ${css.size / 2 - 1}px` : "";
        }
        const isCustom = !swatches.some((sw) => sw.dataset.color === this.doc.background);
        customBtn.toggleClass("is-active", isCustom);
        customBtn.style.setProperty("--pc-c", isCustom ? this.doc.background : "transparent");
      };
    } else if (name === "tools") {
      const grid = el.createDiv({ cls: "pc-tool-grid" });
      for (const [t2, icon, label] of _PenCanvasView.TOOLS.filter(([x2]) => !this.quickBtns.has(x2))) {
        const b2 = this.btn(grid, icon, label, () => {
          el.addClass("is-hidden");
          if (t2 === "fill") this.fillStyleMenu();
          else this.setTool(t2);
        });
        this.toolBtns.set(t2, b2);
      }
      refresh = () => {
        for (const [t2, b2] of this.toolBtns) b2.toggleClass("is-active", t2 === this.tool);
      };
    } else {
      el.addClass("pc-fan");
      const svg = createSvg("svg");
      el.appendChild(svg);
      const rot2 = createSvg("g");
      svg.appendChild(rot2);
      const lab = createSvg("g");
      svg.appendChild(lab);
      let labs = [];
      const placeLabels = (delta) => {
        for (const l2 of labs) {
          const a2 = l2.a + delta, x2 = F2 + l2.r * Math.cos(a2 * Math.PI / 180), y2 = F2 + l2.r * Math.sin(a2 * Math.PI / 180);
          let rt2 = ((a2 + 90) % 360 + 360) % 360;
          if (rt2 > 90 && rt2 < 270) rt2 -= 180;
          l2.el.setAttribute("x", x2.toFixed(2));
          l2.el.setAttribute("y", y2.toFixed(2));
          l2.el.setAttribute("transform", `rotate(${rt2.toFixed(1)} ${x2.toFixed(2)} ${y2.toFixed(2)})`);
        }
      };
      const openCustom = () => {
        el.addClass("is-hidden");
        this.openPicker({
          value: this.color,
          onInput: (c2) => {
            this.color = c2;
            this.refreshToolbar();
          },
          // preview only
          onDone: (c2) => {
            var _a, _b;
            this.pickColor(c2);
            const st = this.plugin.settings;
            if (!FAN_COLUMNS.some((col) => col.includes(c2)) && ((_a = st.recentColors) == null ? void 0 : _a[0]) !== c2) {
              st.recentColors = [c2, ...((_b = st.recentColors) != null ? _b : []).filter((x2) => x2 !== c2)].slice(0, 3);
              void this.plugin.saveSettings();
            }
          }
        });
      };
      const STEP = 15, WIN = 210, ROWS = 4, R0 = _PenCanvasView.HUB.R + 8, RH = 30, F2 = R0 + ROWS * RH + 60, EDGE = 14;
      let built = 0;
      let spin = 0;
      const turn = (d2) => {
        this.fanOff += d2;
        const delta = this.fanOff - built;
        if (Math.abs(delta) > 60) refresh();
        else {
          rot2.setAttribute("transform", `rotate(${delta.toFixed(2)} ${F2} ${F2})`);
          placeLabels(delta);
        }
      };
      const stopSpin = () => {
        if (spin) {
          window.cancelAnimationFrame(spin);
          spin = 0;
        }
      };
      let drag = null;
      const angleAt = (e2) => {
        const bb = svg.getBoundingClientRect();
        return Math.atan2(e2.clientY - (bb.top + bb.height / 2), e2.clientX - (bb.left + bb.width / 2)) * 180 / Math.PI;
      };
      svg.addEventListener("pointerdown", (e2) => {
        const tgt = e2.target;
        if (!tgt.classList.contains("pc-wedge") && !tgt.classList.contains("pc-wedge-empty")) return;
        const t2 = tgt.getAttribute("data-color");
        const spinning = !!spin;
        stopSpin();
        try {
          svg.setPointerCapture(e2.pointerId);
        } catch (e3) {
        }
        drag = { a: angleAt(e2), moved: spinning, target: spinning ? null : t2, hist: [[performance.now(), 0]] };
        e2.preventDefault();
      });
      svg.addEventListener("pointermove", (e2) => {
        if (!drag) return;
        let d2 = angleAt(e2) - drag.a;
        if (d2 > 180) d2 -= 360;
        else if (d2 < -180) d2 += 360;
        if (!drag.moved && Math.abs(d2) < 3) return;
        drag.moved = true;
        drag.a = angleAt(e2);
        turn(d2);
        const now = performance.now();
        drag.hist.push([now, d2]);
        while (drag.hist.length > 2 && now - drag.hist[0][0] > 100) drag.hist.shift();
      });
      const release = () => {
        const d2 = drag;
        drag = null;
        if (!d2) return;
        if (!d2.moved) {
          if (d2.target === "custom") openCustom();
          else if (d2.target) {
            this.pickColor(d2.target);
            refresh();
          }
          return;
        }
        const now = performance.now(), recent = d2.hist.filter(([t2]) => now - t2 <= 100);
        const span = recent.length > 1 ? now - recent[0][0] : 0;
        let v2 = span > 0 ? recent.slice(1).reduce((s2, [, x2]) => s2 + x2, 0) / span : 0;
        if (Math.abs(v2) < 0.02) {
          refresh();
          return;
        }
        let last = now;
        const step = (t2) => {
          const dt = Math.min(40, t2 - last);
          last = t2;
          turn(v2 * dt);
          v2 *= Math.pow(0.994, dt);
          if (Math.abs(v2) > 0.01) spin = window.requestAnimationFrame(step);
          else {
            spin = 0;
            refresh();
          }
        };
        spin = window.requestAnimationFrame(step);
      };
      svg.addEventListener("pointerup", release);
      svg.addEventListener("pointercancel", release);
      let wheelTimer = 0;
      svg.addEventListener("wheel", (e2) => {
        e2.preventDefault();
        stopSpin();
        turn(-e2.deltaY * 0.15);
        window.clearTimeout(wheelTimer);
        wheelTimer = window.setTimeout(() => refresh(), 120);
      }, { passive: false });
      refresh = () => {
        var _a;
        svg.setAttribute("width", String(2 * F2));
        svg.setAttribute("height", String(2 * F2));
        svg.setAttribute("viewBox", `0 0 ${2 * F2} ${2 * F2}`);
        el.style.width = el.style.height = `${2 * F2}px`;
        const w0 = this.fanDir - WIN / 2;
        const mask = `conic-gradient(from ${(w0 + 90).toFixed(1)}deg at 50% 50%, transparent 0deg, #000 ${EDGE}deg, #000 ${WIN - EDGE}deg, transparent ${WIN}deg, transparent 360deg)`;
        svg.style.setProperty("-webkit-mask-image", mask);
        svg.style.setProperty("mask-image", mask);
        const pt2 = (r2, d2) => `${(F2 + r2 * Math.cos(d2 * Math.PI / 180)).toFixed(2)} ${(F2 + r2 * Math.sin(d2 * Math.PI / 180)).toFixed(2)}`;
        const cols = [...FAN_COLUMNS.slice(0, -1), ["custom", ...((_a = this.plugin.settings.recentColors) != null ? _a : []).slice(0, 3)]];
        rot2.empty();
        lab.empty();
        rot2.removeAttribute("transform");
        const activeCells = [];
        labs = [];
        const k0 = Math.floor((this.fanDir - 180 - this.fanOff) / STEP), k1 = Math.ceil((this.fanDir + 180 - this.fanOff) / STEP);
        for (let k3 = k0; k3 < k1; k3++) {
          const a0 = this.fanOff + k3 * STEP, a1 = a0 + STEP, am = a0 + STEP / 2;
          const col = cols[(k3 % cols.length + cols.length) % cols.length];
          const rel = ((am - this.fanDir) % 360 + 540) % 360 - 180;
          const off = Math.abs(rel) > WIN / 2 - EDGE / 2;
          for (let j2 = 0; j2 < ROWS; j2++) {
            const c2 = col[j2];
            const r0 = R0 + j2 * RH, r1 = r0 + RH;
            const d2 = `M ${pt2(r0, a0)} A ${r0} ${r0} 0 0 1 ${pt2(r0, a1)} L ${pt2(r1, a1)} A ${r1} ${r1} 0 0 0 ${pt2(r1, a0)} Z`;
            if (!c2) {
              createSvg("path", { cls: off ? ["pc-wedge-empty", "is-off"] : "pc-wedge-empty", attr: { d: d2 }, parent: rot2 });
              continue;
            }
            const isCustom = c2 === "custom";
            const on = c2 === this.color;
            let fill = c2;
            if (isCustom) {
              const [gx0, gy0] = pt2((r0 + r1) / 2, a0).split(" "), [gx1, gy1] = pt2((r0 + r1) / 2, a1).split(" ");
              const g2 = createSvg("linearGradient", { attr: { id: `pc-rainbow-${k3}`, gradientUnits: "userSpaceOnUse", x1: gx0, y1: gy0, x2: gx1, y2: gy1 }, parent: rot2 });
              for (const [o2, sc] of [["0", "#f00"], [".33", "#0f0"], [".66", "#00f"], ["1", "#f0f"]]) createSvg("stop", { attr: { offset: o2, "stop-color": sc }, parent: g2 });
              fill = `url(#pc-rainbow-${k3})`;
            }
            const cell = createSvg("path", { cls: ["pc-wedge", ...on ? ["is-active"] : [], ...off ? ["is-off"] : []], attr: { "data-color": c2, fill, d: d2 } });
            if (!on) cell.style.stroke = isCustom ? "none" : /^#f[0-9a-f]f[0-9a-f]f[0-9a-f]$/i.test(c2) ? "var(--background-modifier-border)" : c2;
            if (on) activeCells.push(cell);
            else rot2.appendChild(cell);
            const label = isCustom ? tr("\u81EA\u5B9A\u4E49", "Custom") : c2.slice(1).toUpperCase();
            const r2 = (r0 + r1) / 2;
            const t2 = createSvg("text", { cls: "pc-wedge-code", parent: lab });
            t2.style.fill = isCustom ? "#fff" : textOn(c2);
            t2.textContent = label;
            labs.push({ el: t2, a: am, r: r2 });
          }
        }
        for (const cell of activeCells) rot2.appendChild(cell);
        placeLabels(0);
        built = this.fanOff;
      };
    }
    this.popovers.set(name, { el, anchor, refresh });
    this.registerDomEvent(activeDocument, "pointerdown", (e2) => {
      var _a, _b;
      const t2 = e2.target;
      if (!el.contains(t2) && !anchor().contains(t2) && !el.hasClass("is-hidden")) {
        el.addClass("is-hidden");
        this.hubNote(`${name} closed by ${e2.type}:${e2.pointerType} on ${((_b = (_a = t2.getAttribute) == null ? void 0 : _a.call(t2, "class")) != null ? _b : t2.nodeName).split(" ")[0]}`);
      }
    }, true);
  }
  eraserSize() {
    return this.plugin.settings.eraserSize;
  }
  /** Position of the size slider (0..1): pen width 1-30 px, or eraser diameter 6-100 px while erasing. */
  sizeT() {
    return this.tool === "eraser" ? (this.eraserSize() - 6) / 94 : (this.size - 1) / 29;
  }
  setSizeT(t2, commit) {
    if (this.tool !== "eraser") {
      this.setSize(Math.round(1 + t2 * 29), commit);
      return;
    }
    this.plugin.settings.eraserSize = Math.round(6 + t2 * 94);
    if (commit) void this.plugin.saveSettings();
    this.refreshToolbar();
  }
  setSize(px, commit) {
    this.size = Math.max(1, Math.min(30, px));
    if (commit && this.selected.size) this.mutateSelected((it) => isFillOnly(it) || it.type === "formula" ? it : { ...it, size: this.size });
    this.refreshToolbar();
  }
  setBackground(c2) {
    if (this.broken !== null) return;
    this.doc.background = c2;
    this.applyBackground();
    this.requestSave();
    this.plugin.settings.defaultBackground = c2;
    this.plugin.settings.bgChosen = true;
    void this.plugin.saveSettings();
  }
  applyBackground() {
    this.stage.style.setProperty("--pc-bg", this.doc.background);
    this.patternKey = "";
    this.applyPattern();
  }
  setPattern(p2) {
    if (this.broken !== null) return;
    if (p2) this.doc.pattern = p2;
    else delete this.doc.pattern;
    this.applyBackground();
    this.requestSave();
    this.plugin.settings.defaultPattern = p2;
    void this.plugin.saveSettings();
  }
  /** CSS gradients for a pattern with period `size` screen px, in a colour that reads on the background. */
  patternCss(p2, size) {
    if (!p2 || !BG_PATTERNS.includes(p2)) return null;
    const bg = this.doc.background;
    const dark = /^#[0-9a-f]{6}/i.test(bg) && textOn(bg.slice(0, 7)) === "#ffffff";
    const c2 = dark ? "rgba(255,255,255,0.13)" : "rgba(0,0,0,0.12)", cd = dark ? "rgba(255,255,255,0.3)" : "rgba(0,0,0,0.28)";
    const h2 = `linear-gradient(to bottom, ${c2} 1px, transparent 1px)`, v2 = `linear-gradient(to right, ${c2} 1px, transparent 1px)`;
    const image = p2 === "grid" ? `${h2}, ${v2}` : p2 === "lines" ? h2 : `radial-gradient(circle, ${cd} 1.3px, transparent 1.8px)`;
    return { image, size };
  }
  /** Background pattern on the stage (CSS, under every layer), following pan and zoom. */
  applyPattern() {
    var _a, _b;
    if (!this.stage) return;
    const p2 = (_a = this.doc.pattern) != null ? _a : null;
    let step = PATTERN_STEP * this.scale;
    while (step < 12) step *= 2;
    const off = p2 === "dots" ? step / 2 : 0;
    const key = `${p2}|${step.toFixed(3)}|${(this.vx - off).toFixed(2)}|${(this.vy - off).toFixed(2)}`;
    if (key === this.patternKey) return;
    this.patternKey = key;
    const css = this.patternCss(p2, step), st = this.stage.style;
    st.backgroundImage = (_b = css == null ? void 0 : css.image) != null ? _b : "";
    st.backgroundSize = css ? `${step}px ${step}px` : "";
    st.backgroundPosition = css ? `${(this.vx - off).toFixed(2)}px ${(this.vy - off).toFixed(2)}px` : "";
  }
  setTool(t2) {
    if (this.tool !== t2) {
      this.endLine();
      this.interaction++;
    }
    if (this.fEdit) this.finishEdit(true);
    if (!_PenCanvasView.TOGGLE_TOOLS.includes(t2)) this.backTool = t2;
    this.tool = t2;
    if (_PenCanvasView.DRAWER.includes(t2) && this.plugin.settings.lastShape !== t2) {
      this.plugin.settings.lastShape = t2;
      void this.plugin.saveSettings();
    }
    if (t2 !== "select" && this.selected.size) {
      this.selected.clear();
      this.scheduleRender();
    }
    this.refreshToolbar();
  }
  pickColor(c2) {
    this.color = c2;
    if (this.selected.size) this.mutateSelected((it) => this.recolor(it, c2));
    else if (this.tool === "eraser" || this.tool === "select" || this.tool === "hand") this.tool = "pen";
    this.refreshToolbar();
  }
  drawRingIfOpen() {
    this.drawHubDisk();
  }
  /** Left-hand mode mirrors the keys of the inner ring (not the disc position or the sliders). */
  applyLeftHand() {
    var _a;
    const on = this.plugin.settings.leftHand;
    (_a = this.leftBtn) == null ? void 0 : _a.toggleClass("is-active", on);
    if (this.toolbarEl && this.hubLeft !== on) {
      this.hubLeft = on;
      this.toolbarEl.toggleClass("is-left", on);
      this.layoutHub();
      for (const p2 of this.popovers.values()) p2.el.addClass("is-hidden");
      this.closeFillPanel();
    }
  }
  refreshToolbar() {
    var _a, _b, _c, _d;
    for (const [t2, b2] of this.toolBtns) b2.toggleClass("is-active", t2 === this.tool);
    for (const m2 of [this.quickBtns, this.drawerBtns]) for (const [t2, b2] of m2) {
      b2.classList.toggle("is-active", t2 === this.tool);
      (_a = this.keyIcon.get(b2)) == null ? void 0 : _a.toggleClass("is-active", t2 === this.tool);
    }
    if (this.shapeKey) {
      const on = _PenCanvasView.DRAWER.includes(this.tool), ic = this.keyIcon.get(this.shapeKey);
      this.shapeKey.classList.toggle("is-active", on);
      const si = _PenCanvasView.TOOLS.find(([x2]) => x2 === this.plugin.settings.lastShape);
      if (ic && si) {
        ic.toggleClass("is-active", on);
        if (ic.dataset.icon !== si[1]) {
          ic.empty();
          (0, import_obsidian3.setIcon)(ic, si[1]);
          ic.dataset.icon = si[1];
        }
      }
    }
    (_b = this.toolbarEl) == null ? void 0 : _b.toggleClass("is-hand", this.tool === "hand");
    (_c = this.toolbarEl) == null ? void 0 : _c.toggleClass("is-select", this.tool === "select");
    for (const b2 of this.colorBtns) b2.toggleClass("is-active", b2.dataset.color === this.color);
    (_d = this.brushSwatch) == null ? void 0 : _d.style.setProperty("--pc-ink", this.ink);
    const ti = _PenCanvasView.TOOLS.find(([t2]) => t2 === this.tool);
    if (this.coreIcon && ti && this.coreIcon.dataset.icon !== ti[1]) {
      this.coreIcon.empty();
      (0, import_obsidian3.setIcon)(this.coreIcon, ti[1]);
      this.coreIcon.dataset.icon = ti[1];
    }
    this.drawRingIfOpen();
    if (this.tool !== "fill") this.closeFillPanel();
    else this.refreshFillPanel();
    this.applyLeftHand();
    const pct = String(Math.round(this.opacity * 100));
    if (this.opRange) {
      this.opRange.value = pct;
      this.opNum.value = pct;
    }
  }
  // ---------- viewport ----------
  resize() {
    const r2 = this.stage.getBoundingClientRect();
    this.rect = r2;
    this.dpr = window.devicePixelRatio || 1;
    this.w = r2.width;
    this.h = r2.height;
    for (const c2 of [this.base, this.live, this.glCanvas]) {
      if (!c2) continue;
      c2.width = Math.max(1, Math.round(r2.width * this.dpr));
      c2.height = Math.max(1, Math.round(r2.height * this.dpr));
    }
    if (this.needFit && this.w > 0) this.fit();
    if (this.toolbarEl) this.placeHub();
    this.renderBase();
  }
  fit() {
    this.needFit = false;
    const items = this.doc.items;
    if (!items.length || !this.w) {
      this.vx = 0;
      this.vy = 0;
      this.scale = 1;
      return;
    }
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const it of items) {
      const b2 = itemBBox(it);
      x0 = Math.min(x0, b2.x0);
      y0 = Math.min(y0, b2.y0);
      x1 = Math.max(x1, b2.x1);
      y1 = Math.max(y1, b2.y1);
    }
    const pad = 40;
    const s2 = Math.min(1, (this.w - pad * 2) / Math.max(1, x1 - x0), (this.h - pad * 2) / Math.max(1, y1 - y0));
    this.scale = Math.max(0.05, s2);
    this.vx = (this.w - (x1 - x0) * this.scale) / 2 - x0 * this.scale;
    this.vy = (this.h - (y1 - y0) * this.scale) / 2 - y0 * this.scale;
  }
  applyT(c2) {
    const k3 = this.dpr * this.scale;
    c2.setTransform(k3, 0, 0, k3, this.dpr * this.vx, this.dpr * this.vy);
  }
  clearCtx(c2) {
    c2.setTransform(1, 0, 0, 1, 0, 0);
    c2.clearRect(0, 0, c2.canvas.width, c2.canvas.height);
  }
  toWorld(e2) {
    var _a;
    const r2 = (_a = this.rect) != null ? _a : this.stage.getBoundingClientRect();
    return [(e2.clientX - r2.left - this.vx) / this.scale, (e2.clientY - r2.top - this.vy) / this.scale];
  }
  viewBBox() {
    return { x0: -this.vx / this.scale, y0: -this.vy / this.scale, x1: (this.w - this.vx) / this.scale, y1: (this.h - this.vy) / this.scale };
  }
  scheduleRender() {
    if (this.viewTimer) {
      window.clearTimeout(this.viewTimer);
      this.viewTimer = 0;
    }
    if (!this.raf) this.raf = window.requestAnimationFrame(() => {
      this.raf = 0;
      this.renderBase();
    });
    if (this.slidersOff() !== this.slidersDrawnOff) this.drawHubDisk();
  }
  /** Select tool with nothing selected: the size / opacity sliders would change nothing, so they are dimmed and ignore input. */
  slidersOff() {
    return this.tool === "select" && this.selected.size === 0;
  }
  /**
   * Pan / zoom: when a full render is slow (many fills on screen), show the last full render
   * stretched to the new view, and render properly once the view stops changing.
   */
  scheduleViewRender() {
    if (this.lastRenderMs < SLOW_MS || !this.snap) {
      this.scheduleRender();
      return;
    }
    if (!this.raf) this.raf = window.requestAnimationFrame(() => {
      this.raf = 0;
      this.drawSnap();
    });
    if (this.viewTimer) window.clearTimeout(this.viewTimer);
    this.viewTimer = window.setTimeout(() => {
      this.viewTimer = 0;
      this.scheduleRender();
    }, 150);
  }
  glOn() {
    var _a, _b;
    if ((_a = this.gl) == null ? void 0 : _a.lost) {
      this.gl = null;
      (_b = this.glCanvas) == null ? void 0 : _b.remove();
      this.glCanvas = null;
    }
    return !!this.gl;
  }
  /** Fills on the WebGL layer (cheap, so drawn for real on every frame, including previews). */
  renderGL() {
    if (!this.glOn()) return;
    const moving = this.moveDx !== 0 || this.moveDy !== 0;
    const k3 = this.dpr * this.scale;
    this.gl.render(
      this.doc.items,
      k3,
      this.dpr * this.vx,
      this.dpr * this.vy,
      this.viewBBox(),
      moving ? (it) => this.selected.has(it.id) ? [this.moveDx, this.moveDy] : null : null
    );
  }
  drawSnap() {
    this.renderGL();
    this.applyPattern();
    this.layoutFormulas();
    const sn = this.snap;
    if (!sn || !this.bctx) return;
    const c2 = this.bctx;
    this.clearCtx(c2);
    const k3 = this.scale / sn.scale;
    c2.drawImage(sn.cv, this.dpr * (this.vx - sn.vx * k3), this.dpr * (this.vy - sn.vy * k3), sn.cv.width * k3, sn.cv.height * k3);
  }
  /** Draw items (fills first, then lines) that pass `want`, culled to the view. Returns the bbox of selected ones. */
  drawItems(c2, want, offsetSel) {
    const vb = this.viewBBox();
    let sel = null;
    const items = this.visibleItems();
    for (const pass of this.glOn() ? [drawLine] : [drawFill, drawLine]) {
      for (const it of items) {
        const isSel = this.selected.has(it.id);
        if (!want(isSel)) continue;
        const b2 = itemBBox(it);
        if (isSel && pass === drawLine) sel = sel ? { x0: Math.min(sel.x0, b2.x0), y0: Math.min(sel.y0, b2.y0), x1: Math.max(sel.x1, b2.x1), y1: Math.max(sel.y1, b2.y1) } : { ...b2 };
        if (isSel && offsetSel) {
          c2.save();
          c2.translate(this.moveDx, this.moveDy);
          pass(c2, it);
          c2.restore();
          continue;
        }
        if (!intersects(b2, vb)) continue;
        pass(c2, it);
      }
    }
    return sel;
  }
  drawSelBox(c2, sel, dx, dy) {
    if (!sel) return;
    c2.save();
    c2.translate(dx, dy);
    c2.setLineDash([6 / this.scale, 4 / this.scale]);
    c2.lineWidth = 1 / this.scale;
    c2.strokeStyle = "#4c8bf5";
    c2.strokeRect(sel.x0, sel.y0, sel.x1 - sel.x0, sel.y1 - sel.y0);
    if (this.formulasOnlySelected()) {
      const k3 = _PenCanvasView.HANDLE / this.scale;
      c2.setLineDash([]);
      c2.fillStyle = "#4c8bf5";
      c2.strokeStyle = "#ffffff";
      c2.beginPath();
      c2.rect(sel.x1 - k3 / 2, sel.y1 - k3 / 2, k3, k3);
      c2.fill();
      c2.stroke();
    }
    c2.restore();
  }
  formulasOnlySelected() {
    if (!this.selected.size) return false;
    for (const it of this.doc.items) if (this.selected.has(it.id) && it.type !== "formula") return false;
    return true;
  }
  // ---------- formulas ----------
  /** Create, update, place and remove the formula elements to match the items and the view. */
  layoutFormulas() {
    var _a, _b, _c, _d, _e;
    const layer = this.fLayer;
    if (!layer) return;
    const ready = mathLoaded();
    const vb = this.viewBBox();
    const moving = this.moveDx !== 0 || this.moveDy !== 0;
    const seen = /* @__PURE__ */ new Set();
    let order = 0;
    for (const it of this.visibleItems()) {
      if (it.type !== "formula") continue;
      seen.add(it.id);
      let e2 = this.fEls.get(it.id);
      if (!e2) {
        const el2 = layer.createDiv({ cls: "pc-math pc-formula", attr: { "data-id": it.id } });
        e2 = { el: el2, tex: null, fs: 0, color: "", mw: 0, mh: 0 };
        this.fEls.set(it.id, e2);
        (_a = this.fRO) == null ? void 0 : _a.observe(el2);
      }
      const el = e2.el;
      if (layer.children[order] !== el) layer.insertBefore(el, (_b = layer.children[order]) != null ? _b : null);
      order++;
      if (e2.tex !== it.tex && (ready || e2.tex === null)) {
        if (ready) renderTex(el, it.tex);
        else {
          el.empty();
          el.createSpan({ cls: "pc-math-raw", text: it.tex });
        }
        e2.tex = ready ? it.tex : "";
        e2.mw = e2.mh = 0;
      }
      if (e2.fs !== it.fontSize) {
        el.style.fontSize = `${it.fontSize}px`;
        e2.fs = it.fontSize;
        e2.mw = e2.mh = 0;
      }
      if (e2.color !== it.color) {
        el.style.color = it.color;
        e2.color = it.color;
      }
      const dx = moving && this.selected.has(it.id) ? this.moveDx : 0, dy = moving && this.selected.has(it.id) ? this.moveDy : 0;
      const b2 = itemBBox(it);
      const show = intersects({ x0: b2.x0 + dx, y0: b2.y0 + dy, x1: b2.x1 + dx, y1: b2.y1 + dy }, vb);
      el.toggleClass("is-hidden", !show || ((_d = (_c = this.fEdit) == null ? void 0 : _c.target) == null ? void 0 : _d.id) === it.id);
      if (show) el.style.transform = `translate(${(this.vx + (it.x + dx) * this.scale).toFixed(2)}px, ${(this.vy + (it.y + dy) * this.scale).toFixed(2)}px) scale(${this.scale})`;
      if (e2.mw > 0 && (Math.abs(e2.mw - it.w) > 0.5 || Math.abs(e2.mh - it.h) > 0.5)) this.queueSizeFix();
    }
    for (const [id, e2] of this.fEls) if (!seen.has(id)) {
      (_e = this.fRO) == null ? void 0 : _e.unobserve(e2.el);
      e2.el.remove();
      this.fEls.delete(id);
    }
    this.layoutLineGuide();
    this.layoutEdit();
    this.layoutHmerButton();
  }
  measureFormulas(entries) {
    let changed = false;
    for (const en of entries) {
      const el = en.target, id = el.dataset.id;
      const e2 = id ? this.fEls.get(id) : void 0;
      const w2 = en.contentRect.width, h2 = en.contentRect.height;
      if (!e2 || e2.tex === null || !mathLoaded() || w2 <= 0 || h2 <= 0) continue;
      e2.mw = round(w2, 2);
      e2.mh = round(h2, 2);
      changed = true;
    }
    if (changed) this.queueSizeFix();
  }
  queueSizeFix() {
    if (this.sizeFixTimer) return;
    this.sizeFixTimer = window.setTimeout(() => {
      this.sizeFixTimer = 0;
      this.fixFormulaSizes();
    }, 30);
  }
  /**
   * Store the measured size of each formula in its item (for hit testing, the selection box and fitting). Not an
   * undoable edit; saved with the next change.
   */
  fixFormulaSizes() {
    if (this.g) {
      this.queueSizeFix();
      return;
    }
    let any = false;
    const items = this.doc.items.map((it) => {
      if (it.type !== "formula") return it;
      const e2 = this.fEls.get(it.id);
      if (!e2 || e2.mw <= 0 || e2.tex !== it.tex || e2.fs !== it.fontSize) return it;
      if (Math.abs(e2.mw - it.w) <= 0.5 && Math.abs(e2.mh - it.h) <= 0.5) return it;
      any = true;
      return { ...it, w: e2.mw, h: e2.mh };
    });
    if (!any) return;
    this.doc.items = items;
    this.scheduleRender();
  }
  /**
   * Edit a formula in place: an existing one, or a new one with its top-left corner at (x, y). With a box (dragged
   * with the formula tool, like a text box) the new formula is scaled to fit inside it.
   */
  editFormula(target, x2 = 0, y2 = 0, box = null) {
    var _a, _b, _c;
    if (this.broken !== null || !this.fLayer) return;
    if (this.fEdit) this.finishEdit(true);
    const layer = this.fLayer;
    const prev = layer.createDiv({ cls: "pc-math pc-formula pc-formula-live" });
    const frame = box ? layer.createDiv({ cls: "pc-formula-frame" }) : null;
    const fs = target ? target.fontSize : box ? (box.y1 - box.y0) / 1.25 : round(24 / this.scale, 2);
    const tex0 = (_a = target == null ? void 0 : target.tex) != null ? _a : "";
    const ed = new FormulaEditor(this.contentEl, tex0, (tex) => this.previewFormula(tex), () => this.finishEdit(true), () => this.finishEdit(false));
    this.shield(ed.el);
    const ro2 = new ResizeObserver((es) => {
      var _a2;
      const f2 = this.fEdit, r2 = (_a2 = es[es.length - 1]) == null ? void 0 : _a2.contentRect;
      if (!f2 || !r2 || r2.width <= 0 || r2.height <= 0 || !f2.tex) return;
      f2.per = { w: r2.width / f2.fs, h: r2.height / f2.fs };
      if (!f2.box) return;
      const fit = fittedFont(f2.box, f2.per);
      if (Math.abs(fit - f2.fs) / f2.fs > 0.01) {
        f2.fs = fit;
        this.layoutFormulas();
      }
    });
    ro2.observe(prev);
    this.fEdit = { target, x: (_b = target == null ? void 0 : target.x) != null ? _b : x2, y: (_c = target == null ? void 0 : target.y) != null ? _c : y2, box, fs, per: null, tex: "", ed, prev, frame, ro: ro2 };
    this.selected.clear();
    this.previewFormula(tex0);
    this.scheduleRender();
  }
  previewFormula(tex) {
    const f2 = this.fEdit;
    if (!f2) return;
    f2.tex = tex;
    if (!tex) {
      f2.prev.empty();
      f2.per = null;
      if (f2.box) f2.fs = (f2.box.y1 - f2.box.y0) / 1.25;
    } else if (mathLoaded()) renderTex(f2.prev, tex);
    else {
      f2.prev.empty();
      f2.prev.createSpan({ cls: "pc-math-raw", text: tex });
    }
    this.layoutFormulas();
  }
  /** Place the live formula, its box and the editor panel (below the formula, or above when there is no room). */
  layoutEdit() {
    var _a, _b, _c;
    const f2 = this.fEdit;
    if (!f2) return;
    const color = (_b = (_a = f2.target) == null ? void 0 : _a.color) != null ? _b : this.ink;
    f2.prev.style.color = color;
    f2.prev.style.fontSize = `${f2.fs}px`;
    f2.prev.style.transform = `translate(${(this.vx + f2.x * this.scale).toFixed(2)}px, ${(this.vy + f2.y * this.scale).toFixed(2)}px) scale(${this.scale})`;
    const w2 = f2.per && f2.tex ? f2.per.w * f2.fs : 0, h2 = f2.per && f2.tex ? f2.per.h * f2.fs : f2.fs * 1.25;
    const b2 = (_c = f2.box) != null ? _c : { x0: f2.x, y0: f2.y, x1: f2.x + w2, y1: f2.y + h2 };
    if (f2.frame) this.placeFrame(f2.frame, b2);
    const root = this.contentEl.getBoundingClientRect(), st = this.stage.getBoundingClientRect(), p2 = f2.ed.el;
    const ox = st.left - root.left, oy = st.top - root.top;
    const x0 = ox + this.vx + b2.x0 * this.scale, y0 = oy + this.vy + b2.y0 * this.scale, y1 = oy + this.vy + b2.y1 * this.scale;
    let top = y1 + 10;
    if (top + p2.offsetHeight > root.height - 4) top = Math.max(4, y0 - p2.offsetHeight - 10);
    p2.style.left = `${Math.max(4, Math.min(x0, root.width - p2.offsetWidth - 4))}px`;
    p2.style.top = `${Math.min(top, root.height - p2.offsetHeight - 4)}px`;
  }
  /** End in-place editing: keep (save) the text or throw it away. */
  finishEdit(keep) {
    var _a;
    const f2 = this.fEdit;
    if (!f2) return;
    const tex = f2.ed.value;
    if (keep && tex && f2.box) {
      if (tex !== f2.tex) this.previewFormula(tex);
      const r2 = f2.prev.getBoundingClientRect();
      if (r2.width && r2.height) {
        f2.per = { w: r2.width / (f2.fs * this.scale), h: r2.height / (f2.fs * this.scale) };
        f2.fs = fittedFont(f2.box, f2.per);
      }
    }
    this.fEdit = null;
    f2.ro.disconnect();
    f2.ed.destroy();
    f2.prev.remove();
    (_a = f2.frame) == null ? void 0 : _a.remove();
    this.scheduleRender();
    if (!keep || this.broken !== null) return;
    const size = (fs2) => f2.per ? { w: round(f2.per.w * fs2, 2), h: round(f2.per.h * fs2, 2) } : {};
    if (f2.target) {
      const cur = this.doc.items.find((it2) => {
        var _a2;
        return it2.id === ((_a2 = f2.target) == null ? void 0 : _a2.id);
      });
      if (!cur || cur.type !== "formula" || tex === cur.tex) return;
      if (!tex) {
        this.removeItem(cur);
        return;
      }
      this.replaceItem(cur, { ...cur, tex, ...size(cur.fontSize) });
      return;
    }
    if (!tex) return;
    const fs = round(f2.fs, 2);
    const it = {
      type: "formula",
      id: uid(),
      color: this.ink,
      size: 0,
      fill: null,
      tex,
      x: round(f2.x, 2),
      y: round(f2.y, 2),
      fontSize: fs,
      w: round(f2.per ? f2.per.w * fs : Math.max(1, tex.length) * 0.5 * fs, 2),
      h: round(f2.per ? f2.per.h * fs : 1.2 * fs, 2)
    };
    this.commit(it);
    this.selectFormula(it);
  }
  selectFormula(it) {
    this.setTool("select");
    this.selected.clear();
    this.selected.add(it.id);
    this.scheduleRender();
  }
  // ---------- handwriting -> formula ----------
  buildHmerButton(root) {
    const b2 = root.createDiv({ cls: "pc-hmer-btn is-hidden", attr: { "aria-label": tr("\u628A\u9009\u4E2D\u7684\u624B\u5199\u8BC6\u522B\u4E3A\u516C\u5F0F", "Recognize the selected handwriting as a formula") } });
    (0, import_obsidian3.setIcon)(b2.createSpan({ cls: "pc-hmer-ic" }), "sigma");
    b2.createSpan({ cls: "pc-hmer-label", text: tr("\u8BC6\u522B\u516C\u5F0F", "Recognize") });
    this.shield(b2);
    b2.addEventListener("pointerdown", (e2) => e2.stopPropagation());
    this.onTap(b2, () => {
      void this.recognizeSelection();
    });
    this.hmerBtn = b2;
  }
  selectedStrokes() {
    return this.doc.items.filter((it) => it.type === "stroke" && this.selected.has(it.id) && it.points.length > 0);
  }
  /** Show the button above the selection while handwriting is selected with the select tool. */
  layoutHmerButton() {
    const b2 = this.hmerBtn;
    if (!b2) return;
    const moving = this.moveDx !== 0 || this.moveDy !== 0;
    const sb = this.plugin.settings.hmerEnabled && this.tool === "select" && !this.fEdit && !moving && this.broken === null && this.selectedStrokes().length ? this.selectionBBox() : null;
    b2.toggleClass("is-hidden", !sb);
    b2.toggleClass("is-busy", this.pendingRecognitions > 0);
    if (!sb) return;
    const root = this.contentEl.getBoundingClientRect(), st = this.stage.getBoundingClientRect();
    const ox = st.left - root.left, oy = st.top - root.top;
    const x1 = ox + this.vx + sb.x1 * this.scale, y0 = oy + this.vy + sb.y0 * this.scale, y1 = oy + this.vy + sb.y1 * this.scale;
    let top = y0 - b2.offsetHeight - 8;
    if (top < 4) top = Math.min(y1 + 8, root.height - b2.offsetHeight - 4);
    b2.style.left = `${Math.max(4, Math.min(x1 - b2.offsetWidth, root.width - b2.offsetWidth - 4))}px`;
    b2.style.top = `${Math.max(4, top)}px`;
  }
  placeFrame(frame, b2) {
    Object.assign(frame.style, {
      left: `${this.vx + b2.x0 * this.scale}px`,
      top: `${this.vy + b2.y0 * this.scale}px`,
      width: `${(b2.x1 - b2.x0) * this.scale}px`,
      height: `${(b2.y1 - b2.y0) * this.scale}px`
    });
  }
  /** During a pause the preview replaces only the ink the model has already read.
   * History keeps the raw strokes until the entire line is committed. */
  visibleItems() {
    if (!this.lines.size) return this.doc.items;
    const hidden = /* @__PURE__ */ new Set(), previews = [];
    const present = new Set(this.doc.items);
    for (const line of this.lines) {
      if (!line.result) continue;
      const recognized = line.strokes.slice(0, line.result.count);
      if (!recognized.every((stroke) => present.has(stroke))) continue;
      previews.push(line.result.formula);
      for (const stroke of recognized) hidden.add(stroke);
    }
    if (!previews.length) return this.doc.items;
    return this.doc.items.filter((it) => !hidden.has(it)).concat(previews);
  }
  resetWritingLines() {
    var _a, _b;
    window.clearTimeout(this.lineTimer);
    this.writingLine = null;
    if (((_a = this.g) == null ? void 0 : _a.line) || ((_b = this.g) == null ? void 0 : _b.kind) === "formula") this.cancelGesture();
    this.lines.clear();
    this.layoutLineGuide();
  }
  lineRegion(line) {
    var _a, _b, _c, _d;
    const f2 = (_a = line.result) == null ? void 0 : _a.formula;
    let b2 = f2 ? { x0: f2.x, y0: f2.y, x1: f2.x + f2.w, y1: f2.y + f2.h } : null;
    const include = (p2) => {
      if (!b2) {
        b2 = { ...p2 };
        return;
      }
      b2.x0 = Math.min(b2.x0, p2.x0);
      b2.y0 = Math.min(b2.y0, p2.y0);
      b2.x1 = Math.max(b2.x1, p2.x1);
      b2.y1 = Math.max(b2.y1, p2.y1);
    };
    for (let i2 = (_c = (_b = line.result) == null ? void 0 : _b.count) != null ? _c : 0; i2 < line.strokes.length; i2++) include(itemGeomBBox(line.strokes[i2]));
    if (((_d = this.g) == null ? void 0 : _d.line) === line && this.g.lineInkBox) include(this.g.lineInkBox);
    if (!b2) return null;
    const h2 = Math.max(b2.y1 - b2.y0, (f2 ? 8 : 24) / this.scale);
    return {
      left: b2.x0 - h2 * 0.25,
      start: b2.x0,
      right: b2.x1 + 3 * h2,
      top: b2.y0 - h2 * 0.65,
      bottom: b2.y1 + h2 * 0.65,
      baseline: f2 ? f2.y + f2.h : b2.y1 - 0.1 * (b2.y1 - b2.y0)
    };
  }
  continuesLine(line, x2, y2) {
    const r2 = this.lineRegion(line);
    return !r2 || x2 >= r2.left && x2 <= r2.right && y2 >= r2.top && y2 <= r2.bottom;
  }
  layoutLineGuide() {
    var _a, _b;
    const r2 = this.writingLine && this.lineRegion(this.writingLine);
    if (!r2 || !this.fLayer) {
      (_a = this.lineGuide) == null ? void 0 : _a.remove();
      this.lineGuide = null;
      return;
    }
    (_b = this.lineGuide) != null ? _b : this.lineGuide = this.fLayer.createDiv({ cls: "pc-line-guide", attr: { "aria-hidden": "true" } });
    Object.assign(this.lineGuide.style, {
      left: `${this.vx + r2.start * this.scale}px`,
      top: `${this.vy + r2.baseline * this.scale}px`,
      width: `${(r2.right - r2.start) * this.scale}px`
    });
  }
  armLineTimer(line) {
    window.clearTimeout(this.lineTimer);
    this.lineTimer = window.setTimeout(() => {
      if (this.writingLine === line) this.readLine(line);
    }, 800);
  }
  endLine() {
    var _a, _b;
    const line = this.writingLine;
    if (!line) return;
    window.clearTimeout(this.lineTimer);
    this.writingLine = null;
    this.layoutLineGuide();
    line.closed = true;
    if (((_a = this.g) == null ? void 0 : _a.line) === line && this.g.stroke) {
      this.commit(this.g.stroke);
      line.strokes.push(this.g.stroke);
      this.g = null;
    }
    if (!line.strokes.length) this.lines.delete(line);
    else if (((_b = line.result) == null ? void 0 : _b.count) === line.strokes.length) this.commitLine(line);
    else this.readLine(line);
  }
  commitLine(line) {
    var _a, _b;
    const result = line.result;
    if (!result) return;
    this.lines.delete(line);
    this.replaceInk(line.strokes, result.formula);
    void this.plugin.hmer.saveSample({ strokes: line.strokes, rec: result.rec }, result.rec.tex, (_b = (_a = line.file) == null ? void 0 : _a.path) != null ? _b : null);
  }
  readLine(line) {
    if (line.job || !line.strokes.length) return;
    const revision = line.revision;
    const valid = () => this.lines.has(line) && line.revision === revision;
    line.job = this.recognizeStrokes(line.strokes.slice(), valid, (formula, rec) => {
      formula.id = line.id;
      line.result = { formula, rec, count: line.strokes.length };
      if (line.closed) this.commitLine(line);
      this.snap = null;
      this.scheduleRender();
      this.requestSave();
    }).finally(() => {
      var _a;
      if (!valid()) return;
      line.job = null;
      if (((_a = line.result) == null ? void 0 : _a.count) !== line.strokes.length) {
        this.lines.delete(line);
        if (line === this.writingLine) {
          this.writingLine = null;
          this.layoutLineGuide();
        }
        this.snap = null;
        this.scheduleRender();
        this.requestSave();
      }
    });
  }
  replaceInk(strokes, formula) {
    const sources = new Set(strokes);
    this.snapshot();
    if (!this.plugin.settings.hmerKeepInk) this.doc.items = this.doc.items.filter((it) => !sources.has(it));
    this.doc.items.push(formula);
    this.snap = null;
    this.scheduleRender();
    this.requestSave();
  }
  async recognizeSelection() {
    if (this.broken !== null) return;
    if (this.pendingRecognitions) {
      new import_obsidian3.Notice(tr("\u6B63\u5728\u8BC6\u522B\uFF0C\u8BF7\u7A0D\u5019", "Recognition in progress, please wait"));
      return;
    }
    const strokes = this.selectedStrokes();
    if (!strokes.length) {
      new import_obsidian3.Notice(tr("\u5148\u7528\u9009\u62E9\u5DE5\u5177\u6846\u9009\u624B\u5199\u7684\u516C\u5F0F", "Select some handwriting with the select tool first"));
      return;
    }
    const interaction = this.interaction;
    await this.recognizeStrokes(strokes, () => true, (item, rec) => {
      var _a, _b;
      this.replaceInk(strokes, item);
      if (this.interaction === interaction && !this.writingLine && !this.fEdit) this.selectFormula(item);
      void this.plugin.hmer.saveSample({ strokes, rec }, rec.tex, (_b = (_a = this.file) == null ? void 0 : _a.path) != null ? _b : null);
    }, () => {
      new import_obsidian3.Notice(tr("\u624B\u5199\u5185\u5BB9\u5DF2\u6539\u53D8\uFF0C\u8BF7\u91CD\u65B0\u8BC6\u522B", "Handwriting changed during recognition, please recognize again"));
    });
  }
  showDisabledHint() {
    if (this.disabledHintShown) return;
    this.disabledHintShown = true;
    new import_obsidian3.Notice(tr("\u624B\u5199\u516C\u5F0F\u8BC6\u522B\u5DF2\u5173\u95ED\uFF0C\u53EF\u4F7F\u7528\u952E\u76D8\u8F93\u5165 LaTeX\u3002", "Handwriting recognition is disabled. Use the keyboard to enter LaTeX."));
  }
  recognizeStrokes(strokes, valid, accept, onInkChanged) {
    var _a;
    if (!this.plugin.settings.hmerEnabled) {
      this.showDisabledHint();
      return Promise.resolve();
    }
    const doc = this.doc, layer = this.fLayer;
    const current = () => layer !== null && this.fLayer === layer && this.doc === doc && this.broken === null && valid();
    this.pendingRecognitions++;
    (_a = this.lineBusy) == null ? void 0 : _a.removeClass("is-hidden");
    this.layoutHmerButton();
    this.recognitionQueue = this.recognitionQueue.then(async () => {
      if (!current() || !layer) return;
      const rec = await this.plugin.hmer.recognizer();
      if (!current()) return;
      const result = await rec.run(strokes.map((s2) => s2.points));
      if (!current()) return;
      if (!result.tokens.length || !result.tex.trim()) {
        new import_obsidian3.Notice(tr("\u6CA1\u6709\u8BC6\u522B\u51FA\u5185\u5BB9", "Nothing was recognized"));
        return;
      }
      const item = await this.fitRecognizedFormula(layer, strokes, result.tex);
      while (current() && this.g) await new Promise((resolve) => window.setTimeout(resolve, 40));
      const present = new Set(doc.items);
      if (!current()) return;
      if (strokes.some((s2) => !present.has(s2))) {
        onInkChanged == null ? void 0 : onInkChanged();
        return;
      }
      accept(item, result);
    }).catch((e2) => {
      if (current()) new import_obsidian3.Notice(tr("\u516C\u5F0F\u8BC6\u522B\u5931\u8D25\uFF1A", "Formula recognition failed: ") + (e2 instanceof Error ? e2.message : String(e2)), 1e4);
    }).finally(() => {
      var _a2;
      this.pendingRecognitions--;
      (_a2 = this.lineBusy) == null ? void 0 : _a2.toggleClass("is-hidden", this.pendingRecognitions === 0);
      if (this.fLayer) this.layoutHmerButton();
    });
    return this.recognitionQueue;
  }
  async fitRecognizedFormula(layer, strokes, tex) {
    const box = inkBox(strokes);
    const minExtent = Math.max(1, strokes[0].size);
    box.x1 = Math.max(box.x1, box.x0 + minExtent);
    box.y1 = Math.max(box.y1, box.y0 + minExtent);
    const ready = await mathReady();
    const el = layer.createDiv({ cls: "pc-math pc-formula" });
    let per2;
    try {
      el.style.visibility = "hidden";
      el.style.fontSize = "100px";
      if (ready) {
        renderTex(el, tex);
        await (0, import_obsidian3.finishRenderMath)();
      } else el.createSpan({ cls: "pc-math-raw", text: tex });
      const r2 = el.getBoundingClientRect();
      per2 = { w: r2.width / 100 || tex.length * 0.5, h: r2.height / 100 || 1.2 };
    } finally {
      el.remove();
    }
    const fs = Math.max(0.01, round(fittedFont(box, per2), 2));
    return {
      type: "formula",
      id: uid(),
      size: 0,
      fill: null,
      tex,
      color: strokes[0].color,
      x: round(box.x0, 2),
      y: round(box.y0, 2),
      fontSize: fs,
      w: round(per2.w * fs, 2),
      h: round(per2.h * fs, 2)
    };
  }
  removeItem(old) {
    this.snapshot();
    this.doc.items = this.doc.items.filter((it) => it !== old);
    this.scheduleRender();
    this.requestSave();
  }
  /** Topmost formula at (x, y) within r. */
  formulaAt(x2, y2, r2) {
    for (let i2 = this.doc.items.length - 1; i2 >= 0; i2--) {
      const it = this.doc.items[i2];
      if (it.type === "formula" && hitItem(it, x2, y2, r2)) return it;
    }
    return null;
  }
  layer() {
    const cv = createEl("canvas");
    cv.width = this.bctx.canvas.width;
    cv.height = this.bctx.canvas.height;
    const c2 = cv.getContext("2d");
    this.applyT(c2);
    return c2;
  }
  renderBase() {
    var _a;
    if (!this.bctx) return;
    const c2 = this.bctx;
    const moving = this.moveDx !== 0 || this.moveDy !== 0;
    this.renderGL();
    this.layoutFormulas();
    this.applyPattern();
    if (!moving) this.moveLayers = null;
    else if (this.moveLayers || this.lastRenderMs >= SLOW_MS) {
      if (!this.moveLayers || this.moveLayers.scale !== this.scale || this.moveLayers.vx !== this.vx || this.moveLayers.vy !== this.vy) {
        const rest = this.layer(), selc = this.layer();
        this.drawItems(rest, (s2) => !s2, false);
        const dx = this.moveDx, dy = this.moveDy;
        this.moveDx = this.moveDy = 0;
        this.drawSelBox(selc, this.drawItems(selc, (s2) => s2, false), 0, 0);
        this.moveDx = dx;
        this.moveDy = dy;
        this.moveLayers = { rest: rest.canvas, sel: selc.canvas, scale: this.scale, vx: this.vx, vy: this.vy };
      }
      const L2 = this.moveLayers;
      this.clearCtx(c2);
      c2.drawImage(L2.rest, 0, 0);
      c2.drawImage(L2.sel, this.moveDx * this.scale * this.dpr, this.moveDy * this.scale * this.dpr);
      return;
    }
    const t0 = performance.now();
    this.clearCtx(c2);
    this.applyT(c2);
    this.drawSelBox(c2, this.drawItems(c2, () => true, moving), this.moveDx, this.moveDy);
    this.lastRenderMs = Math.max(this.lastRenderMs * 0.5, performance.now() - t0);
    window.requestAnimationFrame(() => {
      const d2 = performance.now() - t0 - 17;
      if (d2 > this.lastRenderMs) this.lastRenderMs = d2;
    });
    if (moving) return;
    if (this.lastRenderMs >= SLOW_MS) {
      const w2 = c2.canvas.width, h2 = c2.canvas.height;
      const cv = ((_a = this.snap) == null ? void 0 : _a.cv.width) === w2 && this.snap.cv.height === h2 ? this.snap.cv : Object.assign(createEl("canvas"), { width: w2, height: h2 });
      const sc = cv.getContext("2d");
      sc.clearRect(0, 0, w2, h2);
      sc.drawImage(c2.canvas, 0, 0);
      this.snap = { cv, scale: this.scale, vx: this.vx, vy: this.vy };
    } else this.snap = null;
  }
  selectionBBox() {
    let sel = null;
    for (const it of this.doc.items) {
      if (!this.selected.has(it.id)) continue;
      const b2 = itemBBox(it);
      sel = sel ? { x0: Math.min(sel.x0, b2.x0), y0: Math.min(sel.y0, b2.y0), x1: Math.max(sel.x1, b2.x1), y1: Math.max(sel.y1, b2.y1) } : { ...b2 };
    }
    return sel;
  }
  // ---------- history ----------
  snapshot() {
    this.undoStack.push(this.doc.items.slice());
    if (this.undoStack.length > 200) this.undoStack.shift();
    this.redoStack = [];
  }
  dropPendingLines(all) {
    let changed = false;
    for (const line of this.lines) {
      if (line.closed && (all || line.result && line.result.count < line.strokes.length)) {
        this.lines.delete(line);
        changed = true;
      }
    }
    if (changed) {
      this.snap = null;
      this.scheduleRender();
      this.requestSave();
    }
  }
  finishLineForHistory() {
    var _a, _b;
    this.dropPendingLines(true);
    const line = this.writingLine;
    if (!line) return;
    if (((_a = line.result) == null ? void 0 : _a.count) === line.strokes.length) this.endLine();
    else {
      this.lines.delete(line);
      this.writingLine = null;
      this.layoutLineGuide();
      window.clearTimeout(this.lineTimer);
      if (((_b = this.g) == null ? void 0 : _b.line) === line) this.cancelGesture();
      this.snap = null;
      this.scheduleRender();
    }
  }
  undo() {
    if (this.fEdit) this.finishEdit(true);
    this.interaction++;
    this.finishLineForHistory();
    const prev = this.undoStack.pop();
    if (!prev || this.broken !== null) return;
    this.snap = null;
    this.redoStack.push(this.doc.items);
    this.doc.items = prev;
    this.selected.clear();
    this.scheduleRender();
    this.requestSave();
  }
  redo() {
    if (this.fEdit) this.finishEdit(true);
    this.interaction++;
    if (this.redoStack.length) this.finishLineForHistory();
    else this.dropPendingLines(true);
    const next = this.redoStack.pop();
    if (!next || this.broken !== null) return;
    this.snap = null;
    this.undoStack.push(this.doc.items);
    this.doc.items = next;
    this.selected.clear();
    this.scheduleRender();
    this.requestSave();
  }
  mutateSelected(fn) {
    if (this.broken !== null) return;
    this.snapshot();
    this.doc.items = this.doc.items.map((it) => this.selected.has(it.id) ? fn(it) : it);
    this.scheduleRender();
    this.requestSave();
  }
  copySelected() {
    if (!this.selected.size) {
      new import_obsidian3.Notice(tr("\u5148\u9009\u4E2D\u8981\u590D\u5236\u7684\u5185\u5BB9", "Select something to copy first"));
      return;
    }
    clipboard = this.doc.items.filter((it) => this.selected.has(it.id)).map((it) => JSON.parse(JSON.stringify(it)));
    pasteCount = 0;
  }
  /** Paste the copied items, offset a little more each time; centred in the view when the originals are off screen. */
  paste() {
    if (!clipboard.length) {
      new import_obsidian3.Notice(tr("\u8FD8\u6CA1\u6709\u590D\u5236\u5185\u5BB9", "Nothing has been copied yet"));
      return;
    }
    if (this.broken !== null) return;
    let b2 = null;
    for (const it of clipboard) {
      const q = itemBBox(it);
      b2 = b2 ? { x0: Math.min(b2.x0, q.x0), y0: Math.min(b2.y0, q.y0), x1: Math.max(b2.x1, q.x1), y1: Math.max(b2.y1, q.y1) } : { ...q };
    }
    if (!b2) return;
    const vb = this.viewBBox();
    let dx, dy;
    if (intersects(b2, vb)) {
      pasteCount++;
      dx = dy = 24 / this.scale * pasteCount;
    } else {
      dx = (vb.x0 + vb.x1 - b2.x0 - b2.x1) / 2;
      dy = (vb.y0 + vb.y1 - b2.y0 - b2.y1) / 2;
    }
    this.snapshot();
    this.selected.clear();
    for (const it of clipboard) {
      const n2 = { ...translateItem(it, dx, dy), id: uid() };
      this.doc.items.push(n2);
      this.selected.add(n2.id);
    }
    this.scheduleRender();
    this.requestSave();
  }
  deleteSelected() {
    if (!this.selected.size || this.broken !== null) return;
    this.snapshot();
    this.doc.items = this.doc.items.filter((it) => !this.selected.has(it.id));
    this.selected.clear();
    this.scheduleRender();
    this.requestSave();
  }
  // ---------- input ----------
  newGesture(e2, kind) {
    const [x2, y2] = this.toWorld(e2);
    return { pid: e2.pointerId, pointerType: e2.pointerType, kind, sx: x2, sy: y2, cx: x2, cy: y2, lx: e2.clientX, ly: e2.clientY, t0: e2.timeStamp, events: 0, coalesced: 0, pmin: 1, pmax: 0 };
  }
  capture(id) {
    try {
      this.stage.setPointerCapture(id);
    } catch (e2) {
    }
  }
  pressure(e2) {
    if (e2.pointerType !== "pen") return 0.5;
    const p2 = Math.min(1, Math.max(0.02, e2.pressure || 0.02));
    return Math.pow(p2, this.plugin.settings.pressureGamma);
  }
  startTool(e2, tool) {
    var _a, _b;
    this.interaction++;
    let line = null;
    let tapTarget = null;
    const penFormula = tool === "formula" && e2.pointerType !== "mouse";
    if (penFormula && !this.plugin.settings.hmerEnabled) this.showDisabledHint();
    if (penFormula && this.plugin.settings.hmerEnabled) {
      const [x2, y2] = this.toWorld(e2);
      line = this.writingLine;
      if (line && !this.continuesLine(line, x2, y2)) {
        this.endLine();
        line = null;
      }
      if (!line) {
        tapTarget = this.formulaAt(x2, y2, 8 / this.scale);
        line = { file: this.file, strokes: [], id: uid(), revision: 0, closed: false, result: null, job: null };
        this.writingLine = line;
        this.lines.add(line);
      }
      window.clearTimeout(this.lineTimer);
      line.revision++;
      line.job = null;
      tool = "pen";
    } else {
      if (this.writingLine) this.endLine();
      this.dropPendingLines(false);
    }
    const st = this.plugin.settings;
    if (tool === "pen") {
      const g2 = this.newGesture(e2, "stroke");
      if (line) {
        g2.line = line;
        g2.lineInkBox = { x0: g2.sx, x1: g2.sx, y0: g2.sy, y1: g2.sy };
      }
      g2.hitId = tapTarget == null ? void 0 : tapTarget.id;
      const p2 = this.pressure(e2);
      g2.stroke = {
        type: "stroke",
        id: uid(),
        color: this.ink,
        size: this.size,
        fill: null,
        thinning: st.thinning,
        smoothing: st.smoothing,
        streamline: st.streamline,
        sim: e2.pointerType !== "pen",
        points: [[g2.sx, g2.sy, p2]]
      };
      g2.pmin = g2.pmax = p2;
      g2.lo = new LiveOutline({ size: this.size, thinning: st.thinning, smoothing: st.smoothing, streamline: st.streamline, sim: e2.pointerType !== "pen" });
      const m2 = /^(#[0-9a-fA-F]{6})([0-9a-fA-F]{2})$/.exec(this.ink);
      g2.rgb = m2 ? m2[1] : this.ink;
      g2.alpha = m2 ? parseInt(m2[2], 16) / 255 : 1;
      this.g = g2;
      if (line) this.layoutLineGuide();
      this.drawLiveStroke([]);
    } else if (tool === "eraser") {
      this.g = this.newGesture(e2, "erase");
      this.eraseAt(this.g.sx, this.g.sy);
    } else if (tool === "fill") {
      const [x2, y2] = this.toWorld(e2);
      this.bucket(x2, y2);
    } else if (tool === "formula") {
      const g2 = this.newGesture(e2, "formula");
      g2.hitId = (_a = this.formulaAt(g2.sx, g2.sy, 8 / this.scale)) == null ? void 0 : _a.id;
      this.g = g2;
    } else if (tool === "select") {
      const [x2, y2] = this.toWorld(e2);
      const sb = this.selectionBBox();
      if (sb && this.formulasOnlySelected() && Math.hypot(x2 - sb.x1, y2 - sb.y1) * this.scale <= _PenCanvasView.HANDLE) {
        const gb = this.selectionGeomBBox();
        const g2 = this.newGesture(e2, "scale");
        this.snapshot();
        g2.orig = this.doc.items;
        g2.anchor = [gb.x0, gb.y0, gb.x1, gb.y1];
        this.g = g2;
        return;
      }
      const r2 = 8 / this.scale;
      let hit = null;
      for (let i2 = this.doc.items.length - 1; i2 >= 0; i2--) {
        const it = this.doc.items[i2];
        if (!isFillOnly(it) && hitItem(it, x2, y2, r2)) {
          hit = it;
          break;
        }
      }
      if (!hit) for (let i2 = this.doc.items.length - 1; i2 >= 0; i2--) {
        const it = this.doc.items[i2];
        if (isFillOnly(it) && hitItem(it, x2, y2, 0)) {
          hit = it;
          break;
        }
      }
      if (hit && !this.selected.has(hit.id)) {
        if (!e2.shiftKey) this.selected.clear();
        this.selected.add(hit.id);
        this.scheduleRender();
      }
      const inSel = sb && x2 >= sb.x0 && x2 <= sb.x1 && y2 >= sb.y0 && y2 <= sb.y1;
      if (hit || inSel) {
        const g2 = this.newGesture(e2, "move");
        g2.hitId = hit == null ? void 0 : hit.id;
        g2.sel0 = (_b = this.selectionGeomBBox()) != null ? _b : void 0;
        this.buildSnap(g2, this.selected);
        this.g = g2;
      } else {
        if (!e2.shiftKey) this.selected.clear();
        this.scheduleRender();
        this.g = this.newGesture(e2, "box");
      }
    } else if (tool !== "hand") {
      const g2 = this.newGesture(e2, "shape");
      this.buildSnap(g2, null);
      g2.sx += this.snap1([g2.sx], g2.snapX).d;
      g2.sy += this.snap1([g2.sy], g2.snapY).d;
      g2.shape = { type: tool, id: uid(), color: this.ink, size: this.size, fill: null, x1: g2.sx, y1: g2.sy, x2: g2.sx, y2: g2.sy };
      this.g = g2;
    }
  }
  cancelGesture() {
    const g2 = this.g;
    this.g = null;
    if (!g2) return;
    if (g2.line) this.layoutLineGuide();
    if (g2.line && g2.line === this.writingLine && g2.line.strokes.length) this.armLineTimer(g2.line);
    if (g2.kind === "move") {
      this.moveDx = this.moveDy = 0;
      this.scheduleRender();
    }
    if (g2.kind === "scale" && g2.orig) {
      if (this.doc.items !== g2.orig) {
        this.doc.items = g2.orig;
        this.scheduleRender();
      }
      this.undoStack.pop();
    }
    if (g2.kind === "erase" && g2.snapped) this.requestSave();
    this.clearCtx(this.lctx);
  }
  commit(it) {
    this.snapshot();
    this.doc.items.push(it);
    this.snap = null;
    if (it.fill) this.renderBase();
    else {
      this.applyT(this.bctx);
      drawItem(this.bctx, it);
    }
    this.clearCtx(this.lctx);
    this.requestSave();
  }
  /**
   * OneNote-style sticky sizes while dragging a shape: rect/ellipse stick to 1:1 (and 4:3, 2:1 ...),
   * line/arrow stick to multiples of 45 degrees. Returns a label when stuck.
   */
  stickyShape(sh) {
    const w2 = sh.x2 - sh.x1, h2 = sh.y2 - sh.y1;
    const aw = Math.abs(w2), ah = Math.abs(h2);
    if (Math.max(aw, ah) * this.scale < 12) return null;
    if (sh.type === "rect" || sh.type === "ellipse") {
      if (!aw || !ah) return null;
      const ratios = [[1, "1:1"], [4 / 3, "4:3"], [3 / 4, "3:4"], [2, "2:1"], [1 / 2, "1:2"]];
      for (const [t2, name] of ratios) {
        const tol = 0.1;
        if (Math.abs(Math.log(aw / ah / t2)) < tol) {
          if (aw >= ah * t2) sh.y2 = sh.y1 + Math.sign(h2) * aw / t2;
          else sh.x2 = sh.x1 + Math.sign(w2) * ah * t2;
          return name;
        }
      }
      return null;
    }
    const len = Math.hypot(w2, h2);
    const ang = Math.atan2(h2, w2);
    const step = Math.PI / 4;
    const snapped = Math.round(ang / step) * step;
    if (Math.abs(ang - snapped) < 4 * Math.PI / 180) {
      sh.x2 = sh.x1 + Math.cos(snapped) * len;
      sh.y2 = sh.y1 + Math.sin(snapped) * len;
      return `${Math.round((snapped * 180 / Math.PI + 360) % 360)}\xB0`;
    }
    return null;
  }
  drawLabel(text, x2, y2) {
    const c2 = this.lctx;
    c2.save();
    c2.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    const sx = x2 * this.scale + this.vx + 12, sy = y2 * this.scale + this.vy + 12;
    c2.font = "12px sans-serif";
    const tw = c2.measureText(text).width;
    c2.fillStyle = "rgba(120,82,238,0.9)";
    c2.fillRect(sx - 4, sy - 12, tw + 8, 17);
    c2.fillStyle = "#fff";
    c2.fillText(text, sx, sy);
    c2.restore();
  }
  /** Paint bucket: fill the closed region under (x, y) with the current colour + opacity. */
  bucket(x2, y2) {
    const ink = this.ink;
    const items = this.doc.items;
    for (let i2 = items.length - 1; i2 >= 0; i2--) {
      const it = items[i2];
      if (isFillOnly(it) && hitItem(it, x2, y2, 0)) {
        this.replaceItem(it, this.withFillStyle({ ...it, color: ink, fill: ink }));
        return;
      }
    }
    let best = null, bestA = Infinity;
    for (const it of items) {
      const o2 = closedOutline(it);
      if (!o2 || !pointInPoly(x2, y2, o2)) continue;
      const a2 = polygonArea(o2);
      if (a2 < bestA) {
        best = it;
        bestA = a2;
      }
    }
    const res = bucketRegion(items, this.viewBBox(), this.scale, x2, y2, this.plugin.settings.fillGap);
    if (res.kind === "wall") return;
    if (res.kind === "open" || !res.rings.length) {
      if (best) this.replaceItem(best, this.withFillStyle({ ...best, fill: ink }));
      else new import_obsidian3.Notice(tr("\u8FD9\u91CC\u4E0D\u662F\u5C01\u95ED\u533A\u57DF\uFF08\u6216\u8005\u533A\u57DF\u8D85\u51FA\u4E86\u5F53\u524D\u5C4F\u5E55\uFF09", "This is not a closed area (or it extends past the screen)"));
      return;
    }
    if (best && res.rings.length === 1 && Math.abs(res.area - bestA) / bestA < 0.12) {
      this.replaceItem(best, this.withFillStyle({ ...best, fill: ink }));
      return;
    }
    const rings = res.rings.slice().sort((a2, b2) => polygonArea(b2) - polygonArea(a2));
    this.commit(this.withFillStyle({ type: "polygon", id: uid(), color: ink, size: 0, fill: ink, points: rings[0], ...rings.length > 1 ? { holes: rings.slice(1) } : {} }));
  }
  replaceItem(old, next) {
    this.snapshot();
    this.doc.items = this.doc.items.map((it) => it === old ? next : it);
    this.scheduleRender();
    this.requestSave();
  }
  selectionGeomBBox() {
    let sel = null;
    for (const it of this.doc.items) {
      if (!this.selected.has(it.id)) continue;
      const b2 = itemGeomBBox(it);
      sel = sel ? { x0: Math.min(sel.x0, b2.x0), y0: Math.min(sel.y0, b2.y0), x1: Math.max(sel.x1, b2.x1), y1: Math.max(sel.y1, b2.y1) } : { ...b2 };
    }
    return sel;
  }
  /** Snap targets: edges and centres of visible shapes (handwriting is ignored). */
  buildSnap(g2, exclude) {
    if (!this.plugin.settings.snap) return;
    const xs2 = [], ys2 = [];
    const vb = this.viewBBox();
    for (const it of this.doc.items) {
      if (it.type === "stroke" || (exclude == null ? void 0 : exclude.has(it.id))) continue;
      const b2 = itemGeomBBox(it);
      if (!intersects(b2, vb)) continue;
      xs2.push(b2.x0, (b2.x0 + b2.x1) / 2, b2.x1);
      ys2.push(b2.y0, (b2.y0 + b2.y1) / 2, b2.y1);
    }
    g2.snapX = xs2;
    g2.snapY = ys2;
  }
  snap1(vals, cands) {
    let best = Infinity, d2 = 0, at = null;
    if (!cands) return { d: d2, at };
    const tol = 6 / this.scale;
    for (const v2 of vals) for (const c2 of cands) {
      const e2 = Math.abs(c2 - v2);
      if (e2 < tol && e2 < best) {
        best = e2;
        d2 = c2 - v2;
        at = c2;
      }
    }
    return { d: d2, at };
  }
  drawGuides(gx, gy) {
    if (gx === null && gy === null) return;
    const c2 = this.lctx, vb = this.viewBBox();
    c2.save();
    c2.lineWidth = 1 / this.scale;
    c2.strokeStyle = "#7852ee";
    c2.setLineDash([4 / this.scale, 4 / this.scale]);
    c2.beginPath();
    if (gx !== null) {
      c2.moveTo(gx, vb.y0);
      c2.lineTo(gx, vb.y1);
    }
    if (gy !== null) {
      c2.moveTo(vb.x0, gy);
      c2.lineTo(vb.x1, gy);
    }
    c2.stroke();
    c2.restore();
  }
  drawLiveStroke(pred) {
    var _a, _b, _c;
    const g2 = this.g;
    if (!g2 || !g2.stroke) return;
    const s2 = g2.stroke;
    const c2 = this.lctx;
    const lo2 = g2.lo;
    if (lo2 && !s2.fill) {
      if (s2.points.length - lo2.rawFrozen > 160) lo2.advance(s2.points, s2.points.length - 32);
      if (lo2.ready) {
        const full = this.bakeLive(g2, lo2) || !g2.dirty;
        const t2 = lo2.tail(s2.points, pred);
        const L2 = lo2.L.slice(Math.max(0, ((_a = g2.bl) != null ? _a : 0) - 2)).concat(t2.L);
        const R2 = lo2.R.slice(Math.max(0, ((_b = g2.br) != null ? _b : 0) - 2)).concat(t2.R);
        const poly = L2.concat(t2.cap, R2.reverse());
        const k3 = this.dpr * this.scale, ox = this.dpr * this.vx, oy = this.dpr * this.vy;
        let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
        for (const q of poly) {
          if (q[0] < x0) x0 = q[0];
          if (q[0] > x1) x1 = q[0];
          if (q[1] < y0) y0 = q[1];
          if (q[1] > y1) y1 = q[1];
        }
        const cur = [Math.floor(x0 * k3 + ox) - 3, Math.floor(y0 * k3 + oy) - 3, Math.ceil(x1 * k3 + ox) + 3, Math.ceil(y1 * k3 + oy) + 3];
        const W2 = c2.canvas.width, H = c2.canvas.height, pd = g2.dirty;
        const rx0 = Math.max(0, full ? 0 : Math.min(cur[0], pd[0])), ry0 = Math.max(0, full ? 0 : Math.min(cur[1], pd[1]));
        const rx1 = Math.min(W2, full ? W2 : Math.max(cur[2], pd[2])), ry1 = Math.min(H, full ? H : Math.max(cur[3], pd[3]));
        g2.dirty = cur;
        if (rx1 <= rx0 || ry1 <= ry0) return;
        const rw = rx1 - rx0, rh = ry1 - ry0;
        c2.setTransform(1, 0, 0, 1, 0, 0);
        c2.clearRect(rx0, ry0, rw, rh);
        c2.drawImage(this.bakeCv, rx0, ry0, rw, rh, rx0, ry0, rw, rh);
        this.applyT(c2);
        c2.fillStyle = g2.rgb;
        c2.fill(smoothPath(poly, false));
        if (((_c = g2.alpha) != null ? _c : 1) < 1) {
          c2.save();
          c2.setTransform(1, 0, 0, 1, 0, 0);
          c2.beginPath();
          c2.rect(rx0, ry0, rw, rh);
          c2.clip();
          c2.globalCompositeOperation = "destination-in";
          c2.fillStyle = `rgba(0,0,0,${g2.alpha})`;
          c2.fillRect(rx0, ry0, rw, rh);
          c2.restore();
        }
        return;
      }
    }
    this.clearCtx(c2);
    this.applyT(c2);
    const pts = pred.length ? s2.points.concat(pred) : s2.points;
    if (s2.fill && pts.length > 2) {
      c2.beginPath();
      c2.moveTo(pts[0][0], pts[0][1]);
      for (let i2 = 1; i2 < pts.length; i2++) c2.lineTo(pts[i2][0], pts[i2][1]);
      c2.closePath();
      c2.fillStyle = s2.fill;
      c2.fill();
    }
    c2.fillStyle = s2.color;
    c2.fill(strokeOutlinePath(pts, s2));
  }
  /** Draw newly frozen outline pieces of the live stroke onto the bake canvas (opaque colour). */
  bakeLive(g2, lo2) {
    var _a, _b, _c;
    const cv = (_a = this.bakeCv) != null ? _a : this.bakeCv = createEl("canvas");
    const ctx = cv.getContext("2d");
    const W2 = this.live.width, H = this.live.height;
    const sig = `${W2}x${H}|${this.dpr}|${this.scale}|${this.vx}|${this.vy}`;
    if (g2.bakeSig !== sig) {
      if (cv.width !== W2 || cv.height !== H) {
        cv.width = W2;
        cv.height = H;
      }
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, W2, H);
      g2.bakeSig = sig;
      g2.bl = 0;
      g2.br = 0;
      g2.dirty = void 0;
    }
    const bl = (_b = g2.bl) != null ? _b : 0, br2 = (_c = g2.br) != null ? _c : 0;
    if (bl === lo2.L.length && br2 === lo2.R.length) return !g2.dirty;
    const first = bl === 0 && br2 === 0;
    let poly = lo2.L.slice(Math.max(0, bl - 2)).concat(lo2.R.slice(Math.max(0, br2 - 2)).reverse());
    if (first) poly = poly.concat(startCap(lo2.first, lo2.R[0]));
    this.applyT(ctx);
    ctx.fillStyle = g2.rgb;
    ctx.fill(smoothPath(poly, first));
    g2.bl = lo2.L.length;
    g2.br = lo2.R.length;
    return !g2.dirty;
  }
  eraseAt(x2, y2) {
    const g2 = this.g;
    const r2 = this.eraserSize() / 2 / this.scale;
    const items = this.doc.items;
    let next = null;
    const hits = items.filter((it) => hitItem(it, x2, y2, r2, true) || fillTouchesCircle(it, x2, y2, r2));
    if (hits.length) {
      const hit = new Set(hits);
      next = items.filter((it) => !hit.has(it));
    }
    if (next && g2) {
      if (!g2.snapped) {
        this.snapshot();
        g2.snapped = true;
      }
      this.doc.items = next;
      this.scheduleRender();
    }
    const c2 = this.lctx;
    this.clearCtx(c2);
    this.applyT(c2);
    c2.beginPath();
    c2.arc(x2, y2, r2, 0, Math.PI * 2);
    c2.lineWidth = 1 / this.scale;
    c2.strokeStyle = "#888";
    c2.stroke();
  }
  startPinch() {
    const [a2, b2] = [...this.touches.values()];
    this.pinch = { s0: this.scale, vx0: this.vx, vy0: this.vy, cx0: (a2.x + b2.x) / 2, cy0: (a2.y + b2.y) / 2, d0: Math.max(1, Math.hypot(a2.x - b2.x, a2.y - b2.y)) };
  }
  updatePinch() {
    var _a;
    const p2 = this.pinch;
    if (!p2 || this.touches.size < 2) return;
    const [a2, b2] = [...this.touches.values()];
    const r2 = (_a = this.rect) != null ? _a : this.stage.getBoundingClientRect();
    const cx = (a2.x + b2.x) / 2, cy = (a2.y + b2.y) / 2;
    const s2 = Math.min(8, Math.max(0.05, p2.s0 * Math.hypot(a2.x - b2.x, a2.y - b2.y) / p2.d0));
    const wx = (p2.cx0 - r2.left - p2.vx0) / p2.s0, wy = (p2.cy0 - r2.top - p2.vy0) / p2.s0;
    this.scale = s2;
    this.vx = cx - r2.left - wx * s2;
    this.vy = cy - r2.top - wy * s2;
    this.scheduleViewRender();
  }
  // ---------- diagnostics ----------
  showDiagnostics() {
    const proto = PointerEvent.prototype;
    const lines = [
      tr(
        `desynchronized\uFF1A\u8BF7\u6C42=${this.diag.desyncRequested}\uFF0CgetContextAttributes \u62A5\u544A=${String(this.diag.desyncGranted)}`,
        `desynchronized: requested=${this.diag.desyncRequested}, getContextAttributes reports=${String(this.diag.desyncGranted)}`
      ),
      tr(`WebGL \u586B\u5145\uFF1A${this.diag.glFill ? "\u5F00" : "\u5173/\u4E0D\u53EF\u7528"}`, `WebGL fills: ${this.diag.glFill ? "on" : "off / unavailable"}`),
      `MathJax: ${this.diag.math ? tr("\u5DF2\u52A0\u8F7D", "loaded") : tr("\u672A\u52A0\u8F7D", "not loaded")}`,
      `getCoalescedEvents: ${typeof proto.getCoalescedEvents === "function" ? tr("\u652F\u6301", "supported") : tr("\u4E0D\u652F\u6301", "not supported")}`,
      `getPredictedEvents: ${typeof proto.getPredictedEvents === "function" ? tr("\u652F\u6301", "supported") : tr("\u4E0D\u652F\u6301", "not supported")}`,
      tr(`\u89C1\u5230\u7684\u8F93\u5165\u7C7B\u578B\uFF1A${[...this.diag.types].join(", ") || "\uFF08\u8FD8\u6CA1\u6709\uFF09"}`, `Input types seen: ${[...this.diag.types].join(", ") || "(none yet)"}`),
      tr(`\u4E0A\u4E00\u7B14\uFF1A${this.diag.last || "\uFF08\u5148\u753B\u4E00\u7B14\u518D\u770B\uFF09"}`, `Last stroke: ${this.diag.last || "(draw a stroke first)"}`),
      tr("\u5706\u76D8\u6700\u8FD1\u7684\u6307\u9488\u4E8B\u4EF6\uFF1A", "Recent pointer events on the disc:"),
      ...this.hubEvents.length ? this.hubEvents.map((x2) => "  " + x2) : [tr("  \uFF08\u8FD8\u6CA1\u6709\uFF09", "  (none yet)")],
      `devicePixelRatio: ${window.devicePixelRatio}`,
      `Platform: ${["isDesktopApp", "isMobileApp", "isAndroidApp", "isIosApp", "isTablet", "isPhone"].filter((k3) => import_obsidian3.Platform[k3]).join(", ")}`
    ];
    const m2 = new import_obsidian3.Modal(this.app);
    m2.titleEl.setText(tr("\u624B\u5199\u8F93\u5165\u8BCA\u65AD", "Pen input diagnostics"));
    const pre = m2.contentEl.createEl("pre", { cls: "pc-diag" });
    pre.setText(lines.join("\n"));
    m2.contentEl.createEl("p", { text: tr("\u6CE8\u610F\uFF1Adesynchronized=true \u53EA\u8BF4\u660E\u6D4F\u89C8\u5668\u63A5\u53D7\u4E86\u8FD9\u4E2A\u63D0\u793A\uFF0C\u4E0D\u80FD\u8BC1\u660E\u771F\u7684\u8D70\u4E86\u524D\u7F13\u51B2\u6E32\u67D3\u3002\u771F\u5B9E\u5EF6\u8FDF\u8981\u7528\u9AD8\u901F\u6444\u50CF\uFF08\u5982\u624B\u673A\u6162\u52A8\u4F5C\uFF09\u5BF9\u6BD4\u3002", "Note: desynchronized=true only means the browser accepted the hint; it does not prove front-buffer rendering. Measure real latency with a slow-motion video.") });
    m2.open();
  }
};
// Hub: a round, draggable disc. Core = current tool; middle ring = 5 sector keys that fill the ring, two of
// them split in two by a slanted cut into parts of equal area; outer ring = two sliders (left half size, right half opacity;
// bottom = min, top = max). The "···" grips at the top and bottom drag the disc, a tap opens the settings
// menu. Radii in CSS px; keys span r0..r1, split at rm.
// Sizes are 1.1x the 0.19 disc (Rino asked for 10% larger).
_PenCanvasView.HUB = { R: 123, core: 33, r0: 38.5, r1: 89, slideR: 107 };
// tool to return to when a toggle key is tapped again
_PenCanvasView.TOGGLE_TOOLS = ["select", "eraser", "hand"];
/** The shape drawer: the shapes and the formula tool. */
_PenCanvasView.DRAWER = ["rect", "ellipse", "line", "arrow", "formula"];
/**
 * Both sliders sit on the outer ring beside the work zone (Rino: the helper side invites mis-touches):
 * size on the upper half (grows downwards), opacity on the lower half (grows upwards). They fill the work side
 * from just inside the grips to a gap in the middle. Angles are in the right-hand frame (0 = right, 90 = down)
 * as [value 0, value 1]; left-hand mode mirrors them with the keys.
 */
_PenCanvasView.SLIDERS = { size: [-97, -8], op: [97, 8] };
/** Edge of the helper zone in the right-hand frame: |angle| < WORK is the work side of the outer ring. */
_PenCanvasView.WORK = 108;
_PenCanvasView.ringTextSeq = 0;
/**
 * Grips on the helper side of the outer ring, one key wide, flush with the helper zone's top and bottom
 * edges (right-hand frame; the helper zone spans 108-252 deg). Top: drag handle. Bottom: settings ("···").
 */
_PenCanvasView.GRIPS = { top: [216, 252], bottom: [108, 144] };
/** Size of the formula resize handle in screen px. */
_PenCanvasView.HANDLE = 14;
var PenCanvasView = _PenCanvasView;
function drawFillIcon(c2, st, color) {
  c2.fillStyle = c2.strokeStyle = color;
  c2.lineWidth = 2.2;
  c2.lineCap = "butt";
  c2.save();
  c2.beginPath();
  c2.rect(2, 2, 36, 36);
  c2.clip();
  const line = (x0, y0, x1, y1) => {
    c2.beginPath();
    c2.moveTo(x0, y0);
    c2.lineTo(x1, y1);
    c2.stroke();
  };
  const dot = (x2, y2, r2) => {
    c2.beginPath();
    c2.arc(x2, y2, r2, 0, Math.PI * 2);
    c2.fill();
  };
  if (st === "solid") c2.fillRect(2, 2, 36, 36);
  else if (st === "hatch" || st === "cross") {
    for (let d2 = -40; d2 <= 80; d2 += 9) {
      line(d2, 40, d2 + 40, 0);
      if (st === "cross") line(d2, 0, d2 + 40, 40);
    }
  } else if (st === "dots") {
    for (let y2 = 6; y2 < 40; y2 += 9) for (let x2 = y2 / 9 % 2 ? 6 : 10.5; x2 < 40; x2 += 9) dot(x2, y2, 2.3);
  } else {
    let seed = 7;
    const rnd = () => {
      seed = seed * 16807 % 2147483647;
      return seed / 2147483647;
    };
    for (let i2 = 0; i2 < 34; i2++) dot(3 + rnd() * 34, 3 + rnd() * 34, 1 + rnd() * 1.2);
  }
  c2.restore();
}

// src/hmer/service.ts
var import_obsidian4 = require("obsidian");

// node_modules/onnxruntime-web/dist/ort.wasm.bundle.min.mjs
var import_meta = {};
var nr = Object.defineProperty;
var hs = Object.getOwnPropertyDescriptor;
var ws = Object.getOwnPropertyNames;
var bs = Object.prototype.hasOwnProperty;
var or = ((r2) => typeof require < "u" ? require : typeof Proxy < "u" ? new Proxy(r2, { get: (t2, a2) => (typeof require < "u" ? require : t2)[a2] }) : r2)(function(r2) {
  if (typeof require < "u") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + r2 + '" is not supported');
});
var M2 = (r2, t2, a2) => () => {
  if (a2) throw a2[0];
  try {
    return r2 && (t2 = r2(r2 = 0)), t2;
  } catch (u2) {
    throw a2 = [u2], u2;
  }
};
var pt = (r2, t2) => {
  for (var a2 in t2) nr(r2, a2, { get: t2[a2], enumerable: true });
};
var ys = (r2, t2, a2, u2) => {
  if (t2 && typeof t2 == "object" || typeof t2 == "function") for (let o2 of ws(t2)) !bs.call(r2, o2) && o2 !== a2 && nr(r2, o2, { get: () => t2[o2], enumerable: !(u2 = hs(t2, o2)) || u2.enumerable });
  return r2;
};
var ar = (r2) => ys(nr({}, "__esModule", { value: true }), r2);
var Qe;
var Le;
var gn;
var et;
var En;
var Tn;
var Sn;
var mt = M2(() => {
  "use strict";
  Qe = /* @__PURE__ */ new Map(), Le = [], gn = /* @__PURE__ */ new WeakMap(), et = (r2, t2, a2) => {
    if (t2 && typeof t2.init == "function" && typeof t2.createInferenceSessionHandler == "function") {
      let u2 = Qe.get(r2);
      if (u2 === void 0) Qe.set(r2, { backend: t2, priority: a2 });
      else {
        if (u2.priority > a2) return;
        if (u2.priority === a2 && u2.backend !== t2) throw new Error(`cannot register backend "${r2}" using priority ${a2}`);
      }
      if (a2 >= 0) {
        let o2 = Le.indexOf(r2);
        o2 !== -1 && Le.splice(o2, 1);
        for (let d2 = 0; d2 < Le.length; d2++) if (Qe.get(Le[d2]).priority <= a2) {
          Le.splice(d2, 0, r2);
          return;
        }
        Le.push(r2);
      }
      return;
    }
    throw new TypeError("not a valid backend");
  }, En = async (r2) => {
    let t2 = Qe.get(r2);
    if (!t2) return "backend not found.";
    if (t2.initialized) return t2.backend;
    if (t2.aborted) return t2.error;
    {
      let a2 = !!t2.initPromise;
      try {
        if (!a2) {
          let u2 = t2.backend, o2 = gn.get(u2);
          t2.initPromise = o2 ? o2.then(async () => u2.init(r2), async () => u2.init(r2)) : u2.init(r2), gn.set(u2, t2.initPromise);
        }
        return await t2.initPromise, t2.initialized = true, t2.backend;
      } catch (u2) {
        return a2 || (t2.error = `${u2}`, t2.aborted = true), t2.error;
      } finally {
        delete t2.initPromise;
      }
    }
  }, Tn = async (r2) => {
    let t2 = r2.executionProviders || [], a2 = t2.map((l2) => typeof l2 == "string" ? l2 : l2.name), u2 = a2.length === 0 ? Le : a2, o2, d2 = [], w2 = /* @__PURE__ */ new Set();
    for (let l2 of u2) {
      let m2 = await En(l2);
      typeof m2 == "string" ? d2.push({ name: l2, err: m2 }) : (o2 || (o2 = m2), o2 === m2 && w2.add(l2));
    }
    if (!o2) throw new Error(`no available backend found. ERR: ${d2.map((l2) => `[${l2.name}] ${l2.err}`).join(", ")}`);
    for (let { name: l2, err: m2 } of d2) a2.includes(l2) && console.warn(`removing requested execution provider "${l2}" from session options because it is not available: ${m2}`);
    let c2 = t2.filter((l2) => w2.has(typeof l2 == "string" ? l2 : l2.name));
    return [o2, new Proxy(r2, { get: (l2, m2) => m2 === "executionProviders" ? c2 : Reflect.get(l2, m2) })];
  }, Sn = async () => {
    let r2 = [];
    for (let a2 of Le) {
      if (typeof Qe.get(a2).backend.createLoraAdapterHandler != "function") continue;
      let u2 = await En(a2);
      if (typeof u2 != "string") return u2;
      r2.push({ name: a2, err: u2 });
    }
    let t2 = r2.length === 0 ? "" : ` ERR: ${r2.map((a2) => `[${a2.name}] ${a2.err}`).join(", ")}`;
    throw new Error(`no available backend supports LoRA adapters.${t2}`);
  };
});
var vn = M2(() => {
  "use strict";
  mt();
});
var An;
var On = M2(() => {
  "use strict";
  An = "1.31.1";
});
var In;
var K;
var sr = M2(() => {
  "use strict";
  On();
  In = "warning", K = { wasm: {}, webgl: {}, webgpu: {}, versions: { common: An }, set logLevel(r2) {
    if (r2 !== void 0) {
      if (typeof r2 != "string" || ["verbose", "info", "warning", "error", "fatal"].indexOf(r2) === -1) throw new Error(`Unsupported logging level: ${r2}`);
      In = r2;
    }
  }, get logLevel() {
    return In;
  } };
  Object.defineProperty(K, "logLevel", { enumerable: true });
});
var Y;
var Ln = M2(() => {
  "use strict";
  sr();
  Y = K;
});
var Bn;
var _n;
var de;
var le;
var De;
var Pe;
var ht = M2(() => {
  "use strict";
  sr();
  Bn = (r2, t2) => {
    (typeof K.trace > "u" ? !K.wasm.trace : !K.trace) || console.timeStamp(`${r2}::ORT::${t2}`);
  }, _n = (r2, t2) => {
    var _a;
    let a2 = ((_a = new Error().stack) == null ? void 0 : _a.split(/\r\n|\r|\n/g)) || [], u2 = false;
    for (let o2 = 0; o2 < a2.length; o2++) {
      if (u2 && !a2[o2].includes("TRACE_FUNC")) {
        let d2 = `FUNC_${r2}::${a2[o2].trim().split(" ")[1]}`;
        t2 && (d2 += `::${t2}`), Bn("CPU", d2);
        return;
      }
      a2[o2].includes("TRACE_FUNC") && (u2 = true);
    }
  }, de = (r2) => {
    (typeof K.trace > "u" ? !K.wasm.trace : !K.trace) || _n("BEGIN", r2);
  }, le = (r2) => {
    (typeof K.trace > "u" ? !K.wasm.trace : !K.trace) || _n("END", r2);
  }, De = (r2) => {
    (typeof K.trace > "u" ? !K.wasm.trace : !K.trace) || console.time(`ORT::${r2}`);
  }, Pe = (r2) => {
    (typeof K.trace > "u" ? !K.wasm.trace : !K.trace) || console.timeEnd(`ORT::${r2}`);
  };
});
var We;
var ir = M2(() => {
  "use strict";
  mt();
  ht();
  We = class r2 {
    constructor(t2, a2) {
      this.backend = t2, this.handler = a2;
    }
    static async create(t2) {
      if (de(), typeof t2 != "string" && !(t2 instanceof Uint8Array)) throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");
      let a2 = await Sn(), u2 = await a2.createLoraAdapterHandler(t2);
      return le(), new r2(a2, u2);
    }
    async release() {
      return this.handler.dispose();
    }
  };
});
var Dn;
var Pn;
var xn = M2(() => {
  "use strict";
  Dn = (r2, t2) => {
    let a2 = typeof document < "u" ? document.createElement("canvas") : new OffscreenCanvas(1, 1);
    a2.width = r2.dims[3], a2.height = r2.dims[2];
    let u2 = a2.getContext("2d");
    if (u2 != null) {
      let o2, d2;
      (t2 == null ? void 0 : t2.tensorLayout) !== void 0 && t2.tensorLayout === "NHWC" ? (o2 = r2.dims[2], d2 = r2.dims[3]) : (o2 = r2.dims[3], d2 = r2.dims[2]);
      let w2 = (t2 == null ? void 0 : t2.format) !== void 0 ? t2.format : "RGB", c2 = t2 == null ? void 0 : t2.norm, l2, m2;
      c2 === void 0 || c2.mean === void 0 ? l2 = [255, 255, 255, 255] : typeof c2.mean == "number" ? l2 = [c2.mean, c2.mean, c2.mean, c2.mean] : (l2 = [c2.mean[0], c2.mean[1], c2.mean[2], 0], c2.mean[3] !== void 0 && (l2[3] = c2.mean[3])), c2 === void 0 || c2.bias === void 0 ? m2 = [0, 0, 0, 0] : typeof c2.bias == "number" ? m2 = [c2.bias, c2.bias, c2.bias, c2.bias] : (m2 = [c2.bias[0], c2.bias[1], c2.bias[2], 0], c2.bias[3] !== void 0 && (m2[3] = c2.bias[3]));
      let h2 = d2 * o2, g2 = 0, y2 = h2, T2 = h2 * 2, S2 = -1;
      w2 === "RGBA" ? (g2 = 0, y2 = h2, T2 = h2 * 2, S2 = h2 * 3) : w2 === "RGB" ? (g2 = 0, y2 = h2, T2 = h2 * 2) : w2 === "RBG" && (g2 = 0, T2 = h2, y2 = h2 * 2);
      for (let U = 0; U < d2; U++) for (let $ = 0; $ < o2; $++) {
        let v2 = (r2.data[g2++] - m2[0]) * l2[0], O2 = (r2.data[y2++] - m2[1]) * l2[1], R2 = (r2.data[T2++] - m2[2]) * l2[2], C2 = S2 === -1 ? 255 : (r2.data[S2++] - m2[3]) * l2[3];
        u2.fillStyle = "rgba(" + v2 + "," + O2 + "," + R2 + "," + C2 + ")", u2.fillRect($, U, 1, 1);
      }
      if ("toDataURL" in a2) return a2.toDataURL();
      throw new Error("toDataURL is not supported");
    } else throw new Error("Can not access image data");
  }, Pn = (r2, t2) => {
    let a2 = typeof document < "u" ? document.createElement("canvas").getContext("2d") : new OffscreenCanvas(1, 1).getContext("2d"), u2;
    if (a2 != null) {
      let o2, d2, w2;
      (t2 == null ? void 0 : t2.tensorLayout) !== void 0 && t2.tensorLayout === "NHWC" ? (o2 = r2.dims[2], d2 = r2.dims[1], w2 = r2.dims[3]) : (o2 = r2.dims[3], d2 = r2.dims[2], w2 = r2.dims[1]);
      let c2 = t2 !== void 0 && t2.format !== void 0 ? t2.format : "RGB", l2 = t2 == null ? void 0 : t2.norm, m2, h2;
      l2 === void 0 || l2.mean === void 0 ? m2 = [255, 255, 255, 255] : typeof l2.mean == "number" ? m2 = [l2.mean, l2.mean, l2.mean, l2.mean] : (m2 = [l2.mean[0], l2.mean[1], l2.mean[2], 255], l2.mean[3] !== void 0 && (m2[3] = l2.mean[3])), l2 === void 0 || l2.bias === void 0 ? h2 = [0, 0, 0, 0] : typeof l2.bias == "number" ? h2 = [l2.bias, l2.bias, l2.bias, l2.bias] : (h2 = [l2.bias[0], l2.bias[1], l2.bias[2], 0], l2.bias[3] !== void 0 && (h2[3] = l2.bias[3]));
      let g2 = d2 * o2;
      if (t2 !== void 0 && (t2.format !== void 0 && w2 === 4 && t2.format !== "RGBA" || w2 === 3 && t2.format !== "RGB" && t2.format !== "BGR")) throw new Error("Tensor format doesn't match input tensor dims");
      let y2 = 4, T2 = 0, S2 = 1, U = 2, $ = 3, v2 = 0, O2 = g2, R2 = g2 * 2, C2 = -1;
      c2 === "RGBA" ? (v2 = 0, O2 = g2, R2 = g2 * 2, C2 = g2 * 3) : c2 === "RGB" ? (v2 = 0, O2 = g2, R2 = g2 * 2) : c2 === "RBG" && (v2 = 0, R2 = g2, O2 = g2 * 2), u2 = a2.createImageData(o2, d2);
      for (let G = 0; G < d2 * o2; T2 += y2, S2 += y2, U += y2, $ += y2, G++) u2.data[T2] = (r2.data[v2++] - h2[0]) * m2[0], u2.data[S2] = (r2.data[O2++] - h2[1]) * m2[1], u2.data[U] = (r2.data[R2++] - h2[2]) * m2[2], u2.data[$] = C2 === -1 ? 255 : (r2.data[C2++] - h2[3]) * m2[3];
    } else throw new Error("Can not access image data");
    return u2;
  };
});
var ur;
var Un;
var Cn;
var Mn;
var Rn;
var Nn;
var Fn = M2(() => {
  "use strict";
  wt();
  ur = (r2, t2) => {
    var _a, _b, _c;
    if (r2 === void 0) throw new Error("Image buffer must be defined");
    if (t2.height === void 0 || t2.width === void 0) throw new Error("Image height and width must be defined");
    if (t2.tensorLayout === "NHWC") throw new Error("NHWC Tensor layout is not supported yet");
    let { height: a2, width: u2 } = t2, o2 = (_a = t2.norm) != null ? _a : { mean: 255, bias: 0 }, d2, w2;
    typeof o2.mean == "number" ? d2 = [o2.mean, o2.mean, o2.mean, o2.mean] : d2 = [o2.mean[0], o2.mean[1], o2.mean[2], (_b = o2.mean[3]) != null ? _b : 255], typeof o2.bias == "number" ? w2 = [o2.bias, o2.bias, o2.bias, o2.bias] : w2 = [o2.bias[0], o2.bias[1], o2.bias[2], (_c = o2.bias[3]) != null ? _c : 0];
    let c2 = t2.format !== void 0 ? t2.format : "RGBA", l2 = t2.tensorFormat !== void 0 && t2.tensorFormat !== void 0 ? t2.tensorFormat : "RGB", m2 = a2 * u2, h2 = l2 === "RGBA" ? new Float32Array(m2 * 4) : new Float32Array(m2 * 3), g2 = 4, y2 = 0, T2 = 1, S2 = 2, U = 3, $ = 0, v2 = m2, O2 = m2 * 2, R2 = -1;
    c2 === "RGB" && (g2 = 3, y2 = 0, T2 = 1, S2 = 2, U = -1), l2 === "RGBA" ? R2 = m2 * 3 : l2 === "RBG" ? ($ = 0, O2 = m2, v2 = m2 * 2) : l2 === "BGR" && (O2 = 0, v2 = m2, $ = m2 * 2);
    for (let G = 0; G < m2; G++, y2 += g2, S2 += g2, T2 += g2, U += g2) h2[$++] = (r2[y2] + w2[0]) / d2[0], h2[v2++] = (r2[T2] + w2[1]) / d2[1], h2[O2++] = (r2[S2] + w2[2]) / d2[2], R2 !== -1 && U !== -1 && (h2[R2++] = (r2[U] + w2[3]) / d2[3]);
    return l2 === "RGBA" ? new re2("float32", h2, [1, 4, a2, u2]) : new re2("float32", h2, [1, 3, a2, u2]);
  }, Un = async (r2, t2) => {
    let a2 = typeof HTMLImageElement < "u" && r2 instanceof HTMLImageElement, u2 = typeof ImageData < "u" && r2 instanceof ImageData, o2 = typeof ImageBitmap < "u" && r2 instanceof ImageBitmap, d2 = typeof r2 == "string", w2, c2 = t2 != null ? t2 : {}, l2 = () => {
      if (typeof document < "u") return document.createElement("canvas");
      if (typeof OffscreenCanvas < "u") return new OffscreenCanvas(1, 1);
      throw new Error("Canvas is not supported");
    }, m2 = (h2) => typeof HTMLCanvasElement < "u" && h2 instanceof HTMLCanvasElement || h2 instanceof OffscreenCanvas ? h2.getContext("2d") : null;
    if (a2) {
      let h2 = l2();
      h2.width = r2.width, h2.height = r2.height;
      let g2 = m2(h2);
      if (g2 != null) {
        let y2 = r2.height, T2 = r2.width;
        if (t2 !== void 0 && t2.resizedHeight !== void 0 && t2.resizedWidth !== void 0 && (y2 = t2.resizedHeight, T2 = t2.resizedWidth), t2 !== void 0) {
          if (c2 = t2, t2.tensorFormat !== void 0) throw new Error("Image input config format must be RGBA for HTMLImageElement");
          c2.tensorFormat = "RGBA", c2.height = y2, c2.width = T2;
        } else c2.tensorFormat = "RGBA", c2.height = y2, c2.width = T2;
        g2.drawImage(r2, 0, 0), w2 = g2.getImageData(0, 0, T2, y2).data;
      } else throw new Error("Can not access image data");
    } else if (u2) {
      let h2, g2;
      if (t2 !== void 0 && t2.resizedWidth !== void 0 && t2.resizedHeight !== void 0 ? (h2 = t2.resizedHeight, g2 = t2.resizedWidth) : (h2 = r2.height, g2 = r2.width), t2 !== void 0 && (c2 = t2), c2.format = "RGBA", c2.height = h2, c2.width = g2, t2 !== void 0) {
        let y2 = l2();
        y2.width = g2, y2.height = h2;
        let T2 = m2(y2);
        if (T2 != null) T2.putImageData(r2, 0, 0), w2 = T2.getImageData(0, 0, g2, h2).data;
        else throw new Error("Can not access image data");
      } else w2 = r2.data;
    } else if (o2) {
      if (t2 === void 0) throw new Error("Please provide image config with format for Imagebitmap");
      let h2 = l2();
      h2.width = r2.width, h2.height = r2.height;
      let g2 = m2(h2);
      if (g2 != null) {
        let y2 = r2.height, T2 = r2.width;
        return g2.drawImage(r2, 0, 0, T2, y2), w2 = g2.getImageData(0, 0, T2, y2).data, c2.height = y2, c2.width = T2, ur(w2, c2);
      } else throw new Error("Can not access image data");
    } else {
      if (d2) return new Promise((h2, g2) => {
        let y2 = l2(), T2 = m2(y2);
        if (!r2 || !T2) return g2();
        let S2 = new Image();
        S2.crossOrigin = "Anonymous", S2.src = r2, S2.onload = () => {
          y2.width = S2.width, y2.height = S2.height, T2.drawImage(S2, 0, 0, y2.width, y2.height);
          let U = T2.getImageData(0, 0, y2.width, y2.height);
          c2.height = y2.height, c2.width = y2.width, h2(ur(U.data, c2));
        };
      });
      throw new Error("Input data provided is not supported - aborted tensor creation");
    }
    if (w2 !== void 0) return ur(w2, c2);
    throw new Error("Input data provided is not supported - aborted tensor creation");
  }, Cn = (r2, t2) => {
    let { width: a2, height: u2, download: o2, dispose: d2 } = t2, w2 = [1, u2, a2, 4];
    return new re2({ location: "texture", type: "float32", texture: r2, dims: w2, download: o2, dispose: d2 });
  }, Mn = (r2, t2) => {
    let { dataType: a2, dims: u2, download: o2, dispose: d2 } = t2;
    return new re2({ location: "gpu-buffer", type: a2 != null ? a2 : "float32", gpuBuffer: r2, dims: u2, download: o2, dispose: d2 });
  }, Rn = (r2, t2) => {
    let { dataType: a2, dims: u2, download: o2, dispose: d2 } = t2;
    return new re2({ location: "ml-tensor", type: a2 != null ? a2 : "float32", mlTensor: r2, dims: u2, download: o2, dispose: d2 });
  }, Nn = (r2, t2, a2) => new re2({ location: "cpu-pinned", type: r2, data: t2, dims: a2 != null ? a2 : [t2.length] });
});
var xe;
var tt;
var kn;
var Wn;
var Gn = M2(() => {
  "use strict";
  xe = /* @__PURE__ */ new Map([["float32", Float32Array], ["uint8", Uint8Array], ["int8", Int8Array], ["uint16", Uint16Array], ["int16", Int16Array], ["int32", Int32Array], ["bool", Uint8Array], ["float64", Float64Array], ["uint32", Uint32Array], ["int4", Uint8Array], ["uint4", Uint8Array]]), tt = /* @__PURE__ */ new Map([[Float32Array, "float32"], [Uint8Array, "uint8"], [Int8Array, "int8"], [Uint16Array, "uint16"], [Int16Array, "int16"], [Int32Array, "int32"], [Float64Array, "float64"], [Uint32Array, "uint32"]]), kn = false, Wn = () => {
    if (!kn) {
      kn = true;
      let r2 = typeof BigInt64Array < "u" && BigInt64Array.from, t2 = typeof BigUint64Array < "u" && BigUint64Array.from, a2 = globalThis.Float16Array, u2 = typeof a2 < "u" && a2.from;
      r2 && (xe.set("int64", BigInt64Array), tt.set(BigInt64Array, "int64")), t2 && (xe.set("uint64", BigUint64Array), tt.set(BigUint64Array, "uint64")), u2 ? (xe.set("float16", a2), tt.set(a2, "float16")) : xe.set("float16", Uint16Array);
    }
  };
});
var $n;
var Hn;
var zn = M2(() => {
  "use strict";
  wt();
  $n = (r2) => {
    let t2 = 1;
    for (let a2 = 0; a2 < r2.length; a2++) {
      let u2 = r2[a2];
      if (typeof u2 != "number" || !Number.isSafeInteger(u2)) throw new TypeError(`dims[${a2}] must be an integer, got: ${u2}`);
      if (u2 < 0) throw new RangeError(`dims[${a2}] must be a non-negative integer, got: ${u2}`);
      t2 *= u2;
    }
    return t2;
  }, Hn = (r2, t2) => {
    switch (r2.location) {
      case "cpu":
        return new re2(r2.type, r2.data, t2);
      case "cpu-pinned":
        return new re2({ location: "cpu-pinned", data: r2.data, type: r2.type, dims: t2 });
      case "texture":
        return new re2({ location: "texture", texture: r2.texture, type: r2.type, dims: t2 });
      case "gpu-buffer":
        return new re2({ location: "gpu-buffer", gpuBuffer: r2.gpuBuffer, type: r2.type, dims: t2 });
      case "ml-tensor":
        return new re2({ location: "ml-tensor", mlTensor: r2.mlTensor, type: r2.type, dims: t2 });
      default:
        throw new Error(`tensorReshape: tensor location ${r2.location} is not supported`);
    }
  };
});
var re2;
var wt = M2(() => {
  "use strict";
  xn();
  Fn();
  Gn();
  zn();
  re2 = class {
    constructor(t2, a2, u2) {
      Wn();
      let o2, d2;
      if (typeof t2 == "object" && "location" in t2) switch (this.dataLocation = t2.location, o2 = t2.type, d2 = t2.dims, t2.location) {
        case "cpu-pinned": {
          let c2 = xe.get(o2);
          if (!c2) throw new TypeError(`unsupported type "${o2}" to create tensor from pinned buffer`);
          if (!(t2.data instanceof c2)) throw new TypeError(`buffer should be of type ${c2.name}`);
          this.cpuData = t2.data;
          break;
        }
        case "texture": {
          if (o2 !== "float32") throw new TypeError(`unsupported type "${o2}" to create tensor from texture`);
          this.gpuTextureData = t2.texture, this.downloader = t2.download, this.disposer = t2.dispose;
          break;
        }
        case "gpu-buffer": {
          if (o2 !== "float32" && o2 !== "float16" && o2 !== "int32" && o2 !== "int64" && o2 !== "uint32" && o2 !== "uint8" && o2 !== "bool" && o2 !== "uint4" && o2 !== "int4") throw new TypeError(`unsupported type "${o2}" to create tensor from gpu buffer`);
          this.gpuBufferData = t2.gpuBuffer, this.downloader = t2.download, this.disposer = t2.dispose;
          break;
        }
        case "ml-tensor": {
          if (o2 !== "float32" && o2 !== "float16" && o2 !== "int32" && o2 !== "int64" && o2 !== "uint32" && o2 !== "uint64" && o2 !== "int8" && o2 !== "uint8" && o2 !== "bool" && o2 !== "uint4" && o2 !== "int4") throw new TypeError(`unsupported type "${o2}" to create tensor from MLTensor`);
          this.mlTensorData = t2.mlTensor, this.downloader = t2.download, this.disposer = t2.dispose;
          break;
        }
        default:
          throw new Error(`Tensor constructor: unsupported location '${this.dataLocation}'`);
      }
      else {
        let c2, l2;
        if (typeof t2 == "string") if (o2 = t2, l2 = u2, t2 === "string") {
          if (!Array.isArray(a2)) throw new TypeError("A string tensor's data must be a string array.");
          c2 = a2;
        } else {
          let m2 = xe.get(t2);
          if (m2 === void 0) throw new TypeError(`Unsupported tensor type: ${t2}.`);
          if (Array.isArray(a2)) {
            if (t2 === "float16" && m2 === Uint16Array || t2 === "uint4" || t2 === "int4") throw new TypeError(`Creating a ${t2} tensor from number array is not supported. Please use ${m2.name} as data.`);
            t2 === "uint64" || t2 === "int64" ? c2 = m2.from(a2, BigInt) : c2 = m2.from(a2);
          } else if (a2 instanceof m2) c2 = a2;
          else if (a2 instanceof Uint8ClampedArray) if (t2 === "uint8") c2 = Uint8Array.from(a2);
          else throw new TypeError("A Uint8ClampedArray tensor's data must be type of uint8");
          else if (t2 === "float16" && a2 instanceof Uint16Array && m2 !== Uint16Array) c2 = new globalThis.Float16Array(a2.buffer, a2.byteOffset, a2.length);
          else throw new TypeError(`A ${o2} tensor's data must be type of ${m2}`);
        }
        else if (l2 = a2, Array.isArray(t2)) {
          if (t2.length === 0) throw new TypeError("Tensor type cannot be inferred from an empty array.");
          let m2 = typeof t2[0];
          if (m2 === "string") o2 = "string", c2 = t2;
          else if (m2 === "boolean") o2 = "bool", c2 = Uint8Array.from(t2);
          else throw new TypeError(`Invalid element type of data array: ${m2}.`);
        } else if (t2 instanceof Uint8ClampedArray) o2 = "uint8", c2 = Uint8Array.from(t2);
        else {
          let m2 = tt.get(t2.constructor);
          if (m2 === void 0) throw new TypeError(`Unsupported type for tensor data: ${t2.constructor}.`);
          o2 = m2, c2 = t2;
        }
        if (l2 === void 0) l2 = [c2.length];
        else if (!Array.isArray(l2)) throw new TypeError("A tensor's dims must be a number array");
        d2 = l2, this.cpuData = c2, this.dataLocation = "cpu";
      }
      let w2 = $n(d2);
      if (this.cpuData && w2 !== this.cpuData.length && !((o2 === "uint4" || o2 === "int4") && Math.ceil(w2 / 2) === this.cpuData.length)) throw new Error(`Tensor's size(${w2}) does not match data length(${this.cpuData.length}).`);
      this.type = o2, this.dims = d2, this.size = w2;
    }
    static async fromImage(t2, a2) {
      return Un(t2, a2);
    }
    static fromTexture(t2, a2) {
      return Cn(t2, a2);
    }
    static fromGpuBuffer(t2, a2) {
      return Mn(t2, a2);
    }
    static fromMLTensor(t2, a2) {
      return Rn(t2, a2);
    }
    static fromPinnedBuffer(t2, a2, u2) {
      return Nn(t2, a2, u2);
    }
    toDataURL(t2) {
      return Dn(this, t2);
    }
    toImageData(t2) {
      return Pn(this, t2);
    }
    get data() {
      if (this.ensureValid(), !this.cpuData) throw new Error("The data is not on CPU. Use `getData()` to download GPU data to CPU, or use `texture` or `gpuBuffer` property to access the GPU data directly.");
      return this.cpuData;
    }
    get location() {
      return this.dataLocation;
    }
    get texture() {
      if (this.ensureValid(), !this.gpuTextureData) throw new Error("The data is not stored as a WebGL texture.");
      return this.gpuTextureData;
    }
    get gpuBuffer() {
      if (this.ensureValid(), !this.gpuBufferData) throw new Error("The data is not stored as a WebGPU buffer.");
      return this.gpuBufferData;
    }
    get mlTensor() {
      if (this.ensureValid(), !this.mlTensorData) throw new Error("The data is not stored as a WebNN MLTensor.");
      return this.mlTensorData;
    }
    async getData(t2) {
      switch (this.ensureValid(), this.dataLocation) {
        case "cpu":
        case "cpu-pinned":
          return this.data;
        case "texture":
        case "gpu-buffer":
        case "ml-tensor": {
          if (!this.downloader) throw new Error("The current tensor is not created with a specified data downloader.");
          if (this.isDownloading) throw new Error("The current tensor is being downloaded.");
          try {
            this.isDownloading = true;
            let a2 = await this.downloader();
            return this.downloader = void 0, this.dataLocation = "cpu", this.cpuData = a2, t2 && this.disposer && (this.disposer(), this.disposer = void 0), a2;
          } finally {
            this.isDownloading = false;
          }
        }
        default:
          throw new Error(`cannot get data from location: ${this.dataLocation}`);
      }
    }
    dispose() {
      if (this.isDownloading) throw new Error("The current tensor is being downloaded.");
      this.disposer && (this.disposer(), this.disposer = void 0), this.cpuData = void 0, this.gpuTextureData = void 0, this.gpuBufferData = void 0, this.mlTensorData = void 0, this.downloader = void 0, this.isDownloading = void 0, this.dataLocation = "none";
    }
    ensureValid() {
      if (this.dataLocation === "none") throw new Error("The tensor is disposed.");
    }
    reshape(t2) {
      if (this.ensureValid(), this.downloader || this.disposer) throw new Error("Cannot reshape a tensor that owns GPU resource.");
      return Hn(this, t2);
    }
  };
});
var pe;
var fr = M2(() => {
  "use strict";
  wt();
  pe = re2;
});
var bt;
var jn = M2(() => {
  "use strict";
  mt();
  ir();
  fr();
  ht();
  bt = class r2 {
    constructor(t2, a2) {
      this.handler = t2, this.backend = a2;
    }
    async run(t2, a2, u2) {
      de(), De("InferenceSession.run");
      let o2 = {}, d2 = {};
      if (typeof t2 != "object" || t2 === null || t2 instanceof pe || Array.isArray(t2)) throw new TypeError("'feeds' must be an object that use input names as keys and OnnxValue as corresponding values.");
      let w2 = true;
      if (typeof a2 == "object") {
        if (a2 === null) throw new TypeError("Unexpected argument[1]: cannot be null.");
        if (a2 instanceof pe) throw new TypeError("'fetches' cannot be a Tensor");
        if (Array.isArray(a2)) {
          if (a2.length === 0) throw new TypeError("'fetches' cannot be an empty array.");
          w2 = false;
          for (let h2 of a2) {
            if (typeof h2 != "string") throw new TypeError("'fetches' must be a string array or an object.");
            if (this.outputNames.indexOf(h2) === -1) throw new RangeError(`'fetches' contains invalid output name: ${h2}.`);
            o2[h2] = null;
          }
          if (typeof u2 == "object" && u2 !== null) d2 = u2;
          else if (typeof u2 < "u") throw new TypeError("'options' must be an object.");
        } else {
          let h2 = false, g2 = Object.getOwnPropertyNames(a2);
          for (let y2 of this.outputNames) if (g2.indexOf(y2) !== -1) {
            let T2 = a2[y2];
            (T2 === null || T2 instanceof pe) && (h2 = true, w2 = false, o2[y2] = T2);
          }
          if (h2) {
            if (typeof u2 == "object" && u2 !== null) d2 = u2;
            else if (typeof u2 < "u") throw new TypeError("'options' must be an object.");
          } else d2 = a2;
        }
      } else if (typeof a2 < "u") throw new TypeError("Unexpected argument[1]: must be 'fetches' or 'options'.");
      for (let h2 of this.inputNames) if (typeof t2[h2] > "u") throw new Error(`input '${h2}' is missing in 'feeds'.`);
      if (w2) for (let h2 of this.outputNames) o2[h2] = null;
      let c2;
      if (d2.activeLoraAdapters !== void 0) {
        if (!Array.isArray(d2.activeLoraAdapters)) throw new TypeError("'activeLoraAdapters' must be an array.");
        c2 = d2.activeLoraAdapters.map((h2) => {
          if (!(h2 instanceof We)) throw new TypeError("'activeLoraAdapters' must be an array of LoraAdapter objects.");
          if (h2.backend !== this.backend) throw new Error("LoRA adapter was created by a different backend than the session.");
          return h2.handler;
        });
      }
      let l2 = await this.handler.run(t2, o2, d2, c2), m2 = {};
      for (let h2 in l2) if (Object.hasOwnProperty.call(l2, h2)) {
        let g2 = l2[h2];
        g2 instanceof pe ? m2[h2] = g2 : m2[h2] = new pe(g2.type, g2.data, g2.dims);
      }
      return Pe("InferenceSession.run"), le(), m2;
    }
    async release() {
      return this.handler.dispose();
    }
    static async create(t2, a2, u2, o2) {
      de(), De("InferenceSession.create");
      let d2, w2 = {};
      if (typeof t2 == "string") {
        if (d2 = t2, typeof a2 == "object" && a2 !== null) w2 = a2;
        else if (typeof a2 < "u") throw new TypeError("'options' must be an object.");
      } else if (t2 instanceof Uint8Array) {
        if (d2 = t2, typeof a2 == "object" && a2 !== null) w2 = a2;
        else if (typeof a2 < "u") throw new TypeError("'options' must be an object.");
      } else if (t2 instanceof ArrayBuffer || typeof SharedArrayBuffer < "u" && t2 instanceof SharedArrayBuffer) {
        let h2 = t2, g2 = 0, y2 = t2.byteLength;
        if (typeof a2 == "object" && a2 !== null) w2 = a2;
        else if (typeof a2 == "number") {
          if (g2 = a2, !Number.isSafeInteger(g2)) throw new RangeError("'byteOffset' must be an integer.");
          if (g2 < 0 || g2 >= h2.byteLength) throw new RangeError(`'byteOffset' is out of range [0, ${h2.byteLength}).`);
          if (y2 = t2.byteLength - g2, typeof u2 == "number") {
            if (y2 = u2, !Number.isSafeInteger(y2)) throw new RangeError("'byteLength' must be an integer.");
            if (y2 <= 0 || g2 + y2 > h2.byteLength) throw new RangeError(`'byteLength' is out of range (0, ${h2.byteLength - g2}].`);
            if (typeof o2 == "object" && o2 !== null) w2 = o2;
            else if (typeof o2 < "u") throw new TypeError("'options' must be an object.");
          } else if (typeof u2 < "u") throw new TypeError("'byteLength' must be a number.");
        } else if (typeof a2 < "u") throw new TypeError("'options' must be an object.");
        d2 = new Uint8Array(h2, g2, y2);
      } else throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");
      let [c2, l2] = await Tn(w2), m2 = await c2.createInferenceSessionHandler(d2, l2);
      return Pe("InferenceSession.create"), le(), new r2(m2, c2);
    }
    startProfiling() {
      this.handler.startProfiling();
    }
    endProfiling() {
      this.handler.endProfiling();
    }
    get inputNames() {
      return this.handler.inputNames;
    }
    get outputNames() {
      return this.handler.outputNames;
    }
    get inputMetadata() {
      return this.handler.inputMetadata;
    }
    get outputMetadata() {
      return this.handler.outputMetadata;
    }
  };
});
var gs;
var Vn = M2(() => {
  "use strict";
  jn();
  gs = bt;
});
var Es;
var Yn = M2(() => {
  "use strict";
  ir();
  Es = We;
});
var qn = M2(() => {
  "use strict";
});
var Jn = M2(() => {
  "use strict";
});
var Zn = M2(() => {
  "use strict";
});
var Xn = M2(() => {
  "use strict";
});
var cr = {};
pt(cr, { InferenceSession: () => gs, LoraAdapter: () => Es, TRACE: () => Bn, TRACE_EVENT_BEGIN: () => De, TRACE_EVENT_END: () => Pe, TRACE_FUNC_BEGIN: () => de, TRACE_FUNC_END: () => le, Tensor: () => pe, env: () => Y, registerBackend: () => et });
var Te = M2(() => {
  "use strict";
  vn();
  Ln();
  Vn();
  Yn();
  fr();
  qn();
  Jn();
  ht();
  Zn();
  Xn();
});
var yt = M2(() => {
  "use strict";
});
var to = {};
pt(to, { default: () => Ts });
var Qn;
var eo;
var Ts;
var ro = M2(() => {
  "use strict";
  var _a;
  dr();
  Ue();
  gt();
  Qn = "ort-wasm-proxy-worker", eo = ((_a = globalThis.self) == null ? void 0 : _a.name) === Qn;
  eo && (self.onmessage = (r2) => {
    let { type: t2, in: a2 } = r2.data;
    try {
      switch (t2) {
        case "init-wasm":
          Et(a2.wasm).then(() => {
            Tt(a2).then(() => {
              postMessage({ type: t2 });
            }, (u2) => {
              postMessage({ type: t2, err: u2 });
            });
          }, (u2) => {
            postMessage({ type: t2, err: u2 });
          });
          break;
        case "init-ep": {
          let { epName: u2, env: o2 } = a2;
          St(o2, u2).then(() => {
            postMessage({ type: t2 });
          }, (d2) => {
            postMessage({ type: t2, err: d2 });
          });
          break;
        }
        case "copy-from": {
          let { buffer: u2 } = a2, o2 = rt(u2);
          postMessage({ type: t2, out: o2 });
          break;
        }
        case "create": {
          let { model: u2, options: o2 } = a2;
          vt(u2, o2).then((d2) => {
            postMessage({ type: t2, out: d2 });
          }, (d2) => {
            postMessage({ type: t2, err: d2 });
          });
          break;
        }
        case "release":
          At(a2), postMessage({ type: t2 });
          break;
        case "run": {
          let { sessionId: u2, inputIndices: o2, inputs: d2, outputIndices: w2, options: c2 } = a2;
          Ot(u2, o2, d2, w2, new Array(w2.length).fill(null), c2).then((l2) => {
            l2.some((m2) => m2[3] !== "cpu") ? postMessage({ type: t2, err: "Proxy does not support non-cpu tensor location." }) : postMessage({ type: t2, out: l2 }, Lt([...d2, ...l2]));
          }, (l2) => {
            postMessage({ type: t2, err: l2 });
          });
          break;
        }
        case "end-profiling":
          It(a2), postMessage({ type: t2 });
          break;
        default:
      }
    } catch (u2) {
      postMessage({ type: t2, err: u2 });
    }
  });
  Ts = eo ? null : (r2) => new Worker(r2 != null ? r2 : se, { type: "module", name: Qn });
});
var oo = {};
pt(oo, { default: () => Ss });
async function no(r2 = {}) {
  var _a2, _b, _c;
  var t2 = r2, a2 = !!globalThis.window, u2 = !!globalThis.WorkerGlobalScope, o2 = u2 && ((_a2 = self.name) == null ? void 0 : _a2.startsWith("em-pthread"));
  t2.mountExternalData = (e2, n2) => {
    e2.startsWith("./") && (e2 = e2.substring(2)), (t2.$b || (t2.$b = /* @__PURE__ */ new Map())).set(e2, n2);
  }, t2.unmountExternalData = () => {
    delete t2.$b, delete t2.uc, delete t2.tc, delete t2.vc;
  }, (_b = globalThis.SharedArrayBuffer) != null ? _b : new WebAssembly.Memory({ initial: 0, maximum: 0, shared: true }).buffer.constructor;
  var d2, w2, c2 = (e2, n2) => {
    throw n2;
  }, l2 = import_meta.url, m2 = "";
  if (a2 || u2) {
    try {
      m2 = new URL(".", l2).href;
    } catch (e2) {
    }
    u2 && (w2 = (e2) => {
      var n2 = new XMLHttpRequest();
      return n2.open("GET", e2, false), n2.responseType = "arraybuffer", n2.send(null), new Uint8Array(n2.response);
    }), d2 = async (e2) => {
      if (G(e2)) return new Promise((i2, s2) => {
        var f2 = new XMLHttpRequest();
        f2.open("GET", e2, true), f2.responseType = "arraybuffer", f2.onload = () => {
          f2.status == 200 || f2.status == 0 && f2.response ? i2(f2.response) : s2(f2.status);
        }, f2.onerror = s2, f2.send(null);
      });
      var n2 = await fetch(e2, { credentials: "same-origin" });
      if (n2.ok) return n2.arrayBuffer();
      throw Error(n2.status + " : " + n2.url);
    };
  }
  var h2, g2, y2, T2, S2, U, $ = console.log.bind(console), v2 = console.error.bind(console), O2 = $, R2 = v2, C2 = false, G = (e2) => e2.startsWith("file://");
  function b2() {
    Oe.buffer != H.buffer && ne2();
  }
  if (o2) {
    let e2 = function(n2) {
      try {
        var i2 = n2.data, s2 = i2.Yb;
        if (s2 === "load") {
          let f2 = [];
          self.onmessage = (p2) => f2.push(p2), U = () => {
            postMessage({ Yb: "loaded" });
            for (let p2 of f2) e2(p2);
            self.onmessage = e2;
          };
          for (let p2 of i2.ic) t2[p2] && !t2[p2].proxy || (t2[p2] = (...E2) => {
            postMessage({ Yb: "callHandler", hc: p2, args: E2 });
          }, p2 == "print" && (O2 = t2[p2]), p2 == "printErr" && (R2 = t2[p2]));
          Oe = i2.nc, ne2(), g2 = i2.oc, q(), lt();
        } else if (s2 === "run") {
          (function(f2) {
            var p2 = (b2(), J)[f2 + 52 >>> 2 >>> 0];
            f2 = (b2(), J)[f2 + 56 >>> 2 >>> 0], pn(p2, p2 - f2), _2(p2);
          })(i2.Xb), Kt(i2.Xb, 0, 0, 1, 0, 0), Tr(), Vt(i2.Xb), Q || (Q = true);
          try {
            $o(i2.lc, i2.bc);
          } catch (f2) {
            if (f2 != "unwind") throw f2;
          }
        } else i2.target !== "setimmediate" && (s2 === "checkMailbox" ? Q && ut() : s2 && (R2(`worker: received unknown command ${s2}`), R2(i2)));
      } catch (f2) {
        throw un(), f2;
      }
    };
    var $s = e2, Q = false;
    self.onunhandledrejection = (n2) => {
      throw n2.reason || n2;
    }, self.onmessage = e2;
  }
  var H, ue, he, I2, J, Re, z, j2, Ne, L2 = false;
  function ne2() {
    var e2 = Oe.buffer;
    t2.HEAP8 = H = new Int8Array(e2), he = new Int16Array(e2), t2.HEAPU8 = ue = new Uint8Array(e2), new Uint16Array(e2), t2.HEAP32 = I2 = new Int32Array(e2), t2.HEAPU32 = J = new Uint32Array(e2), Re = new Float32Array(e2), z = new Float64Array(e2), j2 = new BigInt64Array(e2), new BigUint64Array(e2);
  }
  function Je() {
    L2 = true, o2 ? U() : Ie.Wa();
  }
  function oe(e2) {
    throw R2(e2 = "Aborted(" + e2 + ")"), C2 = true, e2 = new WebAssembly.RuntimeError(e2 + ". Build with -sASSERTIONS for more info."), S2 == null ? void 0 : S2(e2), e2;
  }
  function we() {
    return { a: { V: Ia, f: Ho, v: zo, e: jo, k: Vo, g: Yo, L: qo, b: Jo, G: Zo, ua: Br, j: Xo, N: Pr, La: xr, qa: Ur, sa: Cr, Ma: Mr, Ja: Rr, Ca: Nr, Ia: Fr, $: kr, ra: Wr, oa: Gr, Ka: $r, pa: Hr, Ra: Ko, Fa: Qo, ma: ta, va: ra, ja: na, X: oa, Ea: Vt, Oa: aa, za: sa, Aa: ia, Ba: ua, xa: Yr, ya: qr, ka: Jr, Ta: ca, Qa: pa, M: ma, Y: ha, Pa: da, F: wa, Na: ba, na: ya, u: fa, H: ga, T: ct, la: Ta, da: Ea, Va: Sa, Ga: Kr, Ha: Qr, ta: V, I: en, wa: tn, _: rn, Da: nn, Z: on, aa: cs, O: as, ba: fs, P: os, w: Ya, d: Da, m: Ba, n: La, q: Ga, ca: ts, E: es, o: Ca, Q: rs, C: ss, J: Qa, ea: Ka, W: xa, z: $a, ga: Ja, R: Xa, ha: qa, y: ja, D: ns, c: _a, r: Ua, i: Pa, Ua: ds, l: Ra, p: Na, s: Ma, t: Fa, x: Ha, S: Va, A: is, K: za, B: us, ia: Wa, U: ka, fa: Za, h: Aa, a: Oe, Sa: ye } };
  }
  async function q() {
    function e2(s2, f2) {
      return Ie = s2.exports, Ie = (function() {
        var p2 = Ie, E2 = (B) => () => B() >>> 0, A2 = (B) => (N2) => B(N2) >>> 0;
        return (p2 = Object.assign({}, p2)).Bb = E2(p2.Bb), p2.Db = A2(p2.Db), p2.Rb = A2(p2.Rb), p2.Sb = E2(p2.Sb), p2.Wb = A2(p2.Wb), p2;
      })(), Ze.push(Ie.Eb), s2 = Ie, t2._OrtInit = s2.Xa, t2._OrtGetLastError = s2.Ya, t2._OrtCreateSessionOptions = s2.Za, t2._OrtAppendExecutionProvider = s2._a, t2._OrtGetEpDevices = s2.$a, t2._OrtEpDevice_EpName = s2.ab, t2._OrtAppendExecutionProviderV2 = s2.bb, t2._OrtAddFreeDimensionOverride = s2.cb, t2._OrtAddSessionConfigEntry = s2.db, t2._OrtReleaseSessionOptions = s2.eb, t2._OrtCreateSession = s2.fb, t2._OrtReleaseSession = s2.gb, t2._OrtGetInputOutputCount = s2.hb, t2._OrtGetInputOutputMetadata = s2.ib, t2._OrtFree = s2.jb, t2._OrtCreateTensor = s2.kb, t2._OrtGetTensorData = s2.lb, t2._OrtReleaseTensor = s2.mb, t2._OrtCreateLoraAdapter = s2.nb, t2._OrtReleaseLoraAdapter = s2.ob, t2._OrtCreateRunOptions = s2.pb, t2._OrtAddRunConfigEntry = s2.qb, t2._OrtRunOptionsAddActiveLoraAdapter = s2.rb, t2._OrtReleaseRunOptions = s2.sb, t2._OrtCreateBinding = s2.tb, t2._OrtBindInput = s2.ub, t2._OrtBindOutput = s2.vb, t2._OrtClearBoundOutputs = s2.wb, t2._OrtReleaseBinding = s2.xb, t2._OrtRunWithBinding = s2.yb, t2._OrtRun = s2.zb, t2._OrtEndProfiling = s2.Ab, dt = s2.Bb, an = t2._free = s2.Cb, sn = t2._malloc = s2.Db, Kt = s2.Gb, un = s2.Hb, fn = s2.Ib, cn = s2.Jb, Qt = s2.Kb, dn = s2.Lb, ln = s2.Mb, P2 = s2.Nb, Ke = s2.Ob, pn = s2.Pb, _2 = s2.Qb, er = s2.Rb, D2 = s2.Sb, mn = s2.Tb, tr2 = s2.Ub, hn = s2.Vb, wn = s2.Wb, bn = s2.Fb, g2 = f2, Ie;
    }
    var n2, i2 = we();
    return t2.instantiateWasm ? new Promise((s2) => {
      t2.instantiateWasm(i2, (f2, p2) => {
        s2(e2(f2, p2));
      });
    }) : o2 ? e2(new WebAssembly.Instance(g2, we()), g2) : (Ne != null ? Ne : Ne = t2.locateFile ? t2.locateFile ? t2.locateFile("ort-wasm-simd-threaded.wasm", m2) : m2 + "ort-wasm-simd-threaded.wasm" : new URL("ort-wasm-simd-threaded.wasm", import_meta.url).href, n2 = await (async function(s2) {
      var f2 = Ne;
      if (!h2 && !G(f2)) try {
        var p2 = fetch(f2, { credentials: "same-origin" });
        return await WebAssembly.instantiateStreaming(p2, s2);
      } catch (E2) {
        R2(`wasm streaming compile failed: ${E2}`), R2("falling back to ArrayBuffer instantiation");
      }
      return (async function(E2, A2) {
        try {
          var B = await (async function(N2) {
            if (!h2) try {
              var te2 = await d2(N2);
              return new Uint8Array(te2);
            } catch (e3) {
            }
            if (N2 == Ne && h2) N2 = new Uint8Array(h2);
            else {
              if (!w2) throw "both async and sync fetching of the wasm failed";
              N2 = w2(N2);
            }
            return N2;
          })(E2);
          return await WebAssembly.instantiate(B, A2);
        } catch (N2) {
          R2(`failed to asynchronously prepare wasm: ${N2}`), oe(N2);
        }
      })(f2, s2);
    })(i2), e2(n2.instance, n2.module));
  }
  class X {
    constructor(n2) {
      __publicField(this, "name", "ExitStatus");
      this.message = `Program terminated with exit(${n2})`, this.status = n2;
    }
  }
  var Gt = (e2) => {
    e2.terminate(), e2.onmessage = () => {
    };
  }, Fe = [], be = 0, ve = null, at = (e2) => {
    ee2.length == 0 && (vr(), Sr(ee2[0]));
    var n2 = ee2.pop();
    if (!n2) return 6;
    me.push(n2), Ae[e2.Xb] = n2, n2.Xb = e2.Xb;
    var i2 = { Yb: "run", lc: e2.kc, bc: e2.bc, Xb: e2.Xb };
    return n2.postMessage(i2, e2.fc), 0;
  }, ae = 0, F2 = (e2, n2, ...i2) => {
    var s2, f2 = 16 * i2.length, p2 = D2(), E2 = er(f2), A2 = E2 >>> 3;
    for (s2 of i2) typeof s2 == "bigint" ? ((b2(), j2)[A2++ >>> 0] = /* @__PURE__ */ BigInt("1"), (b2(), j2)[A2++ >>> 0] = s2) : ((b2(), j2)[A2++ >>> 0] = /* @__PURE__ */ BigInt("0"), (b2(), z)[A2++ >>> 0] = s2);
    return e2 = fn(e2, 0, f2, E2, n2), _2(p2), e2;
  };
  function ye(e2) {
    if (o2) return F2(0, 1, e2);
    if (y2 = e2, !(0 < ae)) {
      for (var n2 of me) Gt(n2);
      for (n2 of ee2) Gt(n2);
      ee2 = [], me = [], Ae = {}, C2 = true;
    }
    c2(0, new X(e2));
  }
  function Z(e2) {
    if (o2) return F2(1, 0, e2);
    V(e2);
  }
  var V = (e2) => {
    if (y2 = e2, o2) throw Z(e2), "unwind";
    ye(e2);
  }, ee2 = [], me = [], Ze = [], Ae = {}, Er = (e2) => {
    var n2 = e2.Xb;
    delete Ae[n2], ee2.push(e2), me.splice(me.indexOf(e2), 1), e2.Xb = 0, cn(n2);
  };
  function Tr() {
    Ze.forEach((e2) => e2());
  }
  var Sr = (e2) => new Promise((n2) => {
    e2.onmessage = (f2) => {
      var p2 = f2.data;
      if (f2 = p2.Yb, p2.ac && p2.ac != dt()) {
        var E2 = Ae[p2.ac];
        E2 ? E2.postMessage(p2, p2.fc) : R2(`Internal error! Worker sent a message "${f2}" to target pthread ${p2.ac}, but that thread no longer exists!`);
      } else f2 === "checkMailbox" ? ut() : f2 === "spawnThread" ? at(p2) : f2 === "cleanupThread" ? jt(() => {
        Er(Ae[p2.mc]);
      }) : f2 === "loaded" ? (e2.loaded = true, n2(e2)) : p2.target === "setimmediate" ? e2.postMessage(p2) : f2 === "uncaughtException" ? e2.onerror(p2.error) : f2 === "callHandler" ? t2[p2.hc](...p2.args) : f2 && R2(`worker sent an unknown command ${f2}`);
    }, e2.onerror = (f2) => {
      throw R2(`worker sent an error! ${f2.filename}:${f2.lineno}: ${f2.message}`), f2;
    };
    var i2, s2 = [];
    for (i2 of []) t2.propertyIsEnumerable(i2) && s2.push(i2);
    e2.postMessage({ Yb: "load", ic: s2, nc: Oe, oc: g2 });
  });
  function vr() {
    var e2 = new Worker((() => {
      let n2 = URL;
      return import_meta.url > "file:" && import_meta.url < "file;" ? new n2("ort.wasm.bundle.min.mjs", import_meta.url) : new URL(import_meta.url);
    })(), { type: "module", workerData: "em-pthread", name: "em-pthread" });
    ee2.push(e2);
  }
  var Oe, Ar = [], x2 = (e2) => {
    var n2 = Ar[e2];
    return n2 || (Ar[e2] = n2 = bn.get(e2)), n2;
  }, $o = (e2, n2) => {
    ae = 0, e2 = x2(e2)(n2), 0 < ae ? y2 = e2 : Qt(e2);
  }, st = [], it = 0;
  function Ho(e2) {
    var n2 = new $t(e2 >>>= 0);
    return (b2(), H)[n2.Zb + 12 >>> 0] == 0 && (Or(n2, true), it--), Ir(n2, false), st.push(n2), wn(e2);
  }
  var ke = 0, zo = () => {
    P2(0, 0);
    var e2 = st.pop();
    mn(e2.cc), ke = 0;
  };
  function Or(e2, n2) {
    n2 = n2 ? 1 : 0, (b2(), H)[e2.Zb + 12 >>> 0] = n2;
  }
  function Ir(e2, n2) {
    n2 = n2 ? 1 : 0, (b2(), H)[e2.Zb + 13 >>> 0] = n2;
  }
  class $t {
    constructor(n2) {
      this.cc = n2, this.Zb = n2 - 24;
    }
  }
  var Ht = (e2) => {
    var n2 = ke;
    if (!n2) return Ke(0), 0;
    var i2 = new $t(n2);
    (b2(), J)[i2.Zb + 16 >>> 2 >>> 0] = n2;
    var s2 = (b2(), J)[i2.Zb + 4 >>> 2 >>> 0];
    if (!s2) return Ke(0), n2;
    for (var f2 of e2) {
      if (f2 === 0 || f2 === s2) break;
      if (hn(f2, s2, i2.Zb + 16)) return Ke(f2), n2;
    }
    return Ke(s2), n2;
  };
  function jo() {
    return Ht([]);
  }
  function Vo(e2) {
    return Ht([e2 >>> 0]);
  }
  function Yo(e2, n2, i2, s2) {
    return Ht([e2 >>> 0, n2 >>> 0, i2 >>> 0, s2 >>> 0]);
  }
  var qo = () => {
    var e2 = st.pop();
    e2 || oe("no exception to throw");
    var n2 = e2.cc;
    throw (b2(), H)[e2.Zb + 13 >>> 0] == 0 && (st.push(e2), Ir(e2, true), Or(e2, false), it++), tr2(n2), ke = n2;
  };
  function Jo(e2, n2, i2) {
    var s2 = new $t(e2 >>>= 0);
    throw n2 >>>= 0, i2 >>>= 0, (b2(), J)[s2.Zb + 16 >>> 2 >>> 0] = 0, (b2(), J)[s2.Zb + 4 >>> 2 >>> 0] = n2, (b2(), J)[s2.Zb + 8 >>> 2 >>> 0] = i2, tr2(e2), it++, ke = e2;
  }
  var Zo = () => it;
  function Lr(e2, n2, i2, s2) {
    return o2 ? F2(2, 1, e2, n2, i2, s2) : Br(e2, n2, i2, s2);
  }
  function Br(e2, n2, i2, s2) {
    if (e2 >>>= 0, n2 >>>= 0, i2 >>>= 0, s2 >>>= 0, !globalThis.SharedArrayBuffer) return 6;
    var f2 = [];
    return o2 && f2.length === 0 ? Lr(e2, n2, i2, s2) : (e2 = { kc: i2, Xb: e2, bc: s2, fc: f2 }, o2 ? (e2.Yb = "spawnThread", postMessage(e2, f2), 0) : at(e2));
  }
  function Xo(e2) {
    throw ke || (ke = e2 >>> 0), ke;
  }
  var _r = globalThis.TextDecoder && new TextDecoder(), Dr = (e2, n2 = 0, i2, s2) => {
    var f2 = n2 >>>= 0;
    if (i2 = f2 + i2, s2) s2 = i2;
    else {
      for (; e2[f2] && !(f2 >= i2); ) ++f2;
      s2 = f2;
    }
    if (16 < s2 - n2 && e2.buffer && _r) return _r.decode(e2.buffer instanceof ArrayBuffer ? e2.subarray(n2, s2) : e2.slice(n2, s2));
    for (f2 = ""; n2 < s2; ) if (128 & (i2 = e2[n2++])) {
      var p2 = 63 & e2[n2++];
      if ((224 & i2) == 192) f2 += String.fromCharCode((31 & i2) << 6 | p2);
      else {
        var E2 = 63 & e2[n2++];
        65536 > (i2 = (240 & i2) == 224 ? (15 & i2) << 12 | p2 << 6 | E2 : (7 & i2) << 18 | p2 << 12 | E2 << 6 | 63 & e2[n2++]) ? f2 += String.fromCharCode(i2) : (i2 -= 65536, f2 += String.fromCharCode(55296 | i2 >> 10, 56320 | 1023 & i2));
      }
    } else f2 += String.fromCharCode(i2);
    return f2;
  }, zt = (e2, n2, i2) => (e2 >>>= 0) ? Dr((b2(), ue), e2, n2, i2) : "";
  function Pr(e2, n2, i2) {
    return o2 ? F2(3, 1, e2, n2, i2) : 0;
  }
  function xr(e2, n2) {
    if (o2) return F2(4, 1, e2, n2);
  }
  function Ur(e2, n2) {
    if (o2) return F2(5, 1, e2, n2);
  }
  function Cr(e2, n2, i2) {
    if (o2) return F2(6, 1, e2, n2, i2);
  }
  function Mr(e2, n2, i2) {
    return o2 ? F2(7, 1, e2, n2, i2) : 0;
  }
  function Rr(e2, n2) {
    if (o2) return F2(8, 1, e2, n2);
  }
  function Nr(e2, n2, i2) {
    if (o2) return F2(9, 1, e2, n2, i2);
  }
  function Fr(e2, n2, i2, s2) {
    if (o2) return F2(10, 1, e2, n2, i2, s2);
  }
  function kr(e2, n2, i2, s2) {
    if (o2) return F2(11, 1, e2, n2, i2, s2);
  }
  function Wr(e2, n2, i2, s2) {
    if (o2) return F2(12, 1, e2, n2, i2, s2);
  }
  function Gr(e2) {
    if (o2) return F2(13, 1, e2);
  }
  function $r(e2, n2) {
    if (o2) return F2(14, 1, e2, n2);
  }
  function Hr(e2, n2, i2) {
    if (o2) return F2(15, 1, e2, n2, i2);
  }
  var Ko = () => oe("");
  function Qo(e2) {
    Kt(e2 >>> 0, !u2, 1, !a2, 131072, false), Tr();
  }
  var jt = (e2) => {
    if (!C2) try {
      if (e2(), !(0 < ae)) try {
        o2 ? dt() && Qt(y2) : V(y2);
      } catch (n2) {
        n2 instanceof X || n2 == "unwind" || c2(0, n2);
      }
    } catch (n2) {
      n2 instanceof X || n2 == "unwind" || c2(0, n2);
    }
  }, ea = !Atomics.waitAsync || ((_c = globalThis.navigator) == null ? void 0 : _c.userAgent) && 91 > Number((navigator.userAgent.match(/Chrom(e|ium)\/([0-9]+)\./) || [])[2]);
  function Vt(e2) {
    e2 >>>= 0, ea || (Atomics.waitAsync((b2(), I2), e2 >>> 2, e2).value.then(ut), e2 += 128, Atomics.store((b2(), I2), e2 >>> 2, 1));
  }
  var ut = () => jt(() => {
    var e2 = dt();
    e2 && (Vt(e2), ln());
  });
  function ta(e2, n2) {
    (e2 >>>= 0) == n2 >>> 0 ? setTimeout(ut) : o2 ? postMessage({ ac: e2, Yb: "checkMailbox" }) : (e2 = Ae[e2]) && e2.postMessage({ Yb: "checkMailbox" });
  }
  var Yt = [];
  function ra(e2, n2, i2, s2, f2) {
    for (n2 >>>= 0, f2 >>>= 0, Yt.length = 0, i2 = f2 >>> 3, s2 = f2 + s2 >>> 3; i2 < s2; ) {
      var p2;
      p2 = (b2(), j2)[i2++ >>> 0] ? (b2(), j2)[i2++ >>> 0] : (b2(), z)[i2++ >>> 0], Yt.push(p2);
    }
    return (n2 ? yn[n2] : Oa[e2])(...Yt);
  }
  var na = () => {
    ae = 0;
  };
  function oa(e2) {
    e2 >>>= 0, o2 ? postMessage({ Yb: "cleanupThread", mc: e2 }) : Er(Ae[e2]);
  }
  function aa(e2) {
  }
  function sa(e2, n2) {
    e2 = -9007199254740992 > e2 || 9007199254740992 < e2 ? NaN : Number(e2), n2 >>>= 0, e2 = new Date(1e3 * e2), (b2(), I2)[n2 >>> 2 >>> 0] = e2.getUTCSeconds(), (b2(), I2)[n2 + 4 >>> 2 >>> 0] = e2.getUTCMinutes(), (b2(), I2)[n2 + 8 >>> 2 >>> 0] = e2.getUTCHours(), (b2(), I2)[n2 + 12 >>> 2 >>> 0] = e2.getUTCDate(), (b2(), I2)[n2 + 16 >>> 2 >>> 0] = e2.getUTCMonth(), (b2(), I2)[n2 + 20 >>> 2 >>> 0] = e2.getUTCFullYear() - 1900, (b2(), I2)[n2 + 24 >>> 2 >>> 0] = e2.getUTCDay(), e2 = (e2.getTime() - Date.UTC(e2.getUTCFullYear(), 0, 1, 0, 0, 0, 0)) / 864e5 | 0, (b2(), I2)[n2 + 28 >>> 2 >>> 0] = e2;
  }
  var zr = (e2) => e2 % 4 == 0 && (e2 % 100 != 0 || e2 % 400 == 0), jr = [0, 31, 60, 91, 121, 152, 182, 213, 244, 274, 305, 335], Vr = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
  function ia(e2, n2) {
    e2 = -9007199254740992 > e2 || 9007199254740992 < e2 ? NaN : Number(e2), n2 >>>= 0, e2 = new Date(1e3 * e2), (b2(), I2)[n2 >>> 2 >>> 0] = e2.getSeconds(), (b2(), I2)[n2 + 4 >>> 2 >>> 0] = e2.getMinutes(), (b2(), I2)[n2 + 8 >>> 2 >>> 0] = e2.getHours(), (b2(), I2)[n2 + 12 >>> 2 >>> 0] = e2.getDate(), (b2(), I2)[n2 + 16 >>> 2 >>> 0] = e2.getMonth(), (b2(), I2)[n2 + 20 >>> 2 >>> 0] = e2.getFullYear() - 1900, (b2(), I2)[n2 + 24 >>> 2 >>> 0] = e2.getDay();
    var i2 = (zr(e2.getFullYear()) ? jr : Vr)[e2.getMonth()] + e2.getDate() - 1 | 0;
    (b2(), I2)[n2 + 28 >>> 2 >>> 0] = i2, (b2(), I2)[n2 + 36 >>> 2 >>> 0] = -60 * e2.getTimezoneOffset(), i2 = new Date(e2.getFullYear(), 6, 1).getTimezoneOffset();
    var s2 = new Date(e2.getFullYear(), 0, 1).getTimezoneOffset();
    e2 = 0 | (i2 != s2 && e2.getTimezoneOffset() == Math.min(s2, i2)), (b2(), I2)[n2 + 32 >>> 2 >>> 0] = e2;
  }
  function ua(e2) {
    e2 >>>= 0;
    var n2 = new Date((b2(), I2)[e2 + 20 >>> 2 >>> 0] + 1900, (b2(), I2)[e2 + 16 >>> 2 >>> 0], (b2(), I2)[e2 + 12 >>> 2 >>> 0], (b2(), I2)[e2 + 8 >>> 2 >>> 0], (b2(), I2)[e2 + 4 >>> 2 >>> 0], (b2(), I2)[e2 >>> 2 >>> 0], 0), i2 = (b2(), I2)[e2 + 32 >>> 2 >>> 0], s2 = n2.getTimezoneOffset(), f2 = new Date(n2.getFullYear(), 6, 1).getTimezoneOffset(), p2 = new Date(n2.getFullYear(), 0, 1).getTimezoneOffset(), E2 = Math.min(p2, f2);
    return 0 > i2 ? (b2(), I2)[e2 + 32 >>> 2 >>> 0] = +(f2 != p2 && E2 == s2) : 0 < i2 != (E2 == s2) && (f2 = Math.max(p2, f2), n2.setTime(n2.getTime() + 6e4 * ((0 < i2 ? E2 : f2) - s2))), (b2(), I2)[e2 + 24 >>> 2 >>> 0] = n2.getDay(), i2 = (zr(n2.getFullYear()) ? jr : Vr)[n2.getMonth()] + n2.getDate() - 1 | 0, (b2(), I2)[e2 + 28 >>> 2 >>> 0] = i2, (b2(), I2)[e2 >>> 2 >>> 0] = n2.getSeconds(), (b2(), I2)[e2 + 4 >>> 2 >>> 0] = n2.getMinutes(), (b2(), I2)[e2 + 8 >>> 2 >>> 0] = n2.getHours(), (b2(), I2)[e2 + 12 >>> 2 >>> 0] = n2.getDate(), (b2(), I2)[e2 + 16 >>> 2 >>> 0] = n2.getMonth(), (b2(), I2)[e2 + 20 >>> 2 >>> 0] = n2.getYear(), e2 = n2.getTime(), BigInt(isNaN(e2) ? -1 : e2 / 1e3);
  }
  function Yr(e2, n2, i2, s2, f2, p2, E2) {
    return o2 ? F2(16, 1, e2, n2, i2, s2, f2, p2, E2) : -52;
  }
  function qr(e2, n2, i2, s2, f2, p2) {
    if (o2) return F2(17, 1, e2, n2, i2, s2, f2, p2);
  }
  var Xe = {}, fa = () => performance.timeOrigin + performance.now();
  function Jr(e2, n2) {
    if (o2) return F2(18, 1, e2, n2);
    if (Xe[e2] && (clearTimeout(Xe[e2].id), delete Xe[e2]), !n2) return 0;
    var i2 = setTimeout(() => {
      delete Xe[e2], jt(() => dn(e2, performance.timeOrigin + performance.now()));
    }, n2);
    return Xe[e2] = { id: i2, wc: n2 }, 0;
  }
  var Be = (e2, n2, i2) => {
    var s2 = (b2(), ue);
    if (n2 >>>= 0, 0 < i2) {
      var f2 = n2;
      i2 = n2 + i2 - 1;
      for (var p2 = 0; p2 < e2.length; ++p2) {
        var E2 = e2.codePointAt(p2);
        if (127 >= E2) {
          if (n2 >= i2) break;
          s2[n2++ >>> 0] = E2;
        } else if (2047 >= E2) {
          if (n2 + 1 >= i2) break;
          s2[n2++ >>> 0] = 192 | E2 >> 6, s2[n2++ >>> 0] = 128 | 63 & E2;
        } else if (65535 >= E2) {
          if (n2 + 2 >= i2) break;
          s2[n2++ >>> 0] = 224 | E2 >> 12, s2[n2++ >>> 0] = 128 | E2 >> 6 & 63, s2[n2++ >>> 0] = 128 | 63 & E2;
        } else {
          if (n2 + 3 >= i2) break;
          s2[n2++ >>> 0] = 240 | E2 >> 18, s2[n2++ >>> 0] = 128 | E2 >> 12 & 63, s2[n2++ >>> 0] = 128 | E2 >> 6 & 63, s2[n2++ >>> 0] = 128 | 63 & E2, p2++;
        }
      }
      s2[n2 >>> 0] = 0, e2 = n2 - f2;
    } else e2 = 0;
    return e2;
  };
  function ca(e2, n2, i2, s2) {
    e2 >>>= 0, n2 >>>= 0, i2 >>>= 0, s2 >>>= 0;
    var f2 = (/* @__PURE__ */ new Date()).getFullYear(), p2 = new Date(f2, 0, 1).getTimezoneOffset();
    f2 = new Date(f2, 6, 1).getTimezoneOffset();
    var E2 = Math.max(p2, f2);
    (b2(), J)[e2 >>> 2 >>> 0] = 60 * E2, (b2(), I2)[n2 >>> 2 >>> 0] = +(p2 != f2), e2 = (n2 = (A2) => {
      var B = Math.abs(A2);
      return `UTC${0 <= A2 ? "-" : "+"}${String(Math.floor(B / 60)).padStart(2, "0")}${String(B % 60).padStart(2, "0")}`;
    })(p2), n2 = n2(f2), f2 < p2 ? (Be(e2, i2, 17), Be(n2, s2, 17)) : (Be(e2, s2, 17), Be(n2, i2, 17));
  }
  var da = () => Date.now(), la = 1;
  function pa(e2, n2, i2) {
    if (i2 >>>= 0, !(0 <= e2 && 3 >= e2)) return 28;
    if (e2 === 0) e2 = Date.now();
    else {
      if (!la) return 52;
      e2 = performance.timeOrigin + performance.now();
    }
    return e2 = Math.round(1e6 * e2), (b2(), j2)[i2 >>> 3 >>> 0] = BigInt(e2), 0;
  }
  var qt = [];
  function ma(e2, n2, i2) {
    e2 >>>= 0, n2 >>>= 0, i2 >>>= 0, qt.length = 0;
    for (var s2; s2 = (b2(), ue)[n2++ >>> 0]; ) {
      var f2 = s2 != 105;
      i2 += (f2 &= s2 != 112) && i2 % 8 ? 4 : 0, qt.push(s2 == 112 ? (b2(), J)[i2 >>> 2 >>> 0] : s2 == 106 ? (b2(), j2)[i2 >>> 3 >>> 0] : s2 == 105 ? (b2(), I2)[i2 >>> 2 >>> 0] : (b2(), z)[i2 >>> 3 >>> 0]), i2 += f2 ? 8 : 4;
    }
    return yn[e2](...qt);
  }
  var ha = () => {
  };
  function wa(e2, n2) {
    return R2(zt(e2 >>> 0, n2 >>> 0));
  }
  var ba = () => {
    throw ae += 1, "unwind";
  };
  function ya() {
    return 4294901760;
  }
  var ga = () => navigator.hardwareConcurrency, _e = {}, Jt = (e2) => {
    for (var n2 = 0, i2 = 0; i2 < e2.length; ++i2) {
      var s2 = e2.charCodeAt(i2);
      127 >= s2 ? n2++ : 2047 >= s2 ? n2 += 2 : 55296 <= s2 && 57343 >= s2 ? (n2 += 4, ++i2) : n2 += 3;
    }
    return n2;
  }, ft = (e2) => {
    var n2;
    return (n2 = /\bwasm-function\[\d+\]:(0x[0-9a-f]+)/.exec(e2)) ? +n2[1] : (n2 = /:(\d+):\d+(?:\)|$)/.exec(e2)) ? 2147483648 | +n2[1] : 0;
  }, Zr = (e2) => {
    for (var n2 of e2) (e2 = ft(n2)) && (_e[e2] = n2);
  };
  function Ea() {
    var e2 = Error().stack.toString().split(`
`);
    return e2[0] == "Error" && e2.shift(), Zr(e2), _e.dc = ft(e2[3]), _e.jc = e2, _e.dc;
  }
  function ct(e2) {
    var _a3;
    if (!(e2 = _e[e2 >>> 0])) return 0;
    var n2;
    if (n2 = /^\s+at .*\.wasm\.(.*) \(.*\)$/.exec(e2)) e2 = n2[1];
    else if (n2 = /^\s+at (.*) \(.*\)$/.exec(e2)) e2 = n2[1];
    else {
      if (!(n2 = /^(.+?)@/.exec(e2))) return 0;
      e2 = n2[1];
    }
    an((_a3 = ct.ec) != null ? _a3 : 0), n2 = Jt(e2) + 1;
    var i2 = sn(n2);
    return i2 && Be(e2, i2, n2), ct.ec = i2, ct.ec;
  }
  function Ta(e2) {
    e2 >>>= 0;
    var n2 = (b2(), ue).length;
    if (e2 <= n2 || 4294901760 < e2) return false;
    for (var i2 = 1; 4 >= i2; i2 *= 2) {
      var s2 = n2 * (1 + 0.2 / i2);
      s2 = Math.min(s2, e2 + 100663296);
      e: {
        s2 = (Math.min(4294901760, 65536 * Math.ceil(Math.max(e2, s2) / 65536)) - Oe.buffer.byteLength + 65535) / 65536 | 0;
        try {
          Oe.grow(s2), ne2();
          var f2 = 1;
          break e;
        } catch (e3) {
        }
        f2 = void 0;
      }
      if (f2) return true;
    }
    return false;
  }
  function Sa(e2, n2, i2) {
    if (e2 >>>= 0, n2 >>>= 0, _e.dc == e2) var s2 = _e.jc;
    else (s2 = Error().stack.toString().split(`
`))[0] == "Error" && s2.shift(), Zr(s2);
    for (var f2 = 3; s2[f2] && ft(s2[f2]) != e2; ) ++f2;
    for (e2 = 0; e2 < i2 && s2[e2 + f2]; ++e2) (b2(), I2)[n2 + 4 * e2 >>> 2 >>> 0] = ft(s2[e2 + f2]);
    return e2;
  }
  var Zt, Xt = {}, Xr = () => {
    var _a3, _b2;
    if (!Zt) {
      var e2, n2 = { USER: "web_user", LOGNAME: "web_user", PATH: "/", PWD: "/", HOME: "/home/web_user", LANG: ((_b2 = (_a3 = globalThis.navigator) == null ? void 0 : _a3.language) != null ? _b2 : "C").replace("-", "_") + ".UTF-8", _: "./this.program" };
      for (e2 in Xt) Xt[e2] === void 0 ? delete n2[e2] : n2[e2] = Xt[e2];
      var i2 = [];
      for (e2 in n2) i2.push(`${e2}=${n2[e2]}`);
      Zt = i2;
    }
    return Zt;
  };
  function Kr(e2, n2) {
    if (o2) return F2(19, 1, e2, n2);
    e2 >>>= 0, n2 >>>= 0;
    var i2, s2 = 0, f2 = 0;
    for (i2 of Xr()) {
      var p2 = n2 + s2;
      (b2(), J)[e2 + f2 >>> 2 >>> 0] = p2, s2 += Be(i2, p2, 1 / 0) + 1, f2 += 4;
    }
    return 0;
  }
  function Qr(e2, n2) {
    if (o2) return F2(20, 1, e2, n2);
    e2 >>>= 0, n2 >>>= 0;
    var i2 = Xr();
    for (var s2 of ((b2(), J)[e2 >>> 2 >>> 0] = i2.length, e2 = 0, i2)) e2 += Jt(s2) + 1;
    return (b2(), J)[n2 >>> 2 >>> 0] = e2, 0;
  }
  function en(e2) {
    return o2 ? F2(21, 1, e2) : 52;
  }
  function tn(e2, n2, i2, s2, f2) {
    return o2 ? F2(22, 1, e2, n2, i2, s2, f2) : 52;
  }
  function rn(e2, n2, i2, s2) {
    return o2 ? F2(23, 1, e2, n2, i2, s2) : 52;
  }
  function nn(e2, n2, i2, s2) {
    return o2 ? F2(24, 1, e2, n2, i2, s2) : 70;
  }
  var va = [null, [], []];
  function on(e2, n2, i2, s2) {
    if (o2) return F2(25, 1, e2, n2, i2, s2);
    n2 >>>= 0, i2 >>>= 0, s2 >>>= 0;
    for (var f2 = 0, p2 = 0; p2 < i2; p2++) {
      var E2 = (b2(), J)[n2 >>> 2 >>> 0], A2 = (b2(), J)[n2 + 4 >>> 2 >>> 0];
      n2 += 8;
      for (var B = 0; B < A2; B++) {
        var N2 = e2, te2 = (b2(), ue)[E2 + B >>> 0], ce = va[N2];
        te2 === 0 || te2 === 10 ? ((N2 === 1 ? O2 : R2)(Dr(ce)), ce.length = 0) : ce.push(te2);
      }
      f2 += A2;
    }
    return (b2(), J)[s2 >>> 2 >>> 0] = f2, 0;
  }
  function Aa(e2) {
    return e2 >>> 0;
  }
  o2 || (function() {
    for (var e2 = t2.numThreads - 1; e2--; ) vr();
    Fe.push(async () => {
      var n2 = (async function() {
        if (!o2) return Promise.all(ee2.map(Sr));
      })();
      be++, await n2, --be == 0 && ve && (n2 = ve, ve = null, n2());
    });
  })(), o2 || (Oe = new WebAssembly.Memory({ initial: 256, maximum: 65536, shared: true }), ne2()), t2.wasmBinary && (h2 = t2.wasmBinary), t2.stackSave = () => D2(), t2.stackRestore = (e2) => _2(e2), t2.stackAlloc = (e2) => er(e2), t2.setValue = function(e2, n2, i2 = "i8") {
    switch (i2.endsWith("*") && (i2 = "*"), i2) {
      case "i1":
      case "i8":
        (b2(), H)[e2 >>> 0] = n2;
        break;
      case "i16":
        (b2(), he)[e2 >>> 1 >>> 0] = n2;
        break;
      case "i32":
        (b2(), I2)[e2 >>> 2 >>> 0] = n2;
        break;
      case "i64":
        (b2(), j2)[e2 >>> 3 >>> 0] = BigInt(n2);
        break;
      case "float":
        (b2(), Re)[e2 >>> 2 >>> 0] = n2;
        break;
      case "double":
        (b2(), z)[e2 >>> 3 >>> 0] = n2;
        break;
      case "*":
        (b2(), J)[e2 >>> 2 >>> 0] = n2;
        break;
      default:
        oe(`invalid type for setValue: ${i2}`);
    }
  }, t2.getValue = function(e2, n2 = "i8") {
    switch (n2.endsWith("*") && (n2 = "*"), n2) {
      case "i1":
      case "i8":
        return (b2(), H)[e2 >>> 0];
      case "i16":
        return (b2(), he)[e2 >>> 1 >>> 0];
      case "i32":
        return (b2(), I2)[e2 >>> 2 >>> 0];
      case "i64":
        return (b2(), j2)[e2 >>> 3 >>> 0];
      case "float":
        return (b2(), Re)[e2 >>> 2 >>> 0];
      case "double":
        return (b2(), z)[e2 >>> 3 >>> 0];
      case "*":
        return (b2(), J)[e2 >>> 2 >>> 0];
      default:
        oe(`invalid type for getValue: ${n2}`);
    }
  }, t2.UTF8ToString = zt, t2.stringToUTF8 = Be, t2.lengthBytesUTF8 = Jt;
  var dt, an, sn, Kt, un, fn, cn, Qt, dn, ln, P2, Ke, pn, _2, er, D2, mn, tr2, hn, wn, bn, Ie, Oa = [ye, Z, Lr, Pr, xr, Ur, Cr, Mr, Rr, Nr, Fr, kr, Wr, Gr, $r, Hr, Yr, qr, Jr, Kr, Qr, en, tn, rn, nn, on], yn = { 1078380: (e2, n2, i2, s2, f2) => {
    if (t2 === void 0 || !t2.$b) return 1;
    if ((e2 = zt(Number(e2 >>> 0))).startsWith("./") && (e2 = e2.substring(2)), !(e2 = t2.$b.get(e2))) return 2;
    if (n2 = Number(n2 >>> 0), i2 = Number(i2 >>> 0), s2 = Number(s2 >>> 0), n2 + i2 > e2.byteLength) return 3;
    try {
      let p2 = e2.subarray(n2, n2 + i2);
      switch (f2) {
        case 0:
          (b2(), ue).set(p2, s2 >>> 0);
          break;
        case 1:
          t2.pc ? t2.pc(s2, p2) : t2.sc(s2, p2);
          break;
        default:
          return 4;
      }
      return 0;
    } catch (e3) {
      return 4;
    }
  }, 1079204: () => typeof navigator < "u" && navigator.qc ? 1 : 0, 1079276: () => typeof wasmOffsetConverter < "u" };
  function Ia() {
    return typeof wasmOffsetConverter < "u";
  }
  function La(e2, n2, i2, s2) {
    var f2 = D2();
    try {
      return x2(e2)(n2, i2, s2);
    } catch (p2) {
      if (_2(f2), p2 !== p2 + 0) throw p2;
      P2(1, 0);
    }
  }
  function Ba(e2, n2, i2) {
    var s2 = D2();
    try {
      return x2(e2)(n2, i2);
    } catch (f2) {
      if (_2(s2), f2 !== f2 + 0) throw f2;
      P2(1, 0);
    }
  }
  function _a(e2) {
    var n2 = D2();
    try {
      x2(e2)();
    } catch (i2) {
      if (_2(n2), i2 !== i2 + 0) throw i2;
      P2(1, 0);
    }
  }
  function Da(e2, n2) {
    var i2 = D2();
    try {
      return x2(e2)(n2);
    } catch (s2) {
      if (_2(i2), s2 !== s2 + 0) throw s2;
      P2(1, 0);
    }
  }
  function Pa(e2, n2, i2) {
    var s2 = D2();
    try {
      x2(e2)(n2, i2);
    } catch (f2) {
      if (_2(s2), f2 !== f2 + 0) throw f2;
      P2(1, 0);
    }
  }
  function xa(e2, n2, i2, s2) {
    var f2 = D2();
    try {
      return x2(e2)(n2, i2, s2);
    } catch (p2) {
      if (_2(f2), p2 !== p2 + 0) throw p2;
      P2(1, 0);
    }
  }
  function Ua(e2, n2) {
    var i2 = D2();
    try {
      x2(e2)(n2);
    } catch (s2) {
      if (_2(i2), s2 !== s2 + 0) throw s2;
      P2(1, 0);
    }
  }
  function Ca(e2, n2, i2, s2, f2, p2, E2) {
    var A2 = D2();
    try {
      return x2(e2)(n2, i2, s2, f2, p2, E2);
    } catch (B) {
      if (_2(A2), B !== B + 0) throw B;
      P2(1, 0);
    }
  }
  function Ma(e2, n2, i2, s2, f2, p2) {
    var E2 = D2();
    try {
      x2(e2)(n2, i2, s2, f2, p2);
    } catch (A2) {
      if (_2(E2), A2 !== A2 + 0) throw A2;
      P2(1, 0);
    }
  }
  function Ra(e2, n2, i2, s2) {
    var f2 = D2();
    try {
      x2(e2)(n2, i2, s2);
    } catch (p2) {
      if (_2(f2), p2 !== p2 + 0) throw p2;
      P2(1, 0);
    }
  }
  function Na(e2, n2, i2, s2, f2) {
    var p2 = D2();
    try {
      x2(e2)(n2, i2, s2, f2);
    } catch (E2) {
      if (_2(p2), E2 !== E2 + 0) throw E2;
      P2(1, 0);
    }
  }
  function Fa(e2, n2, i2, s2, f2, p2, E2) {
    var A2 = D2();
    try {
      x2(e2)(n2, i2, s2, f2, p2, E2);
    } catch (B) {
      if (_2(A2), B !== B + 0) throw B;
      P2(1, 0);
    }
  }
  function ka(e2, n2, i2, s2, f2, p2, E2) {
    var A2 = D2();
    try {
      x2(e2)(n2, i2, s2, f2, p2, E2);
    } catch (B) {
      if (_2(A2), B !== B + 0) throw B;
      P2(1, 0);
    }
  }
  function Wa(e2, n2, i2, s2, f2, p2, E2, A2) {
    var B = D2();
    try {
      x2(e2)(n2, i2, s2, f2, p2, E2, A2);
    } catch (N2) {
      if (_2(B), N2 !== N2 + 0) throw N2;
      P2(1, 0);
    }
  }
  function Ga(e2, n2, i2, s2, f2) {
    var p2 = D2();
    try {
      return x2(e2)(n2, i2, s2, f2);
    } catch (E2) {
      if (_2(p2), E2 !== E2 + 0) throw E2;
      P2(1, 0);
    }
  }
  function $a(e2, n2, i2) {
    var s2 = D2();
    try {
      return x2(e2)(n2, i2);
    } catch (f2) {
      if (_2(s2), f2 !== f2 + 0) throw f2;
      P2(1, 0);
    }
  }
  function Ha(e2, n2, i2, s2, f2, p2, E2, A2) {
    var B = D2();
    try {
      x2(e2)(n2, i2, s2, f2, p2, E2, A2);
    } catch (N2) {
      if (_2(B), N2 !== N2 + 0) throw N2;
      P2(1, 0);
    }
  }
  function za(e2, n2, i2, s2, f2, p2, E2, A2, B, N2, te2, ce) {
    var ge = D2();
    try {
      x2(e2)(n2, i2, s2, f2, p2, E2, A2, B, N2, te2, ce);
    } catch (Ee) {
      if (_2(ge), Ee !== Ee + 0) throw Ee;
      P2(1, 0);
    }
  }
  function ja(e2, n2, i2) {
    var s2 = D2();
    try {
      return x2(e2)(n2, i2);
    } catch (f2) {
      if (_2(s2), f2 !== f2 + 0) throw f2;
      return P2(1, 0), /* @__PURE__ */ BigInt("0");
    }
  }
  function Va(e2, n2, i2, s2, f2, p2, E2, A2, B) {
    var N2 = D2();
    try {
      x2(e2)(n2, i2, s2, f2, p2, E2, A2, B);
    } catch (te2) {
      if (_2(N2), te2 !== te2 + 0) throw te2;
      P2(1, 0);
    }
  }
  function Ya(e2) {
    var n2 = D2();
    try {
      return x2(e2)();
    } catch (i2) {
      if (_2(n2), i2 !== i2 + 0) throw i2;
      P2(1, 0);
    }
  }
  function qa(e2, n2) {
    var i2 = D2();
    try {
      return x2(e2)(n2);
    } catch (s2) {
      if (_2(i2), s2 !== s2 + 0) throw s2;
      return P2(1, 0), /* @__PURE__ */ BigInt("0");
    }
  }
  function Ja(e2, n2, i2, s2) {
    var f2 = D2();
    try {
      return x2(e2)(n2, i2, s2);
    } catch (p2) {
      if (_2(f2), p2 !== p2 + 0) throw p2;
      P2(1, 0);
    }
  }
  function Za(e2, n2, i2, s2, f2, p2, E2) {
    var A2 = D2();
    try {
      x2(e2)(n2, i2, s2, f2, p2, E2);
    } catch (B) {
      if (_2(A2), B !== B + 0) throw B;
      P2(1, 0);
    }
  }
  function Xa(e2) {
    var n2 = D2();
    try {
      return x2(e2)();
    } catch (i2) {
      if (_2(n2), i2 !== i2 + 0) throw i2;
      return P2(1, 0), /* @__PURE__ */ BigInt("0");
    }
  }
  function Ka(e2, n2, i2, s2, f2) {
    var p2 = D2();
    try {
      return x2(e2)(n2, i2, s2, f2);
    } catch (E2) {
      if (_2(p2), E2 !== E2 + 0) throw E2;
      P2(1, 0);
    }
  }
  function Qa(e2, n2, i2, s2, f2, p2) {
    var E2 = D2();
    try {
      return x2(e2)(n2, i2, s2, f2, p2);
    } catch (A2) {
      if (_2(E2), A2 !== A2 + 0) throw A2;
      P2(1, 0);
    }
  }
  function es(e2, n2, i2, s2, f2, p2) {
    var E2 = D2();
    try {
      return x2(e2)(n2, i2, s2, f2, p2);
    } catch (A2) {
      if (_2(E2), A2 !== A2 + 0) throw A2;
      P2(1, 0);
    }
  }
  function ts(e2, n2, i2, s2, f2, p2) {
    var E2 = D2();
    try {
      return x2(e2)(n2, i2, s2, f2, p2);
    } catch (A2) {
      if (_2(E2), A2 !== A2 + 0) throw A2;
      P2(1, 0);
    }
  }
  function rs(e2, n2, i2, s2, f2, p2, E2, A2) {
    var B = D2();
    try {
      return x2(e2)(n2, i2, s2, f2, p2, E2, A2);
    } catch (N2) {
      if (_2(B), N2 !== N2 + 0) throw N2;
      P2(1, 0);
    }
  }
  function ns(e2, n2, i2, s2, f2) {
    var p2 = D2();
    try {
      return x2(e2)(n2, i2, s2, f2);
    } catch (E2) {
      if (_2(p2), E2 !== E2 + 0) throw E2;
      return P2(1, 0), /* @__PURE__ */ BigInt("0");
    }
  }
  function os(e2, n2, i2, s2) {
    var f2 = D2();
    try {
      return x2(e2)(n2, i2, s2);
    } catch (p2) {
      if (_2(f2), p2 !== p2 + 0) throw p2;
      P2(1, 0);
    }
  }
  function as(e2, n2, i2, s2) {
    var f2 = D2();
    try {
      return x2(e2)(n2, i2, s2);
    } catch (p2) {
      if (_2(f2), p2 !== p2 + 0) throw p2;
      P2(1, 0);
    }
  }
  function ss(e2, n2, i2, s2, f2, p2, E2, A2, B, N2, te2, ce) {
    var ge = D2();
    try {
      return x2(e2)(n2, i2, s2, f2, p2, E2, A2, B, N2, te2, ce);
    } catch (Ee) {
      if (_2(ge), Ee !== Ee + 0) throw Ee;
      P2(1, 0);
    }
  }
  function is(e2, n2, i2, s2, f2, p2, E2, A2, B, N2, te2) {
    var ce = D2();
    try {
      x2(e2)(n2, i2, s2, f2, p2, E2, A2, B, N2, te2);
    } catch (ge) {
      if (_2(ce), ge !== ge + 0) throw ge;
      P2(1, 0);
    }
  }
  function us(e2, n2, i2, s2, f2, p2, E2, A2, B, N2, te2, ce, ge, Ee, ls, ps) {
    var ms = D2();
    try {
      x2(e2)(n2, i2, s2, f2, p2, E2, A2, B, N2, te2, ce, ge, Ee, ls, ps);
    } catch (rr) {
      if (_2(ms), rr !== rr + 0) throw rr;
      P2(1, 0);
    }
  }
  function fs(e2, n2, i2) {
    var s2 = D2();
    try {
      return x2(e2)(n2, i2);
    } catch (f2) {
      if (_2(s2), f2 !== f2 + 0) throw f2;
      P2(1, 0);
    }
  }
  function cs(e2, n2, i2) {
    var s2 = D2();
    try {
      return x2(e2)(n2, i2);
    } catch (f2) {
      if (_2(s2), f2 !== f2 + 0) throw f2;
      P2(1, 0);
    }
  }
  function ds(e2, n2, i2, s2) {
    var f2 = D2();
    try {
      x2(e2)(n2, i2, s2);
    } catch (p2) {
      if (_2(f2), p2 !== p2 + 0) throw p2;
      P2(1, 0);
    }
  }
  function lt() {
    if (0 < be) ve = lt;
    else if (o2) T2 == null ? void 0 : T2(t2), Je();
    else {
      for (var e2 = Fe; 0 < e2.length; ) e2.shift()(t2);
      0 < be ? ve = lt : (t2.calledRun = true, C2 || (Je(), T2 == null ? void 0 : T2(t2)));
    }
  }
  return o2 || (Ie = await q(), lt()), t2.PTR_SIZE = 4, L2 ? t2 : new Promise((e2, n2) => {
    T2 = e2, S2 = n2;
  });
}
var Ss;
var vs;
var ao = M2(() => {
  "use strict";
  var _a, _b;
  Ss = no, vs = (_b = (_a = globalThis.self) == null ? void 0 : _a.name) == null ? void 0 : _b.startsWith("em-pthread");
  vs && no();
});
var uo;
var pr;
var As;
var se;
var fo;
var lr;
var Os;
var Is;
var co;
var Ls;
var so;
var lo;
var io;
var po;
var gt = M2(() => {
  "use strict";
  yt();
  uo = typeof location > "u" ? void 0 : location.origin, pr = import_meta.url > "file:" && import_meta.url < "file;", As = () => {
    if (true) {
      if (pr) {
        let r2 = URL;
        return new URL(new r2("ort.wasm.bundle.min.mjs", import_meta.url).href, uo).href;
      }
      return import_meta.url;
    }
  }, se = As(), fo = () => {
    if (se && !se.startsWith("blob:")) return se.substring(0, se.lastIndexOf("/") + 1);
  }, lr = (r2, t2) => {
    try {
      let a2 = t2 != null ? t2 : se;
      return (a2 ? new URL(r2, a2) : new URL(r2)).origin === uo;
    } catch (e2) {
      return false;
    }
  }, Os = (r2, t2) => {
    let a2 = t2 != null ? t2 : se;
    try {
      return (a2 ? new URL(r2, a2) : new URL(r2)).href;
    } catch (e2) {
      return;
    }
  }, Is = (r2, t2) => `${t2 != null ? t2 : "./"}${r2}`, co = async (r2) => {
    let a2 = await (await fetch(r2, { credentials: "same-origin" })).blob();
    return URL.createObjectURL(a2);
  }, Ls = async (r2) => (await import(
    /*webpackIgnore:true*/
    /*@vite-ignore*/
    r2
  )).default, so = (ro(), ar(to)).default, lo = async () => {
    if (!se) throw new Error("Failed to load proxy worker: cannot determine the script source URL.");
    if (lr(se)) return [void 0, so()];
    let r2 = await co(se);
    return [r2, so(r2)];
  }, io = (ao(), ar(oo)).default, po = async (r2, t2, a2, u2) => {
    let o2 = io && !(r2 || t2);
    if (o2) if (se) o2 = lr(se) || u2 && !a2;
    else if (u2 && !a2) o2 = true;
    else throw new Error("cannot determine the script source URL.");
    if (o2) return [void 0, io];
    {
      let d2 = "ort-wasm-simd-threaded.mjs", w2 = r2 != null ? r2 : Os(d2, t2), c2 = a2 && w2 && !lr(w2, t2), l2 = c2 ? await co(w2) : w2 != null ? w2 : Is(d2, t2);
      return [c2 ? l2 : void 0, await Ls(l2)];
    }
  };
});
var mr;
var hr;
var Bt;
var mo;
var Bs;
var _s;
var Ds;
var Et;
var k2;
var Ue = M2(() => {
  "use strict";
  gt();
  hr = false, Bt = false, mo = false, Bs = () => {
    if (typeof SharedArrayBuffer > "u") return false;
    try {
      return typeof MessageChannel < "u" && new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)), WebAssembly.validate(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 4, 1, 96, 0, 0, 3, 2, 1, 0, 5, 4, 1, 3, 1, 1, 10, 11, 1, 9, 0, 65, 0, 254, 16, 2, 0, 26, 11]));
    } catch (e2) {
      return false;
    }
  }, _s = () => {
    try {
      return WebAssembly.validate(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 4, 1, 96, 0, 0, 3, 2, 1, 0, 10, 30, 1, 28, 0, 65, 0, 253, 15, 253, 12, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 253, 186, 1, 26, 11]));
    } catch (e2) {
      return false;
    }
  }, Ds = () => {
    try {
      return WebAssembly.validate(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 96, 0, 1, 123, 3, 2, 1, 0, 10, 19, 1, 17, 0, 65, 1, 253, 15, 65, 2, 253, 15, 65, 3, 253, 15, 253, 147, 2, 11]));
    } catch (e2) {
      return false;
    }
  }, Et = async (r2) => {
    var _a, _b;
    if (hr) return Promise.resolve();
    if (Bt) throw new Error("multiple calls to 'initializeWebAssembly()' detected.");
    if (mo) throw new Error("previous call to 'initializeWebAssembly()' failed.");
    Bt = true;
    let t2 = r2.initTimeout, a2 = r2.numThreads;
    if (r2.simd !== false) {
      if (r2.simd === "relaxed") {
        if (!Ds()) throw new Error("Relaxed WebAssembly SIMD is not supported in the current environment.");
      } else if (!_s()) throw new Error("WebAssembly SIMD is not supported in the current environment.");
    }
    let u2 = Bs();
    a2 > 1 && !u2 && (typeof self < "u" && !self.crossOriginIsolated && console.warn("env.wasm.numThreads is set to " + a2 + ", but this will not work unless you enable crossOriginIsolated mode. See https://web.dev/cross-origin-isolation-guide/ for more info."), console.warn("WebAssembly multi-threading is not supported in the current environment. Falling back to single-threading."), r2.numThreads = a2 = 1);
    let o2 = r2.wasmPaths, d2 = typeof o2 == "string" ? o2 : void 0, w2 = o2 == null ? void 0 : o2.mjs, c2 = (_a = w2 == null ? void 0 : w2.href) != null ? _a : w2, l2 = o2 == null ? void 0 : o2.wasm, m2 = (_b = l2 == null ? void 0 : l2.href) != null ? _b : l2, h2 = r2.wasmBinary, [g2, y2] = await po(c2, d2, a2 > 1, !!h2 || !!m2), T2 = false, S2 = [];
    if (t2 > 0 && S2.push(new Promise((U) => {
      setTimeout(() => {
        T2 = true, U();
      }, t2);
    })), S2.push(new Promise((U, $) => {
      let v2 = { numThreads: a2 };
      if (h2) v2.wasmBinary = h2, v2.locateFile = (O2) => O2;
      else if (m2 || d2) v2.locateFile = (O2) => m2 != null ? m2 : d2 + O2;
      else if (c2 && c2.indexOf("blob:") !== 0) v2.locateFile = (O2) => new URL(O2, c2).href;
      else if (g2) {
        let O2 = fo();
        O2 && (v2.locateFile = (R2) => O2 + R2);
      }
      y2(v2).then((O2) => {
        Bt = false, hr = true, mr = O2, U(), g2 && URL.revokeObjectURL(g2);
      }, (O2) => {
        Bt = false, mo = true, $(O2);
      });
    })), await Promise.race(S2), T2) throw new Error(`WebAssembly backend initializing failed due to timeout: ${t2}ms`);
  }, k2 = () => {
    if (hr && mr) return mr;
    throw new Error("WebAssembly is not initialized yet.");
  };
});
var ie;
var nt;
var W;
var _t = M2(() => {
  "use strict";
  Ue();
  ie = (r2, t2) => {
    let a2 = k2(), u2 = a2.lengthBytesUTF8(r2) + 1, o2 = a2._malloc(u2);
    return a2.stringToUTF8(r2, o2, u2), t2.push(o2), o2;
  }, nt = (r2, t2, a2, u2) => {
    if (typeof r2 == "object" && r2 !== null) {
      if (a2.has(r2)) throw new Error("Circular reference in options");
      a2.add(r2);
    }
    Object.entries(r2).forEach(([o2, d2]) => {
      let w2 = t2 ? t2 + o2 : o2;
      if (typeof d2 == "object") nt(d2, w2 + ".", a2, u2);
      else if (typeof d2 == "string" || typeof d2 == "number") u2(w2, d2.toString());
      else if (typeof d2 == "boolean") u2(w2, d2 ? "1" : "0");
      else throw new Error(`Can't handle extra config type: ${typeof d2}`);
    });
  }, W = (r2) => {
    let t2 = k2(), a2 = t2.stackSave();
    try {
      let u2 = t2.PTR_SIZE, o2 = t2.stackAlloc(2 * u2);
      t2._OrtGetLastError(o2, o2 + u2);
      let d2 = Number(t2.getValue(o2, u2 === 4 ? "i32" : "i64")), w2 = t2.getValue(o2 + u2, "*"), c2 = w2 ? t2.UTF8ToString(w2) : "";
      throw new Error(`${r2} ERROR_CODE: ${d2}, ERROR_MESSAGE: ${c2}`);
    } finally {
      t2.stackRestore(a2);
    }
  };
});
var ho;
var wo = M2(() => {
  "use strict";
  Ue();
  _t();
  ho = (r2, t2) => {
    let a2 = k2(), u2 = 0, o2 = [], d2 = r2 || {};
    try {
      if ((r2 == null ? void 0 : r2.logSeverityLevel) === void 0) d2.logSeverityLevel = 2;
      else if (typeof r2.logSeverityLevel != "number" || !Number.isInteger(r2.logSeverityLevel) || r2.logSeverityLevel < 0 || r2.logSeverityLevel > 4) throw new Error(`log severity level is not valid: ${r2.logSeverityLevel}`);
      if ((r2 == null ? void 0 : r2.logVerbosityLevel) === void 0) d2.logVerbosityLevel = 0;
      else if (typeof r2.logVerbosityLevel != "number" || !Number.isInteger(r2.logVerbosityLevel)) throw new Error(`log verbosity level is not valid: ${r2.logVerbosityLevel}`);
      (r2 == null ? void 0 : r2.terminate) === void 0 && (d2.terminate = false);
      let w2 = 0;
      (r2 == null ? void 0 : r2.tag) !== void 0 && (w2 = ie(r2.tag, o2)), u2 = a2._OrtCreateRunOptions(d2.logSeverityLevel, d2.logVerbosityLevel, !!d2.terminate, w2), u2 === 0 && W("Can't create run options."), (r2 == null ? void 0 : r2.extra) !== void 0 && nt(r2.extra, "", /* @__PURE__ */ new WeakSet(), (c2, l2) => {
        let m2 = ie(c2, o2), h2 = ie(l2, o2);
        a2._OrtAddRunConfigEntry(u2, m2, h2) !== 0 && W(`Can't set a run config entry: ${c2} - ${l2}.`);
      });
      for (let c2 of t2) a2._OrtRunOptionsAddActiveLoraAdapter(u2, c2) !== 0 && W("Can't add an active LoRA adapter.");
      return [u2, o2];
    } catch (w2) {
      throw u2 !== 0 && a2._OrtReleaseRunOptions(u2), o2.forEach((c2) => a2._free(c2)), w2;
    }
  };
});
var Ps;
var xs;
var Us;
var Ge;
var Cs;
var bo;
var yo = M2(() => {
  "use strict";
  Ue();
  _t();
  Ps = (r2) => {
    switch (r2) {
      case "disabled":
        return 0;
      case "basic":
        return 1;
      case "extended":
        return 2;
      case "layout":
        return 3;
      case "all":
        return 99;
      default:
        throw new Error(`unsupported graph optimization level: ${r2}`);
    }
  }, xs = (r2) => {
    switch (r2) {
      case "sequential":
        return 0;
      case "parallel":
        return 1;
      default:
        throw new Error(`unsupported execution mode: ${r2}`);
    }
  }, Us = (r2) => {
    r2.extra || (r2.extra = {}), r2.extra.session || (r2.extra.session = {});
    let t2 = r2.extra.session;
    t2.use_ort_model_bytes_directly || (t2.use_ort_model_bytes_directly = "1"), r2.executionProviders && r2.executionProviders.some((a2) => (typeof a2 == "string" ? a2 : a2.name) === "webgpu") && (r2.enableMemPattern = false);
  }, Ge = (r2, t2, a2, u2) => {
    let o2 = ie(t2, u2), d2 = ie(a2, u2);
    k2()._OrtAddSessionConfigEntry(r2, o2, d2) !== 0 && W(`Can't set a session config entry: ${t2} - ${a2}.`);
  }, Cs = async (r2, t2, a2) => {
    let u2 = t2.executionProviders;
    for (let o2 of u2) {
      let d2 = typeof o2 == "string" ? o2 : o2.name, w2 = [], c2;
      switch (d2) {
        case "webnn":
          if (d2 = "WEBNN", Ge(r2, "session.disable_quant_qdq", "1", a2), Ge(r2, "session.disable_qdq_constant_folding", "1", a2), typeof o2 != "string") {
            let T2 = o2 == null ? void 0 : o2.deviceType;
            T2 && Ge(r2, "deviceType", T2, a2);
          }
          break;
        case "webgpu":
          if (d2 = "JS", typeof o2 != "string") {
            let y2 = o2;
            if (y2 == null ? void 0 : y2.preferredLayout) {
              if (y2.preferredLayout !== "NCHW" && y2.preferredLayout !== "NHWC") throw new Error(`preferredLayout must be either 'NCHW' or 'NHWC': ${y2.preferredLayout}`);
              Ge(r2, "preferredLayout", y2.preferredLayout, a2);
            }
          }
          break;
        case "wasm":
        case "cpu":
          continue;
        default:
          throw new Error(`not supported execution provider: ${d2}`);
      }
      let l2 = w2.length, m2 = 0, h2 = 0;
      if (l2 > 0) {
        m2 = k2()._malloc(l2 * k2().PTR_SIZE), a2.push(m2), h2 = k2()._malloc(l2 * k2().PTR_SIZE), a2.push(h2);
        for (let y2 = 0; y2 < l2; y2++) k2().setValue(m2 + y2 * k2().PTR_SIZE, w2[y2][0], "*"), k2().setValue(h2 + y2 * k2().PTR_SIZE, w2[y2][1], "*");
      }
      let g2;
      if (c2 !== void 0) {
        let y2 = k2()._malloc(k2().PTR_SIZE);
        a2.push(y2), k2().setValue(y2, c2[0], "*"), g2 = await k2()._OrtAppendExecutionProviderV2(r2, y2, 1, m2, h2, l2);
      } else {
        let y2 = ie(d2, a2);
        g2 = await k2()._OrtAppendExecutionProvider(r2, y2, m2, h2, l2);
      }
      g2 !== 0 && W(`Can't append execution provider: ${d2}.`);
    }
  }, bo = async (r2) => {
    var _a, _b, _c, _d;
    let t2 = k2(), a2 = 0, u2 = [], o2 = r2 || {};
    Us(o2);
    try {
      let d2 = Ps((_a = o2.graphOptimizationLevel) != null ? _a : "all"), w2 = xs((_b = o2.executionMode) != null ? _b : "sequential"), c2 = typeof o2.logId == "string" ? ie(o2.logId, u2) : 0, l2 = (_c = o2.logSeverityLevel) != null ? _c : 2;
      if (!Number.isInteger(l2) || l2 < 0 || l2 > 4) throw new Error(`log severity level is not valid: ${l2}`);
      let m2 = (_d = o2.logVerbosityLevel) != null ? _d : 0;
      if (!Number.isInteger(m2) || m2 < 0 || m2 > 4) throw new Error(`log verbosity level is not valid: ${m2}`);
      let h2 = typeof o2.optimizedModelFilePath == "string" ? ie(o2.optimizedModelFilePath, u2) : 0;
      if (a2 = t2._OrtCreateSessionOptions(d2, !!o2.enableCpuMemArena, !!o2.enableMemPattern, w2, !!o2.enableProfiling, 0, c2, l2, m2, h2), a2 === 0 && W("Can't create session options."), o2.executionProviders && await Cs(a2, o2, u2), o2.enableGraphCapture !== void 0) {
        if (typeof o2.enableGraphCapture != "boolean") throw new Error(`enableGraphCapture must be a boolean value: ${o2.enableGraphCapture}`);
        Ge(a2, "enableGraphCapture", o2.enableGraphCapture.toString(), u2);
      }
      if (o2.freeDimensionOverrides) for (let [g2, y2] of Object.entries(o2.freeDimensionOverrides)) {
        if (typeof g2 != "string") throw new Error(`free dimension override name must be a string: ${g2}`);
        if (typeof y2 != "number" || !Number.isInteger(y2) || y2 < 0) throw new Error(`free dimension override value must be a non-negative integer: ${y2}`);
        let T2 = ie(g2, u2);
        t2._OrtAddFreeDimensionOverride(a2, T2, y2) !== 0 && W(`Can't set a free dimension override: ${g2} - ${y2}.`);
      }
      return o2.extra !== void 0 && nt(o2.extra, "", /* @__PURE__ */ new WeakSet(), (g2, y2) => {
        Ge(a2, g2, y2, u2);
      }), [a2, u2];
    } catch (d2) {
      throw a2 !== 0 && t2._OrtReleaseSessionOptions(a2) !== 0 && W("Can't release session options."), u2.forEach((w2) => t2._free(w2)), d2;
    }
  };
});
var $e;
var Dt;
var He;
var go;
var Eo;
var Pt3;
var xt;
var To;
var wr = M2(() => {
  "use strict";
  $e = (r2) => {
    switch (r2) {
      case "int8":
        return 3;
      case "uint8":
        return 2;
      case "bool":
        return 9;
      case "int16":
        return 5;
      case "uint16":
        return 4;
      case "int32":
        return 6;
      case "uint32":
        return 12;
      case "float16":
        return 10;
      case "float32":
        return 1;
      case "float64":
        return 11;
      case "string":
        return 8;
      case "int64":
        return 7;
      case "uint64":
        return 13;
      case "int4":
        return 22;
      case "uint4":
        return 21;
      default:
        throw new Error(`unsupported data type: ${r2}`);
    }
  }, Dt = (r2) => {
    switch (r2) {
      case 3:
        return "int8";
      case 2:
        return "uint8";
      case 9:
        return "bool";
      case 5:
        return "int16";
      case 4:
        return "uint16";
      case 6:
        return "int32";
      case 12:
        return "uint32";
      case 10:
        return "float16";
      case 1:
        return "float32";
      case 11:
        return "float64";
      case 8:
        return "string";
      case 7:
        return "int64";
      case 13:
        return "uint64";
      case 22:
        return "int4";
      case 21:
        return "uint4";
      default:
        throw new Error(`unsupported data type: ${r2}`);
    }
  }, He = (r2, t2) => {
    let a2 = [-1, 4, 1, 1, 2, 2, 4, 8, -1, 1, 2, 8, 4, 8, -1, -1, -1, -1, -1, -1, -1, 0.5, 0.5][r2], u2 = typeof t2 == "number" ? t2 : t2.reduce((o2, d2) => o2 * d2, 1);
    return a2 > 0 ? Math.ceil(u2 * a2) : void 0;
  }, go = (r2) => {
    switch (r2) {
      case "float16":
        return typeof Float16Array < "u" ? Float16Array : Uint16Array;
      case "float32":
        return Float32Array;
      case "uint8":
        return Uint8Array;
      case "int8":
        return Int8Array;
      case "uint16":
        return Uint16Array;
      case "int16":
        return Int16Array;
      case "int32":
        return Int32Array;
      case "bool":
        return Uint8Array;
      case "float64":
        return Float64Array;
      case "uint32":
        return Uint32Array;
      case "int64":
        return BigInt64Array;
      case "uint64":
        return BigUint64Array;
      default:
        throw new Error(`unsupported type: ${r2}`);
    }
  }, Eo = (r2) => {
    switch (r2) {
      case "verbose":
        return 0;
      case "info":
        return 1;
      case "warning":
        return 2;
      case "error":
        return 3;
      case "fatal":
        return 4;
      default:
        throw new Error(`unsupported logging level: ${r2}`);
    }
  }, Pt3 = (r2) => r2 === "float32" || r2 === "float16" || r2 === "int32" || r2 === "int64" || r2 === "uint32" || r2 === "uint8" || r2 === "bool" || r2 === "uint4" || r2 === "int4", xt = (r2) => r2 === "float32" || r2 === "float16" || r2 === "int32" || r2 === "int64" || r2 === "uint32" || r2 === "uint64" || r2 === "int8" || r2 === "uint8" || r2 === "bool" || r2 === "uint4" || r2 === "int4", To = (r2) => {
    switch (r2) {
      case "none":
        return 0;
      case "cpu":
        return 1;
      case "cpu-pinned":
        return 2;
      case "texture":
        return 3;
      case "gpu-buffer":
        return 4;
      case "ml-tensor":
        return 5;
      default:
        throw new Error(`unsupported data location: ${r2}`);
    }
  };
});
var Me;
var Ut = M2(() => {
  "use strict";
  yt();
  Me = async (r2) => {
    if (typeof r2 == "string") if (false) try {
      let { readFile: t2 } = or("node:fs/promises");
      return new Uint8Array(await t2(r2));
    } catch (t2) {
      if (t2.code === "ERR_FS_FILE_TOO_LARGE") {
        let { createReadStream: a2 } = or("node:fs"), u2 = a2(r2), o2 = [];
        for await (let d2 of u2) o2.push(d2);
        return new Uint8Array(Buffer.concat(o2));
      }
      throw t2;
    }
    else {
      let t2 = await fetch(r2);
      if (!t2.ok) throw new Error(`failed to load external data file: ${r2}`);
      let a2 = t2.headers.get("Content-Length"), u2 = a2 ? parseInt(a2, 10) : 0;
      if (u2 < 1073741824) return new Uint8Array(await t2.arrayBuffer());
      {
        if (!t2.body) throw new Error(`failed to load external data file: ${r2}, no response body.`);
        let o2 = t2.body.getReader(), d2;
        try {
          d2 = new ArrayBuffer(u2);
        } catch (c2) {
          if (c2 instanceof RangeError) {
            let l2 = Math.ceil(u2 / 65536);
            d2 = new WebAssembly.Memory({ initial: l2, maximum: l2 }).buffer;
          } else throw c2;
        }
        let w2 = 0;
        for (; ; ) {
          let { done: c2, value: l2 } = await o2.read();
          if (c2) break;
          let m2 = l2.byteLength;
          new Uint8Array(d2, w2, m2).set(l2), w2 += m2;
        }
        return new Uint8Array(d2, 0, u2);
      }
    }
    else return r2 instanceof Blob ? new Uint8Array(await r2.arrayBuffer()) : r2 instanceof Uint8Array ? r2 : new Uint8Array(r2);
  };
});
var Ms;
var Tt;
var St;
var je;
var Rs;
var So;
var rt;
var vt;
var At;
var Ct;
var Ns;
var ze;
var Ao;
var Oo;
var vo;
var Ot;
var It;
var Lt;
var dr = M2(() => {
  "use strict";
  Te();
  wo();
  yo();
  wr();
  Ue();
  _t();
  Ut();
  Ms = (r2, t2) => {
    k2()._OrtInit(r2, t2) !== 0 && W("Can't initialize onnxruntime.");
  }, Tt = async (r2) => {
    Ms(r2.wasm.numThreads, Eo(r2.logLevel));
  }, St = async (r2, t2) => {
    var _a, _b;
    (_b = (_a = k2()).asyncInit) == null ? void 0 : _b.call(_a);
    let a2 = r2.webgpu.adapter;
    if (t2 === "webgpu") {
      if (typeof navigator > "u" || !navigator.gpu) throw new Error("WebGPU is not supported in current environment");
      if (a2) {
        if (typeof a2.limits != "object" || typeof a2.features != "object" || typeof a2.requestDevice != "function") throw new Error("Invalid GPU adapter set in `env.webgpu.adapter`. It must be a GPUAdapter object.");
      } else {
        let u2 = r2.webgpu.powerPreference;
        if (u2 !== void 0 && u2 !== "low-power" && u2 !== "high-performance") throw new Error(`Invalid powerPreference setting: "${u2}"`);
        let o2 = r2.webgpu.forceFallbackAdapter;
        if (o2 !== void 0 && typeof o2 != "boolean") throw new Error(`Invalid forceFallbackAdapter setting: "${o2}"`);
        if (a2 = await navigator.gpu.requestAdapter({ powerPreference: u2, forceFallbackAdapter: o2 }), !a2) throw new Error('Failed to get GPU adapter. You may need to enable flag "--enable-unsafe-webgpu" if you are using Chrome.');
      }
    }
    if (t2 === "webnn" && (typeof navigator > "u" || !navigator.ml)) throw new Error("WebNN is not supported in current environment");
  }, je = /* @__PURE__ */ new Map(), Rs = (r2) => {
    let t2 = k2(), a2 = t2.stackSave();
    try {
      let u2 = t2.PTR_SIZE, o2 = t2.stackAlloc(2 * u2);
      t2._OrtGetInputOutputCount(r2, o2, o2 + u2) !== 0 && W("Can't get session input/output count.");
      let w2 = u2 === 4 ? "i32" : "i64";
      return [Number(t2.getValue(o2, w2)), Number(t2.getValue(o2 + u2, w2))];
    } finally {
      t2.stackRestore(a2);
    }
  }, So = (r2, t2) => {
    let a2 = k2(), u2 = a2.stackSave(), o2 = 0;
    try {
      let d2 = a2.PTR_SIZE, w2 = a2.stackAlloc(2 * d2);
      a2._OrtGetInputOutputMetadata(r2, t2, w2, w2 + d2) !== 0 && W("Can't get session input/output metadata.");
      let l2 = Number(a2.getValue(w2, "*"));
      o2 = Number(a2.getValue(w2 + d2, "*"));
      let m2 = a2.HEAP32[o2 / 4];
      if (m2 === 0) return [l2, 0];
      let h2 = a2.HEAPU32[o2 / 4 + 1], g2 = [];
      for (let y2 = 0; y2 < h2; y2++) {
        let T2 = Number(a2.getValue(o2 + 8 + y2 * d2, "*"));
        g2.push(T2 !== 0 ? a2.UTF8ToString(T2) : Number(a2.getValue(o2 + 8 + (y2 + h2) * d2, "*")));
      }
      return [l2, m2, g2];
    } finally {
      a2.stackRestore(u2), o2 !== 0 && a2._OrtFree(o2);
    }
  }, rt = (r2) => {
    let t2 = k2(), a2 = t2._malloc(r2.byteLength);
    if (a2 === 0) throw new Error(`Can't create a session. failed to allocate a buffer of size ${r2.byteLength}.`);
    return t2.HEAPU8.set(r2, a2), [a2, r2.byteLength];
  }, vt = async (r2, t2) => {
    var _a, _b, _c, _d;
    let a2, u2, o2 = k2();
    Array.isArray(r2) ? [a2, u2] = r2 : r2.buffer === o2.HEAPU8.buffer ? [a2, u2] = [r2.byteOffset, r2.byteLength] : [a2, u2] = rt(r2);
    let d2 = 0, w2 = 0, c2 = 0, l2 = [], m2 = [], h2 = [];
    try {
      if ([w2, l2] = await bo(t2), (t2 == null ? void 0 : t2.externalData) && o2.mountExternalData) {
        let C2 = [];
        for (let G of t2.externalData) {
          let b2 = typeof G == "string" ? G : G.path, Q = typeof G == "string" ? G : G.data;
          C2.push(Me(Q).then((H) => {
            o2.mountExternalData(b2, H);
          }));
        }
        await Promise.all(C2);
      }
      for (let C2 of (_a = t2 == null ? void 0 : t2.executionProviders) != null ? _a : []) if ((typeof C2 == "string" ? C2 : C2.name) === "webnn") {
        if (o2.shouldTransferToMLTensor = false, typeof C2 != "string") {
          let b2 = C2, Q = b2 == null ? void 0 : b2.context, H = b2 == null ? void 0 : b2.gpuDevice, ue = b2 == null ? void 0 : b2.deviceType, he = b2 == null ? void 0 : b2.powerPreference;
          Q ? o2.currentContext = Q : H ? o2.currentContext = await o2.webnnCreateMLContext(H) : o2.currentContext = await o2.webnnCreateMLContext({ deviceType: ue, powerPreference: he });
        } else o2.currentContext = await o2.webnnCreateMLContext();
        break;
      }
      d2 = await o2._OrtCreateSession(a2, u2, w2), (_b = o2.webgpuOnCreateSession) == null ? void 0 : _b.call(o2, d2), d2 === 0 && W("Can't create a session."), (_c = o2.jsepOnCreateSession) == null ? void 0 : _c.call(o2), o2.currentContext && (o2.webnnRegisterMLContext(d2, o2.currentContext), o2.currentContext = void 0, o2.shouldTransferToMLTensor = true);
      let [g2, y2] = Rs(d2), T2 = !!(t2 == null ? void 0 : t2.enableGraphCapture), S2 = [], U = [], $ = [], v2 = [], O2 = [];
      for (let C2 = 0; C2 < g2; C2++) {
        let [G, b2, Q] = So(d2, C2);
        G === 0 && W("Can't get an input name."), m2.push(G);
        let H = o2.UTF8ToString(G);
        S2.push(H), $.push(b2 === 0 ? { name: H, isTensor: false } : { name: H, isTensor: true, type: Dt(b2), shape: Q });
      }
      for (let C2 = 0; C2 < y2; C2++) {
        let [G, b2, Q] = So(d2, C2 + g2);
        G === 0 && W("Can't get an output name."), h2.push(G);
        let H = o2.UTF8ToString(G);
        U.push(H), v2.push(b2 === 0 ? { name: H, isTensor: false } : { name: H, isTensor: true, type: Dt(b2), shape: Q });
      }
      return je.set(d2, [d2, m2, h2, null, T2, false]), [d2, S2, U, $, v2];
    } catch (g2) {
      throw m2.forEach((y2) => o2._OrtFree(y2)), h2.forEach((y2) => o2._OrtFree(y2)), c2 !== 0 && o2._OrtReleaseBinding(c2) !== 0 && W("Can't release IO binding."), d2 !== 0 && o2._OrtReleaseSession(d2) !== 0 && W("Can't release session."), g2;
    } finally {
      o2._free(a2), w2 !== 0 && o2._OrtReleaseSessionOptions(w2) !== 0 && W("Can't release session options."), l2.forEach((g2) => o2._free(g2)), (_d = o2.unmountExternalData) == null ? void 0 : _d.call(o2);
    }
  }, At = (r2) => {
    var _a, _b, _c;
    let t2 = k2(), a2 = je.get(r2);
    if (!a2) throw new Error(`cannot release session. invalid session id: ${r2}`);
    let [u2, o2, d2, w2, c2] = a2;
    w2 && (c2 && t2._OrtClearBoundOutputs(w2.handle) !== 0 && W("Can't clear bound outputs."), t2._OrtReleaseBinding(w2.handle) !== 0 && W("Can't release IO binding.")), (_a = t2.jsepOnReleaseSession) == null ? void 0 : _a.call(t2, r2), (_b = t2.webnnOnReleaseSession) == null ? void 0 : _b.call(t2, r2), (_c = t2.webgpuOnReleaseSession) == null ? void 0 : _c.call(t2, r2), o2.forEach((l2) => t2._OrtFree(l2)), d2.forEach((l2) => t2._OrtFree(l2)), t2._OrtReleaseSession(u2) !== 0 && W("Can't release session."), je.delete(r2);
  }, Ct = /* @__PURE__ */ new Map(), Ns = 1, ze = /* @__PURE__ */ new Map(), Ao = (r2) => {
    let t2 = k2(), a2 = t2._malloc(r2.byteLength);
    if (a2 === 0) throw new Error(`Can't create a LoRA adapter. failed to allocate a buffer of size ${r2.byteLength}.`);
    try {
      t2.HEAPU8.set(r2, a2);
      let u2 = t2._OrtCreateLoraAdapter(a2, r2.byteLength);
      u2 === 0 && W("Can't create a LoRA adapter.");
      let o2 = Ns++;
      return Ct.set(o2, u2), o2;
    } finally {
      t2._free(a2);
    }
  }, Oo = (r2) => {
    let t2 = k2(), a2 = Ct.get(r2);
    if (a2 === void 0) throw new Error(`cannot release LoRA adapter. invalid adapter id: ${r2}`);
    if (ze.has(r2)) throw new Error(`cannot release LoRA adapter. the adapter is used by a run in progress. adapter id: ${r2}`);
    t2._OrtReleaseLoraAdapter(a2) !== 0 && W("Can't release LoRA adapter."), Ct.delete(r2);
  }, vo = async (r2, t2, a2, u2, o2, d2, w2 = false) => {
    if (!r2) {
      t2.push(0);
      return;
    }
    let c2 = k2(), l2 = c2.PTR_SIZE, m2 = r2[0], h2 = r2[1], g2 = r2[3], y2 = g2, T2, S2;
    if (m2 === "string" && (g2 === "gpu-buffer" || g2 === "ml-tensor")) throw new Error("String tensor is not supported on GPU.");
    if (w2 && g2 !== "gpu-buffer") throw new Error(`External buffer must be provided for input/output index ${d2} when enableGraphCapture is true.`);
    if (g2 === "gpu-buffer") {
      let v2 = r2[2].gpuBuffer;
      S2 = He($e(m2), h2);
      {
        let O2 = c2.jsepRegisterBuffer;
        if (!O2) throw new Error('Tensor location "gpu-buffer" is not supported without using WebGPU.');
        T2 = O2(u2, d2, v2, S2);
      }
    } else if (g2 === "ml-tensor") {
      let v2 = r2[2].mlTensor;
      S2 = He($e(m2), h2);
      let O2 = c2.webnnRegisterMLTensor;
      if (!O2) throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');
      T2 = O2(u2, v2, $e(m2), h2);
    } else {
      let v2 = r2[2];
      if (Array.isArray(v2)) {
        S2 = l2 * v2.length, T2 = c2._malloc(S2), a2.push(T2);
        for (let O2 = 0; O2 < v2.length; O2++) {
          if (typeof v2[O2] != "string") throw new TypeError(`tensor data at index ${O2} is not a string`);
          c2.setValue(T2 + O2 * l2, ie(v2[O2], a2), "*");
        }
      } else {
        let O2 = c2.webnnIsGraphInput, R2 = c2.webnnIsGraphOutput;
        if (m2 !== "string" && O2 && R2) {
          let C2 = c2.UTF8ToString(o2);
          if (O2(u2, C2) || R2(u2, C2)) {
            let G = $e(m2);
            S2 = He(G, h2), y2 = "ml-tensor";
            let b2 = c2.webnnCreateTemporaryTensor, Q = c2.webnnUploadTensor;
            if (!b2 || !Q) throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');
            let H = await b2(u2, G, h2);
            Q(H, new Uint8Array(v2.buffer, v2.byteOffset, v2.byteLength)), T2 = H;
          } else S2 = v2.byteLength, T2 = c2._malloc(S2), a2.push(T2), c2.HEAPU8.set(new Uint8Array(v2.buffer, v2.byteOffset, S2), T2);
        } else S2 = v2.byteLength, T2 = c2._malloc(S2), a2.push(T2), c2.HEAPU8.set(new Uint8Array(v2.buffer, v2.byteOffset, S2), T2);
      }
    }
    let U = c2.stackSave(), $ = c2.stackAlloc(4 * h2.length);
    try {
      h2.forEach((O2, R2) => c2.setValue($ + R2 * l2, O2, l2 === 4 ? "i32" : "i64"));
      let v2 = c2._OrtCreateTensor($e(m2), T2, S2, $, h2.length, To(y2));
      v2 === 0 && W(`Can't create tensor for input/output. session=${u2}, index=${d2}.`), t2.push(v2);
    } finally {
      c2.stackRestore(U);
    }
  }, Ot = async (r2, t2, a2, u2, o2, d2, w2 = []) => {
    var _a, _b, _c, _d;
    let c2 = k2(), l2 = c2.PTR_SIZE, m2 = je.get(r2);
    if (!m2) throw new Error(`cannot run inference. invalid session id: ${r2}`);
    let h2 = m2[0], g2 = m2[1], y2 = m2[2], T2 = m2[3], S2 = m2[4], U = m2[5], $ = [];
    if (w2.length > 0) {
      if (T2) throw new Error("LoRA adapters are not supported for a session that uses IO binding, e.g. when an output is preferred to be on GPU, or when the WebNN execution provider produces an output.");
      for (let z of w2) {
        let j2 = Ct.get(z);
        if (j2 === void 0) throw new Error(`cannot run inference. invalid LoRA adapter id: ${z}`);
        $.push(j2);
      }
    }
    let v2 = t2.length, O2 = u2.length, R2 = 0, C2 = [], G = [], b2 = [], Q = [], H = [], ue = c2.stackSave(), he = c2.stackAlloc(v2 * l2), I2 = c2.stackAlloc(v2 * l2), J = c2.stackAlloc(O2 * l2), Re = c2.stackAlloc(O2 * l2);
    try {
      for (let L2 of w2) ze.set(L2, ((_a = ze.get(L2)) != null ? _a : 0) + 1);
      [R2, C2] = ho(d2, $), De("wasm prepareInputOutputTensor");
      for (let L2 = 0; L2 < v2; L2++) await vo(a2[L2], G, Q, r2, g2[t2[L2]], t2[L2], S2);
      for (let L2 = 0; L2 < O2; L2++) await vo(o2[L2], b2, Q, r2, y2[u2[L2]], v2 + u2[L2], S2);
      Pe("wasm prepareInputOutputTensor");
      for (let L2 = 0; L2 < v2; L2++) c2.setValue(he + L2 * l2, G[L2], "*"), c2.setValue(I2 + L2 * l2, g2[t2[L2]], "*");
      for (let L2 = 0; L2 < O2; L2++) c2.setValue(J + L2 * l2, b2[L2], "*"), c2.setValue(Re + L2 * l2, y2[u2[L2]], "*");
      (_b = c2.jsepOnRunStart) == null ? void 0 : _b.call(c2, h2), (_c = c2.webnnOnRunStart) == null ? void 0 : _c.call(c2, h2);
      let z;
      z = await c2._OrtRun(h2, I2, he, v2, Re, O2, J, R2), z !== 0 && W("failed to call OrtRun().");
      let j2 = [], Ne = [];
      De("wasm ProcessOutputTensor");
      for (let L2 = 0; L2 < O2; L2++) {
        let ne2 = Number(c2.getValue(J + L2 * l2, "*"));
        if (ne2 === b2[L2] || H.includes(b2[L2])) {
          j2.push(o2[L2]), ne2 !== b2[L2] && c2._OrtReleaseTensor(ne2) !== 0 && W("Can't release tensor.");
          continue;
        }
        let Je = c2.stackSave(), oe = c2.stackAlloc(4 * l2), we = false, q, X = 0;
        try {
          c2._OrtGetTensorData(ne2, oe, oe + l2, oe + 2 * l2, oe + 3 * l2) !== 0 && W(`Can't access output tensor data on index ${L2}.`);
          let Fe = l2 === 4 ? "i32" : "i64", be = Number(c2.getValue(oe, Fe));
          X = c2.getValue(oe + l2, "*");
          let ve = c2.getValue(oe + l2 * 2, "*"), at = Number(c2.getValue(oe + l2 * 3, Fe)), ae = [];
          for (let Z = 0; Z < at; Z++) ae.push(Number(c2.getValue(ve + Z * l2, Fe)));
          c2._OrtFree(ve) !== 0 && W("Can't free memory for tensor dims.");
          let F2 = ae.reduce((Z, V) => Z * V, 1);
          q = Dt(be);
          let ye = T2 == null ? void 0 : T2.outputPreferredLocations[u2[L2]];
          if (q === "string") {
            if (ye === "gpu-buffer" || ye === "ml-tensor") throw new Error("String tensor is not supported on GPU.");
            let Z = [];
            for (let V = 0; V < F2; V++) {
              let ee2 = c2.getValue(X + V * l2, "*"), me = c2.getValue(X + (V + 1) * l2, "*"), Ze = V === F2 - 1 ? void 0 : me - ee2;
              Z.push(c2.UTF8ToString(ee2, Ze));
            }
            j2.push([q, ae, Z, "cpu"]);
          } else if (ye === "gpu-buffer" && F2 > 0) {
            let Z = c2.jsepGetBuffer;
            if (!Z) throw new Error('preferredLocation "gpu-buffer" is not supported without using WebGPU.');
            let V = Z(X), ee2 = He(be, F2);
            if (ee2 === void 0 || !Pt3(q)) throw new Error(`Unsupported data type: ${q}`);
            we = true, j2.push([q, ae, { gpuBuffer: V, download: c2.jsepCreateDownloader(V, ee2, q), dispose: () => {
              c2._OrtReleaseTensor(ne2) !== 0 && W("Can't release tensor.");
            } }, "gpu-buffer"]);
          } else if (ye === "ml-tensor" && F2 > 0) {
            let Z = c2.webnnEnsureTensor, V = c2.webnnIsGraphInputOutputTypeSupported;
            if (!Z || !V) throw new Error('preferredLocation "ml-tensor" is not supported without using WebNN.');
            if (He(be, F2) === void 0 || !xt(q)) throw new Error(`Unsupported data type: ${q}`);
            if (!V(r2, q, false)) throw new Error(`preferredLocation "ml-tensor" for ${q} output is not supported by current WebNN Context.`);
            let me = await Z(r2, X, be, ae, false);
            we = true, j2.push([q, ae, { mlTensor: me, download: c2.webnnCreateMLTensorDownloader(X, q), dispose: () => {
              c2.webnnReleaseTensorId(X), c2._OrtReleaseTensor(ne2);
            } }, "ml-tensor"]);
          } else if (ye === "ml-tensor-cpu-output" && F2 > 0) {
            let Z = c2.webnnCreateMLTensorDownloader(X, q)(), V = j2.length;
            we = true, Ne.push((async () => {
              let ee2 = [V, await Z];
              return c2.webnnReleaseTensorId(X), c2._OrtReleaseTensor(ne2), ee2;
            })()), j2.push([q, ae, [], "cpu"]);
          } else {
            let Z = go(q), V = new Z(F2);
            new Uint8Array(V.buffer, V.byteOffset, V.byteLength).set(c2.HEAPU8.subarray(X, X + V.byteLength)), j2.push([q, ae, V, "cpu"]);
          }
        } finally {
          c2.stackRestore(Je), q === "string" && X && c2._free(X), we || c2._OrtReleaseTensor(ne2);
        }
      }
      T2 && !S2 && (c2._OrtClearBoundOutputs(T2.handle) !== 0 && W("Can't clear bound outputs."), je.set(r2, [h2, g2, y2, T2, S2, false]));
      for (let [L2, ne2] of await Promise.all(Ne)) j2[L2][2] = ne2;
      return Pe("wasm ProcessOutputTensor"), j2;
    } finally {
      (_d = c2.webnnOnRunEnd) == null ? void 0 : _d.call(c2, h2), c2.stackRestore(ue), G.forEach((z) => c2._OrtReleaseTensor(z)), b2.forEach((z) => c2._OrtReleaseTensor(z)), Q.forEach((z) => c2._free(z)), R2 !== 0 && c2._OrtReleaseRunOptions(R2), C2.forEach((z) => c2._free(z));
      for (let z of w2) {
        let j2 = ze.get(z) - 1;
        j2 === 0 ? ze.delete(z) : ze.set(z, j2);
      }
    }
  }, It = (r2) => {
    let t2 = k2(), a2 = je.get(r2);
    if (!a2) throw new Error("invalid session id");
    let u2 = a2[0], o2 = t2._OrtEndProfiling(u2);
    o2 === 0 && W("Can't get an profile file name."), t2._OrtFree(o2);
  }, Lt = (r2) => {
    let t2 = [];
    for (let a2 of r2) {
      let u2 = a2[2];
      !Array.isArray(u2) && "buffer" in u2 && t2.push(u2.buffer);
    }
    return t2;
  };
});
var Se;
var fe;
var ot;
var Rt;
var Nt;
var Mt;
var br;
var yr;
var Ve;
var Ye;
var ks;
var Io;
var Lo;
var Bo;
var _o;
var Do;
var Po;
var xo;
var Uo;
var Co;
var Ft = M2(() => {
  "use strict";
  Te();
  dr();
  Ue();
  gt();
  Ut();
  Se = () => !!Y.wasm.proxy && typeof document < "u", ot = false, Rt = false, Nt = false, yr = /* @__PURE__ */ new Map(), Ve = (r2, t2) => {
    let a2 = yr.get(r2);
    a2 ? a2.push(t2) : yr.set(r2, [t2]);
  }, Ye = () => {
    if (ot || !Rt || Nt || !fe) throw new Error("worker not ready");
  }, ks = (r2) => {
    switch (r2.data.type) {
      case "init-wasm":
        ot = false, r2.data.err ? (Nt = true, br[1](r2.data.err)) : (Rt = true, br[0]()), Mt && (URL.revokeObjectURL(Mt), Mt = void 0);
        break;
      case "init-ep":
      case "copy-from":
      case "create":
      case "release":
      case "run":
      case "end-profiling": {
        let t2 = yr.get(r2.data.type);
        r2.data.err ? t2.shift()[1](r2.data.err) : t2.shift()[0](r2.data.out);
        break;
      }
      default:
    }
  }, Io = async () => {
    if (!Rt) {
      if (ot) throw new Error("multiple calls to 'initWasm()' detected.");
      if (Nt) throw new Error("previous call to 'initWasm()' failed.");
      if (ot = true, Se()) return new Promise((r2, t2) => {
        fe == null ? void 0 : fe.terminate(), lo().then(([a2, u2]) => {
          try {
            fe = u2, fe.onerror = (d2) => t2(d2), fe.onmessage = ks, br = [r2, t2];
            let o2 = { type: "init-wasm", in: Y };
            !o2.in.wasm.wasmPaths && (a2 || pr) && (o2.in.wasm.wasmPaths = { wasm: new URL("ort-wasm-simd-threaded.wasm", import_meta.url).href }), fe.postMessage(o2), Mt = a2;
          } catch (o2) {
            t2(o2);
          }
        }, t2);
      });
      try {
        await Et(Y.wasm), await Tt(Y), Rt = true;
      } catch (r2) {
        throw Nt = true, r2;
      } finally {
        ot = false;
      }
    }
  }, Lo = async (r2) => {
    if (Se()) return Ye(), new Promise((t2, a2) => {
      Ve("init-ep", [t2, a2]);
      let u2 = { type: "init-ep", in: { epName: r2, env: Y } };
      fe.postMessage(u2);
    });
    await St(Y, r2);
  }, Bo = async (r2) => Se() ? (Ye(), new Promise((t2, a2) => {
    Ve("copy-from", [t2, a2]);
    let u2 = { type: "copy-from", in: { buffer: r2 } };
    fe.postMessage(u2, [r2.buffer]);
  })) : rt(r2), _o = async (r2, t2) => {
    if (Se()) {
      if (t2 == null ? void 0 : t2.preferredOutputLocation) throw new Error('session option "preferredOutputLocation" is not supported for proxy.');
      return Ye(), new Promise((a2, u2) => {
        Ve("create", [a2, u2]);
        let o2 = { type: "create", in: { model: r2, options: { ...t2 } } }, d2 = [];
        r2 instanceof Uint8Array && d2.push(r2.buffer), fe.postMessage(o2, d2);
      });
    } else return vt(r2, t2);
  }, Do = async (r2) => {
    if (Se()) return Ye(), new Promise((t2, a2) => {
      Ve("release", [t2, a2]);
      let u2 = { type: "release", in: r2 };
      fe.postMessage(u2);
    });
    At(r2);
  }, Po = async (r2) => {
    if (Se()) throw new Error("LoRA adapter is not supported for proxy.");
    let t2 = typeof r2 == "string" ? await Me(r2) : r2;
    return Ao(t2);
  }, xo = async (r2) => {
    if (Se()) throw new Error("LoRA adapter is not supported for proxy.");
    Oo(r2);
  }, Uo = async (r2, t2, a2, u2, o2, d2, w2) => {
    if (Se()) {
      if (w2.length > 0) throw new Error("LoRA adapter is not supported for proxy.");
      if (a2.some((c2) => c2[3] !== "cpu")) throw new Error("input tensor on GPU is not supported for proxy.");
      if (o2.some((c2) => c2)) throw new Error("pre-allocated output tensor is not supported for proxy.");
      return Ye(), new Promise((c2, l2) => {
        Ve("run", [c2, l2]);
        let m2 = a2, h2 = { type: "run", in: { sessionId: r2, inputIndices: t2, inputs: m2, outputIndices: u2, options: d2 } };
        fe.postMessage(h2, Lt(m2));
      });
    } else return Ot(r2, t2, a2, u2, o2, d2, w2);
  }, Co = async (r2) => {
    if (Se()) return Ye(), new Promise((t2, a2) => {
      Ve("end-profiling", [t2, a2]);
      let u2 = { type: "end-profiling", in: r2 };
      fe.postMessage(u2);
    });
    It(r2);
  };
});
var qe;
var gr = M2(() => {
  "use strict";
  Te();
  Ft();
  qe = class {
    async loadAdapter(t2) {
      de(), this.adapterId = await Po(t2), le();
    }
    async dispose() {
      return xo(this.adapterId);
    }
  };
});
var Mo;
var Ws;
var kt;
var Ro = M2(() => {
  "use strict";
  Te();
  gr();
  Ft();
  wr();
  yt();
  Ut();
  Mo = (r2, t2) => {
    switch (r2.location) {
      case "cpu":
        return [r2.type, r2.dims, r2.data, "cpu"];
      case "gpu-buffer":
        return [r2.type, r2.dims, { gpuBuffer: r2.gpuBuffer }, "gpu-buffer"];
      case "ml-tensor":
        return [r2.type, r2.dims, { mlTensor: r2.mlTensor }, "ml-tensor"];
      default:
        throw new Error(`invalid data location: ${r2.location} for ${t2()}`);
    }
  }, Ws = (r2) => {
    switch (r2[3]) {
      case "cpu":
        return new pe(r2[0], r2[2], r2[1]);
      case "gpu-buffer": {
        let t2 = r2[0];
        if (!Pt3(t2)) throw new Error(`not supported data type: ${t2} for deserializing GPU tensor`);
        let { gpuBuffer: a2, download: u2, dispose: o2 } = r2[2];
        return pe.fromGpuBuffer(a2, { dataType: t2, dims: r2[1], download: u2, dispose: o2 });
      }
      case "ml-tensor": {
        let t2 = r2[0];
        if (!xt(t2)) throw new Error(`not supported data type: ${t2} for deserializing MLTensor tensor`);
        let { mlTensor: a2, download: u2, dispose: o2 } = r2[2];
        return pe.fromMLTensor(a2, { dataType: t2, dims: r2[1], download: u2, dispose: o2 });
      }
      default:
        throw new Error(`invalid data location: ${r2[3]}`);
    }
  }, kt = class {
    async fetchModelAndCopyToWasmMemory(t2) {
      return Bo(await Me(t2));
    }
    async loadModel(t2, a2) {
      de();
      let u2;
      typeof t2 == "string" ? u2 = await this.fetchModelAndCopyToWasmMemory(t2) : u2 = t2, [this.sessionId, this.inputNames, this.outputNames, this.inputMetadata, this.outputMetadata] = await _o(u2, a2), le();
    }
    async dispose() {
      return Do(this.sessionId);
    }
    async run(t2, a2, u2, o2 = []) {
      var _a;
      de();
      let d2 = o2.map((S2) => {
        if (!(S2 instanceof qe)) throw new Error("LoRA adapter was not created by the WebAssembly backend.");
        return S2.adapterId;
      }), w2 = [], c2 = [];
      Object.entries(t2).forEach((S2) => {
        let U = S2[0], $ = S2[1], v2 = this.inputNames.indexOf(U);
        if (v2 === -1) throw new Error(`invalid input '${U}'`);
        w2.push($), c2.push(v2);
      });
      let l2 = [], m2 = [];
      Object.entries(a2).forEach((S2) => {
        let U = S2[0], $ = S2[1], v2 = this.outputNames.indexOf(U);
        if (v2 === -1) throw new Error(`invalid output '${U}'`);
        l2.push($), m2.push(v2);
      });
      let h2 = w2.map((S2, U) => Mo(S2, () => `input "${this.inputNames[c2[U]]}"`)), g2 = l2.map((S2, U) => S2 ? Mo(S2, () => `output "${this.outputNames[m2[U]]}"`) : null), y2 = await Uo(this.sessionId, c2, h2, m2, g2, u2, d2), T2 = {};
      for (let S2 = 0; S2 < y2.length; S2++) T2[this.outputNames[m2[S2]]] = (_a = l2[S2]) != null ? _a : Ws(y2[S2]);
      return le(), T2;
    }
    startProfiling() {
    }
    endProfiling() {
      Co(this.sessionId);
    }
  };
});
var No;
var Fo = M2(() => {
  "use strict";
  No = (r2) => {
    if (r2 == null ? void 0 : r2.epContextDataRead) throw new Error('session option "epContextDataRead" is not supported by ONNX Runtime Web');
  };
});
var Wo = {};
pt(Wo, { OnnxruntimeWebAssemblyBackend: () => Wt, initializeFlags: () => ko, wasmBackend: () => Gs });
var ko;
var Wt;
var Gs;
var Go = M2(() => {
  "use strict";
  Te();
  gr();
  Ft();
  Ro();
  Fo();
  ko = () => {
    (typeof Y.wasm.initTimeout != "number" || Y.wasm.initTimeout < 0) && (Y.wasm.initTimeout = 0);
    let r2 = Y.wasm.simd;
    if (typeof r2 != "boolean" && r2 !== void 0 && r2 !== "fixed" && r2 !== "relaxed" && (console.warn(`Property "env.wasm.simd" is set to unknown value "${r2}". Reset it to \`false\` and ignore SIMD feature checking.`), Y.wasm.simd = false), typeof Y.wasm.proxy != "boolean" && (Y.wasm.proxy = false), typeof Y.wasm.trace != "boolean" && (Y.wasm.trace = false), typeof Y.wasm.numThreads != "number" || !Number.isInteger(Y.wasm.numThreads) || Y.wasm.numThreads <= 0) if (typeof self < "u" && !self.crossOriginIsolated) Y.wasm.numThreads = 1;
    else {
      let t2 = typeof navigator > "u" ? or("node:os").cpus().length : navigator.hardwareConcurrency;
      Y.wasm.numThreads = Math.min(4, Math.ceil((t2 || 1) / 2));
    }
  }, Wt = class {
    async init(t2) {
      ko(), await Io(), await Lo(t2);
    }
    async createInferenceSessionHandler(t2, a2) {
      No(a2);
      let u2 = new kt();
      return await u2.loadModel(t2, a2), u2;
    }
    async createLoraAdapterHandler(t2) {
      let a2 = new qe();
      return await a2.loadAdapter(t2), a2;
    }
  }, Gs = new Wt();
});
Te();
Te();
Te();
var Kn = "1.31.1";
{
  let r2 = (Go(), ar(Wo)).wasmBackend;
  et("cpu", r2, 10), et("wasm", r2, 10);
}
Object.defineProperty(Y.versions, "web", { value: Kn, enumerable: true });

// src/hmer/raster.ts
var IMG_H = 128;
var MAXW = 1024;
var LINE_W = 3;
var f32 = Math.fround;
var roundUp = (f2) => f2 >= 0 ? Math.floor(f2 + 0.5) : -Math.floor(Math.abs(f2) + 0.5);
var roundDown = (f2) => f2 >= 0 ? Math.ceil(f2 - 0.5) : -Math.ceil(Math.abs(f2) - 0.5);
var roundf = (f2) => f2 >= 0 ? Math.floor(f2 + 0.5) : -Math.floor(-f2 + 0.5);
function edge(x0, y0, x1, y1) {
  const e2 = { xmin: Math.min(x0, x1), xmax: Math.max(x0, x1), ymin: Math.min(y0, y1), ymax: Math.max(y0, y1), d: 0, dx: 0, x0, y0 };
  if (y0 !== y1) {
    e2.dx = f32((x1 - x0) / (y1 - y0));
    e2.d = y0 === e2.ymin ? 1 : -1;
  }
  return e2;
}
var Img = class {
  constructor(w2, h2) {
    this.w = w2;
    this.h = h2;
    this.px = new Uint8Array(w2 * h2);
  }
  point(x2, y2) {
    if (x2 >= 0 && x2 < this.w && y2 >= 0 && y2 < this.h) this.px[y2 * this.w + x2] = 255;
  }
  hline(x0, y2, x1) {
    if (y2 < 0 || y2 >= this.h) return;
    if (x0 < 0) x0 = 0;
    else if (x0 >= this.w) return;
    if (x1 < 0) return;
    else if (x1 >= this.w) x1 = this.w - 1;
    if (x0 <= x1) this.px.fill(255, y2 * this.w + x0, y2 * this.w + x1 + 1);
  }
  /** polygon_generic (no alpha, no even-odd). */
  polygon(es) {
    const table = [];
    let ymin = this.h - 1, ymax = 0;
    for (const e2 of es) {
      if (ymin > e2.ymin) ymin = e2.ymin;
      if (ymax < e2.ymax) ymax = e2.ymax;
      if (e2.ymin === e2.ymax) {
        this.hline(e2.xmin, e2.ymin, e2.xmax);
        continue;
      }
      table.push(e2);
    }
    if (ymin < 0) ymin = 0;
    if (ymax > this.h) ymax = this.h;
    const xx = [];
    for (; ymin <= ymax; ymin++) {
      xx.length = 0;
      for (let i2 = 0; i2 < table.length; i2++) {
        const cur = table[i2];
        if (ymin < cur.ymin || ymin > cur.ymax) continue;
        xx.push(f32(f32((ymin - cur.y0) * cur.dx) + cur.x0));
        if (ymin === cur.ymax && ymin < ymax) {
          xx.push(xx[xx.length - 1]);
        } else if ((ymin === cur.ymin || ymin === cur.ymax) && cur.dx !== 0) {
          for (let k3 = 0; k3 < i2; k3++) {
            const o2 = table[k3];
            if (ymin !== o2.ymin && ymin !== o2.ymax || o2.dx === 0) continue;
            if (roundf(xx[xx.length - 1]) === roundf(f32(f32((ymin - o2.y0) * o2.dx) + o2.x0))) {
              const off = ymin === cur.ymax ? -1 : 1;
              const adj = f32(f32((ymin + off - cur.y0) * cur.dx) + cur.x0);
              if (ymin + off >= o2.ymin && ymin + off <= o2.ymax) {
                const adjO = f32(f32((ymin + off - o2.y0) * o2.dx) + o2.x0);
                const j2 = xx.length - 1;
                if (xx[j2] > adj + 1 && xx[j2] > adjO + 1) xx[j2] = roundf(Math.max(adj, adjO)) + 1;
                else if (xx[j2] < adj - 1 && xx[j2] < adjO - 1) xx[j2] = roundf(Math.min(adj, adjO)) - 1;
                break;
              }
            }
          }
        }
      }
      xx.sort((a2, b2) => a2 - b2);
      for (let i2 = 1; i2 < xx.length; i2 += 2) this.hline(roundUp(xx[i2 - 1]), ymin, roundDown(xx[i2]));
    }
  }
  /** ImagingDrawWideLine. */
  wideLine(x0, y0, x1, y1, width) {
    const dx = x1 - x0, dy = y1 - y0;
    if (dx === 0 && dy === 0) {
      this.point(x0, y0);
      return;
    }
    const big = Math.hypot(dx, dy), small = (width - 1) / 2;
    const rMax = roundUp(small) / big, rMin = roundDown(small) / big;
    const dxmin = roundDown(rMin * dy), dxmax = roundDown(rMax * dy), dymin = roundDown(rMin * dx), dymax = roundDown(rMax * dx);
    const v2 = [[x0 - dxmin, y0 + dymax], [x1 - dxmin, y1 + dymax], [x1 + dxmax, y1 - dymin], [x0 + dxmax, y0 - dymin]];
    this.polygon([0, 1, 2, 3].map((i2) => edge(v2[i2][0], v2[i2][1], v2[(i2 + 1) % 4][0], v2[(i2 + 1) % 4][1])));
  }
};
function rasterize(strokes) {
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
  const ss = Array.from(strokes, (s2) => Array.from(s2, (p2) => [f32(p2[0]), f32(p2[1])]));
  for (const s2 of ss) for (const p2 of s2) {
    if (p2[0] < x0) x0 = p2[0];
    if (p2[0] > x1) x1 = p2[0];
    if (p2[1] < y0) y0 = p2[1];
    if (p2[1] > y1) y1 = p2[1];
  }
  if (!isFinite(x0)) throw new Error("no ink");
  const h2 = Math.max(f32(y1 - y0), 1e-3), w2 = Math.max(f32(x1 - x0), 1e-3);
  let sc = f32((IMG_H - 16) / h2);
  if (f32(w2 * sc) > MAXW - 16) sc = f32((MAXW - 16) / w2);
  let W2 = Math.trunc(Math.min(MAXW, Math.max(32, Math.ceil(f32(f32(w2 * sc) + 16)))));
  W2 = Math.floor((W2 + 15) / 16) * 16;
  const img = new Img(W2, IMG_H);
  const ox = 8, oy = f32(f32(IMG_H - f32(h2 * sc)) / 2);
  const at = (v2, v0, o2) => Math.trunc(f32(f32(f32(v2 - v0) * sc) + o2));
  for (const s2 of ss) {
    let q = s2.map((p2) => [at(p2[0], x0, ox), at(p2[1], y0, oy)]);
    if (q.length === 1) q = [q[0], q[0]];
    for (let i2 = 0; i2 + 1 < q.length; i2++) img.wideLine(q[i2][0], q[i2][1], q[i2 + 1][0], q[i2 + 1][1], LINE_W);
  }
  const data = new Float32Array(W2 * IMG_H);
  for (let i2 = 0; i2 < data.length; i2++) data[i2] = img.px[i2] / 255;
  return { data, width: W2, height: IMG_H };
}

// src/hmer/recognize.ts
var SOS = 1;
var EOS = 2;
var MAXLEN = 150;
var wasmSet = false;
var Recognizer = class _Recognizer {
  constructor(enc, dec, vocab) {
    this.enc = enc;
    this.dec = dec;
    this.vocab = vocab;
  }
  static async load(f2) {
    if (!wasmSet) {
      Y.wasm.wasmBinary = f2.wasm;
      Y.wasm.numThreads = 1;
      Y.wasm.proxy = false;
      wasmSet = true;
    }
    const opt = { executionProviders: ["wasm"], graphOptimizationLevel: "all" };
    const enc = await gs.create(new Uint8Array(f2.enc), opt);
    const dec = await gs.create(new Uint8Array(f2.dec), opt);
    return new _Recognizer(enc, dec, f2.vocab);
  }
  async run(strokes) {
    const t0 = performance.now();
    const r2 = rasterize(strokes);
    const img = new pe("float32", r2.data, [1, 1, r2.height, r2.width]);
    const mem = (await this.enc.run({ img })).mem;
    const ys2 = [SOS];
    try {
      for (let i2 = 0; i2 < MAXLEN; i2++) {
        const tok = new pe("int64", BigInt64Array.from(ys2, (v2) => BigInt(v2)), [1, ys2.length]);
        const out = (await this.dec.run({ tok, mem })).logits;
        const lg = out.data;
        let best = 0;
        for (let k3 = 1; k3 < lg.length; k3++) if (lg[k3] > lg[best]) best = k3;
        out.dispose();
        tok.dispose();
        if (best === EOS) break;
        ys2.push(best);
      }
    } finally {
      mem.dispose();
      img.dispose();
    }
    const tokens = ys2.slice(1).filter((i2) => i2 > 2).map((i2) => this.vocab[i2]);
    return { tokens, tex: tokensToTex(tokens), ms: Math.round(performance.now() - t0), width: r2.width };
  }
  async dispose() {
    await this.enc.release();
    await this.dec.release();
  }
};
function tokensToTex(tokens) {
  let s2 = "";
  for (const t2 of tokens) {
    if (s2 && /\\[A-Za-z]+$/.test(s2) && /^[A-Za-z]/.test(t2)) s2 += " ";
    s2 += t2;
  }
  return s2;
}
function texTokens(tex) {
  var _a;
  return (_a = tex.match(/\\[A-Za-z]+|\\.|[^\s]/g)) != null ? _a : [];
}

// src/hmer/service.ts
var MODEL_FILES = { enc: "enc.onnx", dec: "dec.onnx", vocab: "vocab.json", wasm: "ort-wasm-simd-threaded.wasm", info: "model.json" };
var HmerService = class {
  constructor(app, settings, pluginDir) {
    this.app = app;
    this.settings = settings;
    this.pluginDir = pluginDir;
    this.loading = null;
    this.current = null;
    this.gen = 0;
    /** The model is in memory (the next recognition starts right away). */
    this.loaded = false;
    this.info = {};
  }
  modelDir() {
    return (0, import_obsidian4.normalizePath)(this.settings().hmerDir.trim() || `${this.pluginDir}/hmer`);
  }
  /** The recognizer, loading it on first use. A failed load is not cached, so fixing the files and retrying works. */
  recognizer() {
    if (!this.loading) {
      const gen = this.gen;
      const p2 = this.load(gen).then(
        ({ rec, info }) => {
          if (this.loading !== p2) {
            this.disposeSafe(rec);
            throw new Error(tr("\u6A21\u578B\u5DF2\u91CD\u7F6E\uFF0C\u8BF7\u91CD\u8BD5", "Model was reset, please try again"));
          }
          this.current = rec;
          this.info = info;
          this.loaded = true;
          return rec;
        },
        (e2) => {
          if (this.loading === p2) this.loading = null;
          throw e2;
        }
      );
      this.loading = p2;
    }
    return this.loading;
  }
  /** Drop the loaded model (the folder setting changed). */
  reset() {
    const l2 = this.loading;
    const rec = this.current;
    this.gen++;
    this.current = null;
    this.loading = null;
    this.loaded = false;
    this.info = {};
    void (l2 == null ? void 0 : l2.catch(() => void 0));
    this.disposeSafe(rec);
  }
  disposeSafe(rec) {
    if (!rec) return;
    try {
      void Promise.resolve(rec.dispose()).catch(() => void 0);
    } catch (e2) {
    }
  }
  async load(gen) {
    const dir = this.modelDir(), a2 = this.app.vault.adapter;
    const missing = [];
    for (const f2 of [MODEL_FILES.enc, MODEL_FILES.dec, MODEL_FILES.vocab, MODEL_FILES.wasm]) if (!await a2.exists(`${dir}/${f2}`)) missing.push(f2);
    if (missing.length) throw new Error(tr(`\u6A21\u578B\u6587\u4EF6\u5939 ${dir} \u91CC\u7F3A\u5C11\uFF1A${missing.join(", ")}`, `Missing in the model folder ${dir}: ${missing.join(", ")}`));
    const [wasm, enc, dec, vocabTxt] = await Promise.all([
      a2.readBinary(`${dir}/${MODEL_FILES.wasm}`),
      a2.readBinary(`${dir}/${MODEL_FILES.enc}`),
      a2.readBinary(`${dir}/${MODEL_FILES.dec}`),
      a2.read(`${dir}/${MODEL_FILES.vocab}`)
    ]);
    let info = {};
    try {
      info = await a2.exists(`${dir}/${MODEL_FILES.info}`) ? JSON.parse(await a2.read(`${dir}/${MODEL_FILES.info}`)) : {};
    } catch (e2) {
      info = {};
    }
    if (gen !== this.gen) throw new Error(tr("\u6A21\u578B\u5DF2\u91CD\u7F6E\uFF0C\u8BF7\u91CD\u8BD5", "Model was reset, please try again"));
    const rec = await Recognizer.load({ wasm, enc, dec, vocab: JSON.parse(vocabTxt) });
    return { rec, info };
  }
  /** Save one sample: the handwriting, what the model said and the LaTeX that was finally kept. */
  async saveSample(hw, finalTex, canvasPath) {
    var _a;
    if (!this.settings().hmerSamples) return false;
    const pred = hw.rec.tokens.join(" ");
    const exact = texTokens(finalTex).join(" ") === texTokens(hw.rec.tex).join(" ");
    const d2 = /* @__PURE__ */ new Date(), pad = (n2, l2 = 2) => String(n2).padStart(l2, "0");
    const stamp = `${d2.getFullYear()}${pad(d2.getMonth() + 1)}${pad(d2.getDate())}-${pad(d2.getHours())}${pad(d2.getMinutes())}${pad(d2.getSeconds())}-${pad(d2.getMilliseconds(), 3)}`;
    const sample = {
      v: 1,
      time: d2.toISOString(),
      device: import_obsidian4.Platform.isMobile ? "mobile" : "desktop",
      model: (_a = this.info.name) != null ? _a : null,
      pred,
      // model tokens, space separated
      predTex: hw.rec.tex,
      tex: finalTex,
      // automatic recognition stores the model output here
      exact,
      // the prediction was kept unchanged
      ms: hw.rec.ms,
      canvas: canvasPath,
      // One file per sample (no shared file that two synced devices could both edit). Points: x, y, pressure.
      strokes: hw.strokes.map((s2) => s2.points.map((p2) => [Math.round(p2[0] * 100) / 100, Math.round(p2[1] * 100) / 100, Math.round(p2[2] * 1e3) / 1e3]))
    };
    const dir = (0, import_obsidian4.normalizePath)(this.settings().hmerSampleDir.trim() || "Pen Canvas samples"), a2 = this.app.vault.adapter;
    try {
      if (!await a2.exists(dir)) {
        try {
          await a2.mkdir(dir);
        } catch (e2) {
          if (!await a2.exists(dir)) throw e2;
        }
      }
      await a2.write(`${dir}/${stamp}-${Math.random().toString(36).slice(2, 10)}.json`, JSON.stringify(sample));
      return true;
    } catch (e2) {
      console.error("[pen-canvas] saving sample failed", e2);
      new import_obsidian4.Notice(tr("\u4FDD\u5B58\u8BC6\u522B\u6837\u672C\u5931\u8D25\uFF1A", "Could not save the recognition sample: ") + String(e2));
      return false;
    }
  }
  /** Fraction of samples saved unchanged (all, and the latest 50). */
  async stats() {
    var _a;
    const dir = (0, import_obsidian4.normalizePath)(this.settings().hmerSampleDir.trim() || "Pen Canvas samples"), a2 = this.app.vault.adapter;
    if (!await a2.exists(dir)) return tr(`\u8FD8\u6CA1\u6709\u6837\u672C\uFF08${dir}\uFF09`, `No samples yet (${dir})`);
    const files = (await a2.list(dir)).files.filter((f2) => f2.endsWith(".json")).sort();
    const rows2 = [];
    for (const f2 of files) {
      try {
        const s2 = JSON.parse(await a2.read(f2));
        rows2.push({ exact: !!s2.exact, ms: (_a = s2.ms) != null ? _a : 0 });
      } catch (e2) {
      }
    }
    if (!rows2.length) return tr(`\u8FD8\u6CA1\u6709\u6837\u672C\uFF08${dir}\uFF09`, `No samples yet (${dir})`);
    const pct = (r2) => `${Math.round(100 * r2.filter((x2) => x2.exact).length / r2.length)}%`;
    const last = rows2.slice(-50), ms = Math.round(rows2.reduce((t2, r2) => t2 + r2.ms, 0) / rows2.length);
    return tr(
      `\u6837\u672C ${rows2.length} \u6761\uFF0C\u8BC6\u522B\u7ED3\u679C\u672A\u6539\u52A8\u76F4\u63A5\u7528\u7684 ${pct(rows2)}\uFF1B\u6700\u8FD1 ${last.length} \u6761 ${pct(last)}\u3002\u5E73\u5747\u8BC6\u522B\u7528\u65F6 ${ms} ms\u3002`,
      `${rows2.length} samples, prediction kept unchanged: ${pct(rows2)}; latest ${last.length}: ${pct(last)}. Average recognition time ${ms} ms.`
    );
  }
};

// src/main.ts
var newLabel = () => tr("\u65B0\u5EFA\u624B\u5199\u753B\u5E03", "New pen canvas");
var PenCanvasPlugin = class extends import_obsidian5.Plugin {
  constructor() {
    super(...arguments);
    this.settings = { ...DEFAULT_SETTINGS };
  }
  async onload() {
    var _a;
    await this.loadSettings();
    setLang(this.settings.lang);
    this.hmer = new HmerService(this.app, () => this.settings, (_a = this.manifest.dir) != null ? _a : `${this.app.vault.configDir}/plugins/${this.manifest.id}`);
    this.registerView(VIEW_TYPE, (leaf) => new PenCanvasView(leaf, this));
    this.registerExtensions([EXT], VIEW_TYPE);
    this.addRibbonIcon("pen-tool", newLabel(), () => {
      void this.createCanvas();
    });
    this.addCommand({ id: "new-canvas", name: newLabel(), callback: () => {
      void this.createCanvas();
    } });
    this.addCommand({
      id: "diagnostics",
      name: tr("\u663E\u793A\u624B\u5199\u8F93\u5165\u8BCA\u65AD\u4FE1\u606F", "Show pen input diagnostics"),
      checkCallback: (checking) => {
        const v2 = this.app.workspace.getActiveViewOfType(PenCanvasView);
        if (!v2) return false;
        if (!checking) v2.showDiagnostics();
        return true;
      }
    });
    this.addCommand({
      id: "recognize-formula",
      name: tr("\u628A\u9009\u4E2D\u7684\u624B\u5199\u8BC6\u522B\u4E3A\u516C\u5F0F", "Recognize selected handwriting as a formula"),
      checkCallback: (checking) => {
        const v2 = this.app.workspace.getActiveViewOfType(PenCanvasView);
        if (!v2) return false;
        if (!checking) void v2.recognizeSelection();
        return true;
      }
    });
    this.addCommand({
      id: "recognition-stats",
      name: tr("\u624B\u5199\u516C\u5F0F\u8BC6\u522B\uFF1A\u6837\u672C\u7EDF\u8BA1", "Handwriting formulas: sample statistics"),
      callback: () => {
        void this.hmer.stats().then((m2) => new import_obsidian5.Notice(m2, 1e4));
      }
    });
    this.registerEvent(this.app.workspace.on("file-menu", (menu, file, source) => {
      try {
        const folder = file instanceof import_obsidian5.TFolder ? file : file.parent;
        if (!folder) return;
        menu.addItem((item) => item.setTitle(newLabel()).setIcon("pen-tool").onClick(() => {
          void this.createCanvas(folder);
        }));
      } catch (e2) {
        console.error("[pen-canvas] file-menu handler failed", e2);
      }
    }));
    this.addSettingTab(new PenCanvasSettingTab(this.app, this));
  }
  async createCanvas(folder) {
    var _a;
    const active = this.app.workspace.getActiveFile();
    const parent = folder != null ? folder : this.app.fileManager.getNewFileParent((_a = active == null ? void 0 : active.path) != null ? _a : "");
    const dir = parent.isRoot() ? "" : parent.path + "/";
    const base = tr("\u624B\u5199\u753B\u5E03", "Pen canvas");
    let i2 = 0;
    while (this.app.vault.getAbstractFileByPath((0, import_obsidian5.normalizePath)(`${dir}${base}${i2 ? " " + i2 : ""}.${EXT}`))) i2++;
    const path = (0, import_obsidian5.normalizePath)(`${dir}${base}${i2 ? " " + i2 : ""}.${EXT}`);
    const file = await this.app.vault.create(path, serialize(emptyDoc(this.newBackground(), this.settings.defaultPattern)));
    await this.app.workspace.getLeaf(true).openFile(file);
  }
  async setLeftHand(on) {
    this.settings.leftHand = on;
    await this.saveSettings();
    this.app.workspace.getLeavesOfType(VIEW_TYPE).forEach((l2) => {
      if (l2.view instanceof PenCanvasView) l2.view.applyLeftHand();
    });
  }
  /** Background for a new canvas: the last one picked, or black/white following the theme. */
  newBackground() {
    if (this.settings.bgChosen) return this.settings.defaultBackground;
    return activeDocument.body.classList.contains("theme-dark") ? DARK_BG : "#ffffff";
  }
  async loadSettings() {
    this.settings = { ...DEFAULT_SETTINGS, ...await this.loadData() };
  }
  async saveSettings() {
    await this.saveData(this.settings);
  }
};
function rows() {
  return [
    { key: "leftHand", name: tr("\u5DE6\u624B\u6A21\u5F0F", "Left-hand mode"), desc: tr("\u5706\u76D8\u5185\u5708\u7684\u6309\u952E\u5DE6\u53F3\u955C\u50CF\uFF08\u4F4D\u7F6E\u548C\u5916\u5708\u6ED1\u6761\u4E0D\u53D8\uFF09\u3002\u4E5F\u53EF\u4EE5\u5728\u5706\u76D8\u201C\xB7\xB7\xB7\u201D\u83DC\u5355\u91CC\u5207\u6362\u3002", `Mirrors the keys of the disc menu left to right (its position and the outer sliders stay). Also in the disc's "\xB7\xB7\xB7" menu.`) },
    { key: "penOnly", name: tr("\u53EA\u7528\u7B14\u753B\u753B", "Draw with pen only"), desc: tr("\u5F00\u542F\u540E\u624B\u6307\u53EA\u7528\u6765\u5E73\u79FB/\u7F29\u653E\uFF0C\u7B14\u624D\u753B\u753B\uFF08\u9632\u8BEF\u89E6\uFF09\u3002", "Fingers only pan and zoom; only the pen draws (avoids accidental marks).") },
    { key: "thinning", name: tr("\u538B\u611F\u53D8\u7EC6\u7A0B\u5EA6 (thinning)", "Pressure thinning"), desc: tr("0 = \u4E0D\u53D7\u538B\u529B\u5F71\u54CD\uFF0C1 = \u53D8\u5316\u6700\u5927\u3002", "0 = width ignores pressure, 1 = strongest effect."), slider: [0, 1, 0.05] },
    { key: "pressureGamma", name: tr("\u538B\u611F\u66F2\u7EBF", "Pressure curve"), desc: tr("<1 \u8F7B\u538B\u5C31\u7C97\uFF0C>1 \u8981\u7528\u529B\u624D\u7C97\u3002", "Below 1: light pressure already gives thick lines. Above 1: press harder for thick lines."), slider: [0.3, 2.5, 0.05] },
    { key: "smoothing", name: tr("\u8F6E\u5ED3\u5E73\u6ED1 (smoothing)", "Edge smoothing"), slider: [0, 1, 0.05] },
    { key: "streamline", name: tr("\u9632\u6296 (streamline)", "Stabilizer (streamline)"), desc: tr("\u8D8A\u5927\u8D8A\u987A\uFF0C\u4F46\u7B14\u8FF9\u4F1A\u66F4\u660E\u663E\u5730\u843D\u540E\u7B14\u5C16\u3002", "Higher is smoother, but the line trails further behind the pen tip."), slider: [0, 0.9, 0.05] },
    { key: "prediction", name: tr("\u7B14\u5C16\u9884\u6D4B", "Pen tip prediction"), desc: tr("\u7528 getPredictedEvents \u63D0\u524D\u753B\u4E00\u5C0F\u6BB5\uFF0C\u51CF\u5C11\u89C6\u89C9\u5EF6\u8FDF\uFF1B\u62AC\u7B14\u540E\u9884\u6D4B\u90E8\u5206\u88AB\u4E22\u5F03\u3002", "Draws a short predicted piece ahead of the pen (getPredictedEvents) to hide latency. The prediction is dropped when you lift the pen.") },
    { key: "desynchronized", name: tr("\u4F4E\u5EF6\u8FDF\u753B\u5E03 (desynchronized)", "Low-latency canvas (desynchronized)"), desc: tr("\u91CD\u65B0\u6253\u5F00\u753B\u5E03\u540E\u751F\u6548\u3002\u82E5\u51FA\u73B0\u6495\u88C2\u6216\u95EA\u70C1\u53EF\u5173\u95ED\u3002", "Applies after reopening the canvas. Turn off if you see tearing or flicker.") },
    { key: "snap", name: tr("\u5BF9\u9F50\u5438\u9644", "Snapping"), desc: tr("\u753B\u5F62\u72B6\u3001\u79FB\u52A8\u9009\u4E2D\u5185\u5BB9\u65F6\uFF0C\u5438\u9644\u5230\u5176\u4ED6\u5F62\u72B6\u7684\u8FB9\u548C\u4E2D\u7EBF\u5E76\u663E\u793A\u53C2\u8003\u7EBF\uFF08\u624B\u5199\u7B14\u753B\u4E0D\u53C2\u4E0E\uFF09\u3002\u62D6\u692D\u5706/\u77E9\u5F62\u65F6\u4F1A\u5728 1:1\u30014:3\u30012:1 \u7B49\u6BD4\u4F8B\u505C\u4E00\u4E0B\uFF0C\u76F4\u7EBF/\u7BAD\u5934\u5728 45\xB0 \u500D\u6570\u505C\u4E00\u4E0B\u3002", "When drawing shapes or moving a selection, snap to the edges and centre lines of other shapes and show guides (handwriting is ignored). Ellipses and rectangles pause at 1:1, 4:3, 2:1 and similar ratios; lines and arrows at multiples of 45\xB0.") },
    { key: "fillGap", name: tr("\u586B\u5145\u5C01\u53E3\u95F4\u9699\uFF08\u50CF\u7D20\uFF09", "Fill gap tolerance (px)"), desc: tr("\u7EBF\u6761\u4E4B\u95F4\u5C0F\u4E8E\u8FD9\u4E2A\u8DDD\u79BB\u7684\u7F3A\u53E3\uFF0C\u586B\u5145\u65F6\u5F53\u4F5C\u5C01\u95ED\u30020 = \u5FC5\u987B\u5B8C\u5168\u5C01\u53E3\u3002", "Gaps between lines smaller than this count as closed when filling. 0 = the area must be fully closed."), slider: [0, 20, 1] },
    { key: "glFill", name: tr("GPU \u6E32\u67D3\u586B\u5145 (WebGL)", "GPU fills (WebGL)"), desc: tr("\u586B\u5145\u7528\u663E\u5361\u7ED8\u5236\uFF0C\u5927\u91CF\u56FE\u6848\u586B\u5145\u65F6\u66F4\u6D41\u7545\u3001\u653E\u5927\u4E0D\u7CCA\u3002\u91CD\u65B0\u6253\u5F00\u753B\u5E03\u540E\u751F\u6548\uFF1B\u82E5\u663E\u793A\u5F02\u5E38\u53EF\u5173\u95ED\uFF0C\u6539\u56DE\u539F\u6765\u7684\u65B9\u5F0F\u3002", "Draws fills on the GPU: smoother with many pattern fills and sharp when zoomed. Applies after reopening the canvas; turn off if fills look wrong.") }
  ];
}
function hmerRows() {
  return [
    { key: "hmerEnabled", name: tr("\u624B\u5199\u516C\u5F0F\u8BC6\u522B", "Handwriting formula recognition"), desc: tr("\u7528\u9009\u62E9\u5DE5\u5177\u6846\u9009\u624B\u5199\u7684\u516C\u5F0F\u540E\uFF0C\u65C1\u8FB9\u4F1A\u51FA\u73B0\u201C\u8BC6\u522B\u516C\u5F0F\u201D\u6309\u94AE\u3002\u8BC6\u522B\u5728\u672C\u673A\u8FD0\u884C\uFF08\u81EA\u5DF1\u8BAD\u7EC3\u7684\u6A21\u578B\uFF09\uFF0C\u4E0D\u8054\u7F51\u3002", 'After selecting handwritten maths with the select tool, a "Recognize" button appears next to it. Runs on this device (our own model), no network.') },
    { key: "hmerDir", name: tr("\u6A21\u578B\u6587\u4EF6\u5939", "Model folder"), desc: tr("\u5E93\u5185\u8DEF\u5F84\uFF0C\u91CC\u9762\u8981\u6709 enc.onnx\u3001dec.onnx\u3001vocab.json\u3001ort-wasm-simd-threaded.wasm\u3002\u7559\u7A7A = \u63D2\u4EF6\u6587\u4EF6\u5939\u4E0B\u7684 hmer\u3002", "Vault path containing enc.onnx, dec.onnx, vocab.json and ort-wasm-simd-threaded.wasm. Empty = the hmer folder inside the plugin folder."), placeholder: ".obsidian/plugins/pen-canvas/hmer" },
    { key: "hmerKeepInk", name: tr("\u8BC6\u522B\u540E\u4FDD\u7559\u624B\u5199\u7B14\u8FF9", "Keep the handwriting after recognition"), desc: tr("\u9ED8\u8BA4\u7528\u516C\u5F0F\u66FF\u6362\u624B\u5199\uFF08\u53EF\u64A4\u9500\uFF09\u3002", "By default the formula replaces the handwriting (undo brings it back).") },
    { key: "hmerSamples", name: tr("\u4FDD\u5B58\u8BC6\u522B\u6837\u672C", "Save recognition samples"), desc: tr("\u8BC6\u522B\u6210\u529F\u540E\uFF0C\u628A\u624B\u5199\u7B14\u8FF9\u548C\u8BC6\u522B\u51FA\u7684 LaTeX \u5B58\u6210\u4E00\u4E2A JSON \u6587\u4EF6\u3002\u4E4B\u540E\u7F16\u8F91\u516C\u5F0F\u4E0D\u4F1A\u4FEE\u6539\u6837\u672C\u3002", "Save the strokes and recognized LaTeX as a JSON file after each successful recognition. Later formula edits leave the sample unchanged.") },
    { key: "hmerSampleDir", name: tr("\u6837\u672C\u6587\u4EF6\u5939", "Sample folder"), desc: tr("\u5E93\u5185\u8DEF\u5F84\u3002", "Vault path."), placeholder: "Pen Canvas samples" }
  ];
}
var langName = () => tr("\u754C\u9762\u8BED\u8A00", "Language");
var langDesc = () => tr("\u9ED8\u8BA4\u8DDF\u968F Obsidian \u7684\u8BED\u8A00\u3002\u91CD\u65B0\u6253\u5F00\u753B\u5E03\u540E\u751F\u6548\uFF08\u547D\u4EE4\u540D\u8981\u91CD\u542F Obsidian\uFF09\uFF1B\u8BBE\u7F6E\u9875\u82E5\u6CA1\u7ACB\u5373\u5207\u6362\uFF0C\u91CD\u65B0\u6253\u5F00\u5373\u53EF\u3002", "Follows Obsidian's language by default. Applies to canvases opened afterwards (command names after restarting Obsidian). If this page does not switch right away, reopen it.");
var langOptions = () => ({ auto: tr("\u8DDF\u968F Obsidian", "Follow Obsidian"), zh: "\u4E2D\u6587", en: "English" });
var noteName = () => tr("\u7B14\u8FF9\u53C2\u6570\u53EA\u5F71\u54CD\u4E4B\u540E\u753B\u7684\u65B0\u7B14\u753B", "Stroke settings only affect new strokes");
var noteDesc = () => tr("\u65E7\u7B14\u753B\u6309\u5404\u81EA\u4FDD\u5B58\u7684\u53C2\u6570\u6E32\u67D3\uFF0C\u6240\u4EE5\u5728\u7535\u8111\u548C\u5E73\u677F\u4E0A\u770B\u8D77\u6765\u4E00\u81F4\u3002", "Existing strokes keep the settings they were drawn with, so they look the same on every device.");
var bgName = () => tr("\u65B0\u753B\u5E03\u9ED8\u8BA4\u80CC\u666F\u8272", "Default background for new canvases");
var bgDesc = () => tr("\u9ED8\u8BA4\u8DDF\u968F\u4E3B\u9898\uFF08\u6697\u8272\u4E3B\u9898\u9ED1\u5E95\u3001\u4EAE\u8272\u4E3B\u9898\u767D\u5E95\uFF09\uFF1B\u5728\u753B\u5E03\u91CC\u9009\u8FC7\u80CC\u666F\u8272\u540E\u4F1A\u8BB0\u4F4F\u4E0A\u6B21\u7684\u9009\u62E9\u3002", "Follows the theme by default (dark theme: black, light theme: white). Once you pick a background in a canvas, that choice is remembered.");
var PenCanvasSettingTab = class extends import_obsidian5.PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }
  /** Writes one setting and its side effects; shared by both settings UIs. Returns true when the tab must be rebuilt. */
  apply(key, value) {
    const s2 = this.plugin.settings;
    if (key === "leftHand") {
      void this.plugin.setLeftHand(value === true);
      return false;
    }
    s2[key] = value;
    if (key === "lang") setLang(s2.lang);
    if (key === "hmerDir") this.plugin.hmer.reset();
    void this.plugin.saveSettings();
    return key === "lang";
  }
  background(setting) {
    const s2 = this.plugin.settings;
    setting.addColorPicker((c2) => {
      c2.setValue(this.plugin.newBackground()).onChange((v2) => {
        s2.defaultBackground = v2;
        s2.bgChosen = true;
        void this.plugin.saveSettings();
      });
      setting.addExtraButton((b2) => b2.setIcon("rotate-ccw").setTooltip(tr("\u6062\u590D\u8DDF\u968F\u4E3B\u9898", "Follow the theme again")).onClick(() => {
        s2.bgChosen = false;
        void this.plugin.saveSettings();
        c2.setValue(this.plugin.newBackground());
      }));
    });
  }
  // Obsidian 1.13 and later: declarative settings (also indexed by the settings search).
  getSettingDefinitions() {
    const stroke = rows().map((r2) => ({
      name: r2.name,
      desc: r2.desc,
      control: r2.slider ? { type: "slider", key: r2.key, min: r2.slider[0], max: r2.slider[1], step: r2.slider[2] } : { type: "toggle", key: r2.key }
    }));
    return [
      { name: langName(), desc: langDesc(), control: { type: "dropdown", key: "lang", options: langOptions() } },
      { name: noteName(), desc: noteDesc(), searchable: false },
      ...stroke,
      { name: bgName(), desc: bgDesc(), render: (setting) => this.background(setting) },
      ...hmerRows().map((r2) => ({
        name: r2.name,
        desc: r2.desc,
        control: "placeholder" in r2 ? { type: "text", key: r2.key, placeholder: r2.placeholder } : { type: "toggle", key: r2.key }
      }))
    ];
  }
  getControlValue(key) {
    return this.plugin.settings[key];
  }
  // No update() here: it only exists on 1.13+, and the review bot rejects it at minAppVersion 1.8.7. A language change
  // relabels this page the next time it is opened.
  setControlValue(key, value) {
    this.apply(key, value);
  }
  // Obsidian older than 1.13: imperative fallback with the same rows.
  display() {
    this.build();
  }
  build() {
    const { containerEl } = this;
    containerEl.empty();
    const s2 = this.plugin.settings;
    new import_obsidian5.Setting(containerEl).setName(langName()).setDesc(langDesc()).addDropdown((d2) => d2.addOptions(langOptions()).setValue(this.plugin.settings.lang).onChange((v2) => {
      if (this.apply("lang", v2)) this.build();
    }));
    new import_obsidian5.Setting(containerEl).setName(noteName()).setDesc(noteDesc());
    for (const r2 of rows()) {
      const row = new import_obsidian5.Setting(containerEl).setName(r2.name);
      if (r2.desc) row.setDesc(r2.desc);
      const sl = r2.slider;
      if (sl) row.addSlider((c2) => c2.setLimits(sl[0], sl[1], sl[2]).setValue(s2[r2.key]).onChange((v2) => {
        this.apply(r2.key, v2);
      }));
      else row.addToggle((c2) => c2.setValue(s2[r2.key]).onChange((v2) => {
        this.apply(r2.key, v2);
      }));
    }
    this.background(new import_obsidian5.Setting(containerEl).setName(bgName()).setDesc(bgDesc()));
    for (const r2 of hmerRows()) {
      const row = new import_obsidian5.Setting(containerEl).setName(r2.name).setDesc(r2.desc);
      if ("placeholder" in r2) row.addText((c2) => c2.setPlaceholder(r2.placeholder).setValue(s2[r2.key]).onChange((v2) => {
        this.apply(r2.key, v2);
      }));
      else row.addToggle((c2) => c2.setValue(s2[r2.key]).onChange((v2) => {
        this.apply(r2.key, v2);
      }));
    }
  }
};
/*! Bundled license information:

onnxruntime-web/dist/ort.wasm.bundle.min.mjs:
  (*!
   * ONNX Runtime Web v1.31.1
   * Copyright (c) Microsoft Corporation. All rights reserved.
   * Licensed under the MIT License.
   *)
*/
