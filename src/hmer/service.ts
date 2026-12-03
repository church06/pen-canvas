import { App, Notice, Platform, normalizePath } from 'obsidian';
import type { PenSettings, StrokeItem } from '../types';
import { tr } from '../i18n';
import { Recognition, Recognizer, texTokens } from './recognize';

/** Files the model folder must contain. */
export const MODEL_FILES = { enc: 'enc.onnx', dec: 'dec.onnx', vocab: 'vocab.json', wasm: 'ort-wasm-simd-threaded.wasm', info: 'model.json' };

export interface ModelInfo { name?: string; [k: string]: unknown }

/** What a recognition started from, carried until the formula is confirmed (for replacing the ink and the sample). */
export interface HwContext { strokes: StrokeItem[]; rec: Recognition; color: string }

/**
 * Loads the model once (lazily, on the first recognition) and keeps it; saves samples. The model is not part of
 * main.js: its files (about 41 MB) sit in a folder of the vault, by default the plugin's own folder, so they reach
 * the tablet through the vault sync like the plugin itself.
 */
export class HmerService {
	private loading: Promise<Recognizer> | null = null;
	/** The model is in memory (the next recognition starts right away). */
	loaded = false;
	info: ModelInfo = {};

	constructor(private app: App, private settings: () => PenSettings, private pluginDir: string) {}

	modelDir(): string { return normalizePath(this.settings().hmerDir.trim() || `${this.pluginDir}/hmer`); }

	/** The recognizer, loading it on first use. A failed load is not cached, so fixing the files and retrying works. */
	recognizer(): Promise<Recognizer> {
		this.loading ??= this.load().then((r) => { this.loaded = true; return r; }, (e) => { this.loading = null; throw e; });
		return this.loading;
	}

	/** Drop the loaded model (the folder setting changed). */
	reset(): void {
		const l = this.loading;
		this.loading = null;
		this.loaded = false;
		void l?.then((r) => r.dispose(), () => undefined);
	}

	private async load(): Promise<Recognizer> {
		const dir = this.modelDir(), a = this.app.vault.adapter;
		const missing: string[] = [];
		for (const f of [MODEL_FILES.enc, MODEL_FILES.dec, MODEL_FILES.vocab, MODEL_FILES.wasm]) if (!(await a.exists(`${dir}/${f}`))) missing.push(f);
		if (missing.length) throw new Error(tr(`模型文件夹 ${dir} 里缺少：${missing.join(', ')}`, `Missing in the model folder ${dir}: ${missing.join(', ')}`));
		const [wasm, enc, dec, vocabTxt] = await Promise.all([
			a.readBinary(`${dir}/${MODEL_FILES.wasm}`), a.readBinary(`${dir}/${MODEL_FILES.enc}`), a.readBinary(`${dir}/${MODEL_FILES.dec}`), a.read(`${dir}/${MODEL_FILES.vocab}`),
		]);
		try { this.info = (await a.exists(`${dir}/${MODEL_FILES.info}`)) ? JSON.parse(await a.read(`${dir}/${MODEL_FILES.info}`)) as ModelInfo : {}; } catch { this.info = {}; }
		return Recognizer.load({ wasm, enc, dec, vocab: JSON.parse(vocabTxt) as string[] });
	}

	/** Save one sample: the handwriting, what the model said and the LaTeX that was finally kept. */
	async saveSample(hw: HwContext, finalTex: string, canvasPath: string | null): Promise<boolean> {
		if (!this.settings().hmerSamples) return false;
		const pred = hw.rec.tokens.join(' ');
		const exact = texTokens(finalTex).join(' ') === texTokens(hw.rec.tex).join(' ');
		const d = new Date(), pad = (n: number, l = 2) => String(n).padStart(l, '0');
		const stamp = `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${pad(d.getHours())}${pad(d.getMinutes())}${pad(d.getSeconds())}-${pad(d.getMilliseconds(), 3)}`;
		const sample = {
			v: 1,
			time: d.toISOString(),
			device: Platform.isMobile ? 'mobile' : 'desktop',
			model: this.info.name ?? null,
			pred, // model tokens, space separated
			predTex: hw.rec.tex,
			tex: finalTex, // what was kept (corrected by hand when the prediction was wrong)
			exact, // the prediction was kept unchanged
			ms: hw.rec.ms,
			canvas: canvasPath,
			// One file per sample (no shared file that two synced devices could both edit). Points: x, y, pressure.
			strokes: hw.strokes.map((s) => s.points.map((p) => [Math.round(p[0] * 100) / 100, Math.round(p[1] * 100) / 100, Math.round(p[2] * 1000) / 1000])),
		};
		const dir = normalizePath(this.settings().hmerSampleDir.trim() || 'Pen Canvas samples'), a = this.app.vault.adapter;
		try {
			if (!(await a.exists(dir))) await a.mkdir(dir);
			await a.write(`${dir}/${stamp}.json`, JSON.stringify(sample));
			return true;
		} catch (e) {
			console.error('[pen-canvas] saving sample failed', e);
			new Notice(tr('保存识别样本失败：', 'Could not save the recognition sample: ') + String(e));
			return false;
		}
	}

	/** Accuracy over the saved samples (all, and the latest 50). */
	async stats(): Promise<string> {
		const dir = normalizePath(this.settings().hmerSampleDir.trim() || 'Pen Canvas samples'), a = this.app.vault.adapter;
		if (!(await a.exists(dir))) return tr(`还没有样本（${dir}）`, `No samples yet (${dir})`);
		const files = (await a.list(dir)).files.filter((f) => f.endsWith('.json')).sort();
		const rows: { exact: boolean; ms: number }[] = [];
		for (const f of files) {
			try { const s = JSON.parse(await a.read(f)) as { exact?: boolean; ms?: number }; rows.push({ exact: !!s.exact, ms: s.ms ?? 0 }); } catch { /* skip broken */ }
		}
		if (!rows.length) return tr(`还没有样本（${dir}）`, `No samples yet (${dir})`);
		const pct = (r: typeof rows) => `${Math.round((100 * r.filter((x) => x.exact).length) / r.length)}%`;
		const last = rows.slice(-50), ms = Math.round(rows.reduce((t, r) => t + r.ms, 0) / rows.length);
		return tr(
			`样本 ${rows.length} 条，识别结果未改动直接用的 ${pct(rows)}；最近 ${last.length} 条 ${pct(last)}。平均识别用时 ${ms} ms。`,
			`${rows.length} samples, prediction kept unchanged: ${pct(rows)}; latest ${last.length}: ${pct(last)}. Average recognition time ${ms} ms.`,
		);
	}
}
