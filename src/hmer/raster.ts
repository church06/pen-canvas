/**
 * Stroke rasterizer for the handwriting -> LaTeX model. It must produce the same image the model was trained and
 * validated on: hmer/train/train.py `rasterize(strokes, train=False)`, which draws with Pillow's
 * `ImageDraw.line(width=3)`. Pillow's wide-line code (libImaging/Draw.c: ImagingDrawWideLine + polygon_generic,
 * no anti-aliasing, coordinates truncated to int) is ported here, so the pixels match exactly.
 */

export const IMG_H = 128;
const MAXW = 1024;
const LINE_W = 3;

/** A stroke as a list of [x, y] (any extra entries, e.g. pressure, are ignored). */
export type RasterStroke = ArrayLike<number>[][] | number[][][];

export interface Raster { data: Float32Array; width: number; height: number }

const f32 = Math.fround;
const roundUp = (f: number) => (f >= 0 ? Math.floor(f + 0.5) : -Math.floor(Math.abs(f) + 0.5));
const roundDown = (f: number) => (f >= 0 ? Math.ceil(f - 0.5) : -Math.ceil(Math.abs(f) - 0.5));
/** C's roundf: halves away from zero. */
const roundf = (f: number) => (f >= 0 ? Math.floor(f + 0.5) : -Math.floor(-f + 0.5));

interface Edge { xmin: number; xmax: number; ymin: number; ymax: number; d: number; dx: number; x0: number; y0: number }

function edge(x0: number, y0: number, x1: number, y1: number): Edge {
	const e: Edge = { xmin: Math.min(x0, x1), xmax: Math.max(x0, x1), ymin: Math.min(y0, y1), ymax: Math.max(y0, y1), d: 0, dx: 0, x0, y0 };
	if (y0 !== y1) { e.dx = f32((x1 - x0) / (y1 - y0)); e.d = y0 === e.ymin ? 1 : -1; }
	return e;
}

class Img {
	readonly px: Uint8Array;
	constructor(readonly w: number, readonly h: number) { this.px = new Uint8Array(w * h); }
	point(x: number, y: number): void { if (x >= 0 && x < this.w && y >= 0 && y < this.h) this.px[y * this.w + x] = 255; }
	hline(x0: number, y: number, x1: number): void {
		if (y < 0 || y >= this.h) return;
		if (x0 < 0) x0 = 0; else if (x0 >= this.w) return;
		if (x1 < 0) return; else if (x1 >= this.w) x1 = this.w - 1;
		if (x0 <= x1) this.px.fill(255, y * this.w + x0, y * this.w + x1 + 1);
	}

	/** polygon_generic (no alpha, no even-odd). */
	polygon(es: Edge[]): void {
		const table: Edge[] = [];
		let ymin = this.h - 1, ymax = 0;
		for (const e of es) {
			if (ymin > e.ymin) ymin = e.ymin;
			if (ymax < e.ymax) ymax = e.ymax;
			if (e.ymin === e.ymax) { this.hline(e.xmin, e.ymin, e.xmax); continue; }
			table.push(e);
		}
		if (ymin < 0) ymin = 0;
		if (ymax > this.h) ymax = this.h;
		const xx: number[] = [];
		for (; ymin <= ymax; ymin++) {
			xx.length = 0;
			for (let i = 0; i < table.length; i++) {
				const cur = table[i];
				if (ymin < cur.ymin || ymin > cur.ymax) continue;
				xx.push(f32(f32((ymin - cur.y0) * cur.dx) + cur.x0));
				if (ymin === cur.ymax && ymin < ymax) {
					xx.push(xx[xx.length - 1]);
				} else if ((ymin === cur.ymin || ymin === cur.ymax) && cur.dx !== 0) {
					for (let k = 0; k < i; k++) {
						const o = table[k];
						if ((ymin !== o.ymin && ymin !== o.ymax) || o.dx === 0) continue;
						if (roundf(xx[xx.length - 1]) === roundf(f32(f32((ymin - o.y0) * o.dx) + o.x0))) {
							const off = ymin === cur.ymax ? -1 : 1;
							const adj = f32(f32((ymin + off - cur.y0) * cur.dx) + cur.x0);
							if (ymin + off >= o.ymin && ymin + off <= o.ymax) {
								const adjO = f32(f32((ymin + off - o.y0) * o.dx) + o.x0);
								const j = xx.length - 1;
								if (xx[j] > adj + 1 && xx[j] > adjO + 1) xx[j] = roundf(Math.max(adj, adjO)) + 1;
								else if (xx[j] < adj - 1 && xx[j] < adjO - 1) xx[j] = roundf(Math.min(adj, adjO)) - 1;
								break;
							}
						}
					}
				}
			}
			xx.sort((a, b) => a - b);
			for (let i = 1; i < xx.length; i += 2) this.hline(roundUp(xx[i - 1]), ymin, roundDown(xx[i]));
		}
	}

