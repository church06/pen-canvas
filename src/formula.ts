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

/** Single-line LaTeX input beside the live canvas preview. */
export class FormulaEditor {
	readonly el: HTMLElement;
	private readonly input: HTMLInputElement;
	private timer = 0;
	private readonly focusTimer: number;
	private readonly initialLine: string;

	constructor(parent: HTMLElement, private original: string, onInput: (tex: string) => void, onDone: () => void, onCancel: () => void) {
		this.el = parent.createDiv({ cls: 'pc-formula-panel' });
		this.input = this.el.createEl('input', { cls: 'pc-formula-input', attr: {
			type: 'text', 'aria-label': 'LaTeX', spellcheck: 'false', autocapitalize: 'off', autocomplete: 'off', placeholder: 'LaTeX',
		} });
		this.initialLine = original.replace(/\r\n|[\r\n]/g, ' ');
		this.input.value = this.initialLine;
		this.el.addEventListener('pointerdown', (e) => { if (e.target !== this.input) e.preventDefault(); });
		this.input.addEventListener('input', () => {
			window.clearTimeout(this.timer);
			this.timer = window.setTimeout(() => onInput(this.value), 120);
		});
		this.input.addEventListener('keydown', (e) => {
			e.stopPropagation();
			if (e.isComposing || e.keyCode === 229 || (e.key !== 'Enter' && e.key !== 'Escape')) return;
			e.preventDefault();
			if (e.key === 'Enter') onDone();
			else onCancel();
		});
		this.el.createDiv({ cls: 'pc-formula-hint', text: tr('Enter 完成 · Esc 取消', 'Enter to finish · Esc to cancel') });
		this.focusTimer = window.setTimeout(() => {
			this.input.focus();
			this.input.setSelectionRange(this.input.value.length, this.input.value.length);
		}, 30);
	}

	get value(): string { return this.input.value === this.initialLine ? this.original : this.input.value.trim(); }

	destroy(): void {
		window.clearTimeout(this.focusTimer);
		window.clearTimeout(this.timer);
		this.el.remove();
	}
}
