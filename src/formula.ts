import { finishRenderMath, loadMathJax, renderMath } from 'obsidian';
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

/** Size of the rendered formula per 1 px of font size. */
export interface PerFont { w: number; h: number }

/** [button label, text to insert]; the cursor goes into the first {} (or between two spaces). */
const SNIPPETS: [string, string][] = [
	['a⁄b', '\\frac{}{}'], ['√', '\\sqrt{}'], ['x²', '^{}'], ['xᵢ', '_{}'], ['∑', '\\sum_{}^{}'], ['∫', '\\int_{}^{}'],
	['lim', '\\lim_{x \\to }'], ['( )', '\\left(  \\right)'], ['α', '\\alpha '], ['β', '\\beta '], ['θ', '\\theta '],
	['λ', '\\lambda '], ['π', '\\pi '], ['∞', '\\infty '], ['·', '\\cdot '], ['×', '\\times '], ['≤', '\\le '],
	['≥', '\\ge '], ['≠', '\\ne '], ['→', '\\to '],
];

/**
 * Inline formula editor: a small panel beside the formula on the canvas with the LaTeX source and insert buttons.
 * The canvas shows the live result in place. "Done", Ctrl/Cmd+Enter, Escape and a tap on the canvas keep the text;
 * only "Cancel" throws the changes away.
 */
export class FormulaEditor {
	readonly el: HTMLElement;
	readonly input: HTMLTextAreaElement;
	private timer = 0;

	constructor(parent: HTMLElement, tex: string, private onInput: (tex: string) => void, onDone: () => void, onCancel: () => void) {
		const el = parent.createDiv({ cls: 'pc-formula-panel' });
		this.el = el;
		this.input = el.createEl('textarea', { cls: 'pc-formula-input', attr: { rows: '2', spellcheck: 'false', autocapitalize: 'off', autocomplete: 'off', placeholder: 'LaTeX, e.g. \\frac{a}{b}' } });
		this.input.value = tex;
		this.input.addEventListener('input', () => this.schedule());
		this.input.addEventListener('keydown', (e) => {
			if ((e.key === 'Enter' && (e.ctrlKey || e.metaKey)) || e.key === 'Escape') { e.preventDefault(); onDone(); }
			e.stopPropagation();
		});
		const bar = el.createDiv({ cls: 'pc-formula-snippets' });
		for (const [label, text] of SNIPPETS) {
			const b = bar.createEl('button', { cls: 'pc-formula-snippet', text: label, attr: { 'aria-label': text.trim() } });
			b.addEventListener('pointerdown', (e) => e.preventDefault()); // keep the focus (and the soft keyboard) in the text box
			b.addEventListener('click', () => this.insert(text));
		}
		const acts = el.createDiv({ cls: 'pc-formula-acts' });
		acts.createSpan({ cls: 'pc-formula-hint', text: tr('点画布或 Ctrl+Enter 完成', 'Tap the canvas or Ctrl+Enter to finish') });
		const cancel = acts.createEl('button', { text: tr('取消', 'Cancel') });
		cancel.addEventListener('pointerdown', (e) => e.preventDefault());
		cancel.addEventListener('click', onCancel);
		const done = acts.createEl('button', { cls: 'mod-cta', text: tr('完成', 'Done') });
		done.addEventListener('pointerdown', (e) => e.preventDefault());
		done.addEventListener('click', onDone);
		window.setTimeout(() => { this.input.focus(); this.input.setSelectionRange(this.input.value.length, this.input.value.length); }, 30);
	}

	get value(): string { return this.input.value.trim(); }

	/** A line of information above the text box (e.g. where the text came from). */
	setNote(text: string): void {
		let n = this.el.querySelector('.pc-formula-note');
		if (!n) { n = createDiv({ cls: 'pc-formula-note' }); this.el.prepend(n); }
		n.setText(text);
	}

	destroy(): void { window.clearTimeout(this.timer); this.el.remove(); }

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
		this.timer = window.setTimeout(() => this.onInput(this.value), 120);
	}
}