	/** ImagingDrawWideLine. */
	wideLine(x0: number, y0: number, x1: number, y1: number, width: number): void {
		const dx = x1 - x0, dy = y1 - y0;
		if (dx === 0 && dy === 0) { this.point(x0, y0); return; }
		const big = Math.hypot(dx, dy), small = (width - 1) / 2;
		const rMax = roundUp(small) / big, rMin = roundDown(small) / big;
		const dxmin = roundDown(rMin * dy), dxmax = roundDown(rMax * dy), dymin = roundDown(rMin * dx), dymax = roundDown(rMax * dx);
		const v = [[x0 - dxmin, y0 + dymax], [x1 - dxmin, y1 + dymax], [x1 + dxmax, y1 - dymin], [x0 + dxmax, y0 - dymin]];
		this.polygon([0, 1, 2, 3].map((i) => edge(v[i][0], v[i][1], v[(i + 1) % 4][0], v[(i + 1) % 4][1])));
	}
}

/**
 * train.py rasterize(strokes, train=False): ink scaled to 112 px high (or to fit 1008 px wide), 8 px left margin,
 * centred vertically, width rounded up to a multiple of 16 (32..1024). Returns 0..1 floats, ink = 1.
 */
export function rasterize(strokes: RasterStroke): Raster {
	// train.py runs this on float32 numpy values, so (NumPy 2 promotion rules) every step is float32 arithmetic.
	let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
	const ss = Array.from(strokes, (s) => Array.from(s, (p) => [f32(p[0]), f32(p[1])]));
	for (const s of ss) for (const p of s) {
		if (p[0] < x0) x0 = p[0]; if (p[0] > x1) x1 = p[0];
		if (p[1] < y0) y0 = p[1]; if (p[1] > y1) y1 = p[1];
	}
	if (!isFinite(x0)) throw new Error('no ink');
	const h = Math.max(f32(y1 - y0), 1e-3), w = Math.max(f32(x1 - x0), 1e-3);
	let sc = f32((IMG_H - 16) / h);
	if (f32(w * sc) > MAXW - 16) sc = f32((MAXW - 16) / w);
	let W = Math.trunc(Math.min(MAXW, Math.max(32, Math.ceil(f32(f32(w * sc) + 16)))));
	W = Math.floor((W + 15) / 16) * 16;
	const img = new Img(W, IMG_H);
	const ox = 8, oy = f32(f32(IMG_H - f32(h * sc)) / 2);
	const at = (v: number, v0: number, o: number) => Math.trunc(f32(f32(f32(v - v0) * sc) + o));
	for (const s of ss) {
		let q = s.map((p) => [at(p[0], x0, ox), at(p[1], y0, oy)]);
		if (q.length === 1) q = [q[0], q[0]];
		for (let i = 0; i + 1 < q.length; i++) img.wideLine(q[i][0], q[i][1], q[i + 1][0], q[i + 1][1], LINE_W);
	}
	const data = new Float32Array(W * IMG_H);
	for (let i = 0; i < data.length; i++) data[i] = img.px[i] / 255;
	return { data, width: W, height: IMG_H };
}
