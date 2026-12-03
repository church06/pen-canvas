import * as ort from 'onnxruntime-web/wasm';
import { rasterize, RasterStroke } from './raster';

/**
 * Handwriting -> LaTeX with our own model (hmer/train: DenseNet encoder + 3-layer transformer decoder, greedy
 * decoding exactly like train.py `greedy`). Runs on onnxruntime-web's CPU (WebAssembly) backend, single thread:
 * Obsidian (desktop and mobile) is not cross-origin isolated, so there is no SharedArrayBuffer for threads.
 */

const SOS = 1, EOS = 2, MAXLEN = 150;

export interface ModelFiles { wasm: ArrayBuffer; enc: ArrayBuffer; dec: ArrayBuffer; vocab: string[] }
export interface Recognition { tokens: string[]; tex: string; ms: number; width: number }

let wasmSet = false;

export class Recognizer {
	private constructor(private enc: ort.InferenceSession, private dec: ort.InferenceSession, readonly vocab: string[]) {}

	static async load(f: ModelFiles): Promise<Recognizer> {
		if (!wasmSet) {
			ort.env.wasm.wasmBinary = f.wasm; // never fetched from a URL: Obsidian plugins can only read files
			ort.env.wasm.numThreads = 1;
			ort.env.wasm.proxy = false;
			wasmSet = true;
		}
		const opt: ort.InferenceSession.SessionOptions = { executionProviders: ['wasm'], graphOptimizationLevel: 'all' };
		const enc = await ort.InferenceSession.create(new Uint8Array(f.enc), opt);
		const dec = await ort.InferenceSession.create(new Uint8Array(f.dec), opt);
		return new Recognizer(enc, dec, f.vocab);
	}

	async run(strokes: RasterStroke): Promise<Recognition> {
		const t0 = performance.now();
		const r = rasterize(strokes);
		const img = new ort.Tensor('float32', r.data, [1, 1, r.height, r.width]);
		const mem = (await this.enc.run({ img })).mem;
		const ys: number[] = [SOS];
		try {
			for (let i = 0; i < MAXLEN; i++) {
				const tok = new ort.Tensor('int64', BigInt64Array.from(ys, (v) => BigInt(v)), [1, ys.length]);
				const out = (await this.dec.run({ tok, mem })).logits;
				const lg = out.data as Float32Array;
				let best = 0;
				for (let k = 1; k < lg.length; k++) if (lg[k] > lg[best]) best = k;
				out.dispose();
				tok.dispose();
				if (best === EOS) break;
				ys.push(best);
			}
		} finally { mem.dispose(); img.dispose(); }
		const tokens = ys.slice(1).filter((i) => i > 2).map((i) => this.vocab[i]);
		return { tokens, tex: tokensToTex(tokens), ms: Math.round(performance.now() - t0), width: r.width };
	}

	async dispose(): Promise<void> { await this.enc.release(); await this.dec.release(); }
}

/** Join model tokens into readable LaTeX: a space only where it is needed (after a command, before a letter). */
export function tokensToTex(tokens: string[]): string {
	let s = '';
	for (const t of tokens) {
		if (s && /\\[A-Za-z]+$/.test(s) && /^[A-Za-z]/.test(t)) s += ' ';
		s += t;
	}
	return s;
}

/** Model tokens of a LaTeX string, for comparing a correction with the prediction (rough: commands, single chars). */
export function texTokens(tex: string): string[] {
	return tex.match(/\\[A-Za-z]+|\\.|[^\s]/g) ?? [];
}
