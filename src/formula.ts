import { App, Modal, finishRenderMath, loadMathJax, renderMath } from 'obsidian';
import { tr } from './i18n';

let mathJax: Promise<boolean> | null = null;
let loaded = false;
/** Loads Obsidian's MathJax once. Resolves false when it is not available. */
export function mathReady(): Promise<boolean> {
	mathJax ??= loadMathJax().then(() => (loaded = true), (e) => { console.error('[pen-canvas] MathJax failed to load', e); return false; });
	return mathJax;
}
export function mathLoaded(): boolean { return loaded; }

let flushTimer = 0;
/** MathJax adds its stylesheet only when asked; batch the calls. */
export function flushMath(): void {
	if (flushTimer) return;
	flushTimer = window.setTimeout(() => { flushTimer = 0; void finishRenderMath(); }, 0);
}

/**
 * Render LaTeX into el (emptied first) with Obsidian's MathJax, display style. Never throws: if rendering fails,
 * the source is shown as plain text so the formula can still be found and edited.
 */
export function renderTex(el: HTMLElement, tex: string): boolean {
	el.empty();
	try {
		el.appendChild(renderMath(tex, true));
		flushMath();
		return true;
	} catch (e) {
		console.error('[pen-canvas] formula render failed', e);
		el.createSpan({ cls: 'pc-math-raw', text: tex });
		return false;
	}
}

/** Size of the rendered formula per 1 px of font size (the preview renders at PREVIEW_PX). */
export interface PerFont { w: number; h: number }
const PREVIEW_PX = 24;

/** [button label, text to insert]; the cursor goes into the first {} (or between two spaces). */
const SNIPPETS: [string, string][] = [
	['a⁄b', '\\frac{}{}'], ['√', '\\sqrt{}'], ['x²', '^{}'], ['xᵢ', '_{}'], ['∑', '\\sum_{}^{}'], ['∫', '\\int_{}^{}'],
	['lim', '\\lim_{x \\to }'], ['( )', '\\left(  \\right)'], ['α', '\\alpha '], ['β', '\\beta '], ['θ', '\\theta '],
	['λ', '\\lambda '], ['π', '\\pi '], ['∞', '\\infty '], ['·', '\\cdot '], ['×', '\\times '], ['≤', '\\le '],
	['≥', '\\ge '], ['≠', '\\ne '], ['→', '\\to '],
];

/**
 * Formula editor: LaTeX source, insert buttons and a live preview. "Done", Ctrl/Cmd+Enter, Escape and a tap outside
 * all keep the text (nothing typed is lost by a stray tap on the tablet); only "Cancel" throws the changes away.
 */
export class FormulaModal extends Modal {
	private input!: HTMLTextAreaElement;
	private preview!: HTMLElement;
	private box!: HTMLElement;
	private timer = 0;
	private cancelled = false;
	private done = false;

	constructor(app: App, private tex: string, private isNew: boolean, private onDone: (tex: string, per: PerFont | null) => void) {
		super(app);
	}

	onOpen(): void {
		this.modalEl.addClass('pc-formula-modal');
		this.titleEl.setText(this.isNew ? tr('插入公式 (LaTeX)', 'Insert formula (LaTeX)') : tr('编辑公式 (LaTeX)', 'Edit formula (LaTeX)'));
		const c = this.contentEl;
		this.input = c.createEl('textarea', { cls: 'pc-formula-input', attr: { rows: '3', spellcheck: 'false', autocapitalize: 'off', autocomplete: 'off', placeholder: 'e.g. \\frac{a}{b} = \\sqrt{x^2 + 1}' } });
		this.input.value = this.tex;
		this.input.addEventListener('input', () => this.schedule());
		this.input.addEventListener('keydown', (e) => {
			if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); this.close(); }
		});
		const bar = c.createDiv({ cls: 'pc-formula-snippets' });
		for (const [label, text] of SNIPPETS) {
			const b = bar.createEl('button', { cls: 'pc-formula-snippet', text: label, attr: { 'aria-label': text.trim() } });
			b.addEventListener('pointerdown', (e) => e.preventDefault()); // keep the focus (and the soft keyboard) in the text box
			b.addEventListener('click', () => this.insert(text));
		}
		this.preview = c.createDiv({ cls: 'pc-formula-preview' });
		this.box = this.preview.createDiv({ cls: 'pc-math' });
		this.box.style.fontSize = `${PREVIEW_PX}px`;
		const acts = c.createDiv({ cls: 'modal-button-container' });
		acts.createEl('button', { text: tr('取消', 'Cancel') }).addEventListener('click', () => { this.cancelled = true; this.close(); });
		acts.createEl('button', { cls: 'mod-cta', text: tr('完成', 'Done') }).addEventListener('click', () => this.close());
		c.createDiv({ cls: 'pc-formula-hint', text: tr('Ctrl/⌘+Enter 完成。点外面或按 Esc 也会保留修改，只有“取消”会放弃。清空内容并完成 = 删除公式。', 'Ctrl/⌘+Enter to finish. Tapping outside or Esc also keeps your changes; only Cancel discards them. Clear the text and finish to delete the formula.') });
		this.update();
		window.setTimeout(() => { this.input.focus(); this.input.setSelectionRange(this.input.value.length, this.input.value.length); }, 50);
	}

	onClose(): void {
		window.clearTimeout(this.timer);
		if (this.cancelled || this.done) return;
		this.done = true;
		const tex = this.input.value.trim();
		// Size of the formula per px of font size, from the preview (rendered now, a pending update may be stale).
		// The canvas starts with it until it has measured its own copy.
		let per: PerFont | null = null;
		if (tex && loaded) {
			renderTex(this.box, tex);
			const r = this.box.getBoundingClientRect();
			if (r.width > 0 && r.height > 0) per = { w: r.width / PREVIEW_PX, h: r.height / PREVIEW_PX };
		}
		this.onDone(tex, per);
		this.contentEl.empty();
	}

	private insert(text: string): void {
		const t = this.input, a = t.selectionStart ?? t.value.length, b = t.selectionEnd ?? a;
		t.value = t.value.slice(0, a) + text + t.value.slice(b);
		let at = text.indexOf('{}');
		at = at >= 0 ? at + 1 : text.indexOf('  ') >= 0 ? text.indexOf('  ') + 1 : text.length;
		t.focus();
		t.setSelectionRange(a + at, a + at);
		this.schedule();
	}

	private schedule(): void {
		window.clearTimeout(this.timer);
		this.timer = window.setTimeout(() => this.update(), 120);
	}

	private update(): void {
		const tex = this.input.value.trim();
		if (!tex) { this.box.empty(); this.box.createSpan({ cls: 'pc-formula-empty', text: tr('（预览）', '(preview)') }); return; }
		void mathReady().then((ok) => {
			if (this.input.value.trim() !== tex) return; // typed on meanwhile
			if (!ok) { this.box.setText(tr('MathJax 无法加载，只能保存源码。', 'MathJax could not be loaded; only the source is saved.')); return; }
			renderTex(this.box, tex);
		});
	}
}
