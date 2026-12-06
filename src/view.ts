import { bucketRegion } from './fill';
import { GLFillLayer } from './glfill';
import { LiveOutline, smoothPath, startCap } from './livestroke';
import { Modal, Notice, Platform, Scope, TextFileView, TFile, WorkspaceLeaf, addIcon, finishRenderMath, setIcon } from 'obsidian';
import type PenCanvasPlugin from './main';
import { tr } from './i18n';
import { ColorPicker, PickerOptions, dragArea } from './picker';
import { BG_PATTERNS, BgPattern, CanvasDoc, DrawerKind, fillStyles, FillStyle, FormulaItem, Item, Pt, ShapeItem, StrokeItem } from './types';
import type { Recognition } from './hmer/recognize';
import { FormulaEditor, PerFont, mathLoaded, mathReady, renderTex } from './formula';
import {
	BBox, closedOutline, drawFill, fillTouchesCircle, drawItem, drawLine, drawShape, emptyDoc, hitItem, isFillOnly, pointInPoly, polygonArea, intersects, itemBBox, itemGeomBBox, itemTouchesBox, parseDoc, round, serialize,
	scaleFormula, strokeOutlinePath, translateItem, uid,
} from './geometry';

export const VIEW_TYPE = 'pen-canvas-view';

// Lucide "hand" mirrored so the thumb is on the right: a left hand.
/** Mix two #rrggbb colours (t = 0 -> a, 1 -> b). */
function mixHex(a: string, b: string, t: number): string {
	const p = (h: string, i: number) => parseInt(h.slice(1 + 2 * i, 3 + 2 * i), 16);
	return '#' + [0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * t).toString(16).padStart(2, '0')).join('');
}
/** Black or white text, whichever reads better on the colour. */
function textOn(c: string): string {
	const p = (i: number) => parseInt(c.slice(1 + 2 * i, 3 + 2 * i), 16) / 255;
	return 0.2126 * p(0) + 0.7152 * p(1) + 0.0722 * p(2) > 0.55 ? '#1e1e1e' : '#ffffff';
}
/** Colour fan columns, inner (dark) to outer (light). Obsidian's palette colours are the second row. */
const FAN_COLUMNS: string[][] = [
	['#1e1e1e', '#5c5c5c', '#8a8a8a', '#ffffff'],
	...['#e93147', '#ec7500', '#e0ac00', '#08b94e', '#00bfbc', '#086ddd', '#7852ee', '#d53984',
		'#8b5a2b', '#7cb342', '#00897b', '#3f51b5', '#ad1457', '#6d4c41']
		.map((c) => [mixHex(c, '#000000', 0.35), c, mixHex(c, '#ffffff', 0.4), mixHex(c, '#ffffff', 0.7)]),
	['custom'],
];

function fittedFont(box: BBox, per: PerFont): number {
	const w = box.x1 - box.x0, h = box.y1 - box.y0;
	return Math.min(h / 1.25, w / per.w, h / per.h);
}

interface WritingLine {
	file: TFile | null;
	strokes: StrokeItem[];
	id: string;
	revision: number;
	closed: boolean;
	job: Promise<void> | null;
	result: { formula: FormulaItem; rec: Recognition; count: number } | null;
}

function inkBox(strokes: StrokeItem[]): BBox {
	const box = { ...itemGeomBBox(strokes[0]) };
	for (const stroke of strokes) {
		const b = itemGeomBBox(stroke);
		box.x0 = Math.min(box.x0, b.x0); box.y0 = Math.min(box.y0, b.y0);
		box.x1 = Math.max(box.x1, b.x1); box.y1 = Math.max(box.y1, b.y1);
	}
	return box;
}

/** A text field has the focus (formula editor, number inputs): its keys are not canvas shortcuts. */
function typing(): boolean {
	const a = activeDocument.activeElement;
	return !!a && (a.tagName === 'TEXTAREA' || a.tagName === 'INPUT' || (a as HTMLElement).isContentEditable);
}

/** A full render slower than this (ms) switches pan/zoom/drag to bitmap previews. */
const SLOW_MS = 10;
let clipboard: Item[] = [];
let pasteCount = 0;

addIcon('pc-left-hand', '<g transform="translate(100,0) scale(-4.1667,4.1667)" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
	'<path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"/>' +
	'<path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"/>' +
	'<path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></g>');
export const EXT = 'pencanvas';
export const DARK_BG = '#1e1e1e';
const DARK_BG_CONST = DARK_BG;

type Tool = 'pen' | 'eraser' | 'select' | 'hand' | 'fill' | DrawerKind;

interface Gesture {
	pid: number;
	pointerType: string;
	kind: 'stroke' | 'shape' | 'erase' | 'box' | 'move' | 'pan' | 'scale' | 'formula';
	hitId?: string; // move: the item under the pointer; formula: the formula to edit (none = new one here)
	orig?: Item[]; anchor?: [number, number, number, number]; // scale: items before, top-left and bottom-right of the formulas
	snapX?: number[]; snapY?: number[];
	sel0?: BBox;
	stroke?: StrokeItem;
	line?: WritingLine;
	lineInkBox?: BBox;
	shape?: ShapeItem;
	sx: number; sy: number; // world start
	cx: number; cy: number; // world current
	lx: number; ly: number; // last client pos (pan)
	snapped?: boolean;
	t0: number; events: number; coalesced: number; pmin: number; pmax: number;
	// Long-stroke live rendering: frozen outline prefix baked into bakeCv (bl/br = outline points baked so far).
	lo?: LiveOutline; bl?: number; br?: number; bakeSig?: string; rgb?: string; alpha?: number;
	dirty?: [number, number, number, number]; // device-pixel box of the last drawn tail
}

const backgrounds = (): [string, string][] => [
	[tr('暗色', 'Dark'), DARK_BG_CONST],
	[tr('白色', 'White'), '#ffffff'], [tr('米黄', 'Cream'), '#fbf6e9'], [tr('浅灰', 'Light grey'), '#f1f3f5'],
	[tr('浅绿', 'Light green'), '#eef6ee'], [tr('深灰', 'Dark grey'), '#2b2b2b'],
];
const patterns = (): [BgPattern | null, string][] => [
	[null, tr('无图案', 'Plain')], ['grid', tr('方格', 'Grid')], ['dots', tr('点阵', 'Dots')], ['lines', tr('横线', 'Lines')],
];
/** Pattern period in world units. */
const PATTERN_STEP = 32;

type PEvt = PointerEvent & { getCoalescedEvents?: () => PointerEvent[]; getPredictedEvents?: () => PointerEvent[] };

export class PenCanvasView extends TextFileView {
	plugin: PenCanvasPlugin;
	doc: CanvasDoc = emptyDoc('#ffffff');
	broken: string | null = null;

	private stage!: HTMLDivElement;
	private base!: HTMLCanvasElement;
	private live!: HTMLCanvasElement;
	private fLayer: HTMLElement | null = null;
	private fRO: ResizeObserver | null = null;
	/** Rendered formulas by item id: el, and what it was rendered / measured for. */
	private fEls = new Map<string, { el: HTMLElement; tex: string | null; fs: number; color: string; mw: number; mh: number }>();
	private lastTap: { id: string; t: number; x: number; y: number } | null = null;
	private bctx!: CanvasRenderingContext2D;
	private lctx!: CanvasRenderingContext2D;
	private msgEl!: HTMLDivElement;
	private toolBtns = new Map<Tool, HTMLElement>();
	private colorBtns: HTMLElement[] = [];
	private brushBtn!: HTMLElement; // icon slot of the colour key (empty: the key itself shows the colour)
	private brushSwatch: SVGPathElement | null = null; // the current colour, filling the colour key like a button
	private brushKey!: Element; // the colour key itself (popover anchor)
	private popovers = new Map<string, { el: HTMLElement; anchor: () => Element; refresh: () => void }>();
	private leftBtn!: HTMLElement;
	private toolbarEl!: HTMLElement;
	private ro?: ResizeObserver;

	private vx = 0; private vy = 0; private scale = 1;
	private dpr = 1; private w = 0; private h = 0;
	private rect: DOMRect | null = null;
	private needFit = true;
	private raf = 0;

	private tool: Tool = 'pen';
	private color = '#1e1e1e'; // base #rrggbb
	private opacity = 1;
	private fillStyle: FillStyle = 'solid';
	private fillDensity = 50; // percent
	private fillPanel: HTMLElement | null = null;
	private picker: ColorPicker | null = null;
	private fillSwatches: HTMLElement[] = [];
	private densityRange!: HTMLElement;
	private densityLabel!: HTMLElement;
	private opRange!: HTMLInputElement;
	private opNum!: HTMLInputElement;
	private size = 3;

	private undoStack: Item[][] = [];
	private redoStack: Item[][] = [];
	private selected = new Set<string>();
	private moveDx = 0; private moveDy = 0;

	private g: Gesture | null = null;
	private touches = new Map<number, { x: number; y: number }>();
	private gl: GLFillLayer | null = null;
	private glCanvas: HTMLCanvasElement | null = null;
	private lastRenderMs = 0;
	private viewTimer = 0;
	private snap: { cv: HTMLCanvasElement; scale: number; vx: number; vy: number } | null = null;
	private moveLayers: { rest: HTMLCanvasElement; sel: HTMLCanvasElement; scale: number; vx: number; vy: number } | null = null;
	private pinch: { s0: number; vx0: number; vy0: number; cx0: number; cy0: number; d0: number } | null = null;

	/** "Recognize formula" button shown next to selected handwriting. */
	private hmerBtn: HTMLElement | null = null;
	private writingLine: WritingLine | null = null;
	private lineTimer = 0;
	private lineGuide: HTMLElement | null = null;
	private disabledHintShown = false;
	private lines = new Set<WritingLine>();
	private lineBusy: HTMLElement | null = null;
	private recognitionQueue = Promise.resolve();
	private pendingRecognitions = 0;
	private interaction = 0;

	private diag = { desyncRequested: false, desyncGranted: false as boolean | undefined, types: new Set<string>(), last: '', glFill: false, math: false };

	constructor(leaf: WorkspaceLeaf, plugin: PenCanvasPlugin) {
		super(leaf);
		this.plugin = plugin;
		// Default ink follows the theme: white on dark, black on light.
		this.color = activeDocument.body.classList.contains('theme-dark') ? '#ffffff' : '#1e1e1e';
		this.scope = new Scope(this.app.scope);
		this.scope.register(['Mod'], 'z', () => { if (typing()) return true; this.undo(); return false; });
		this.scope.register(['Mod', 'Shift'], 'z', () => { if (typing()) return true; this.redo(); return false; });
		this.scope.register(['Mod'], 'y', () => { if (typing()) return true; this.redo(); return false; });
		this.scope.register(['Mod'], 'c', () => { if (typing()) return true; if (!this.selected.size) return true; this.copySelected(); return false; });
		this.scope.register(['Mod'], 'x', () => { if (typing()) return true; if (!this.selected.size) return true; this.copySelected(); this.deleteSelected(); return false; });
		this.scope.register(['Mod'], 'v', () => { if (typing()) return true; if (!clipboard.length) return true; this.paste(); return false; });
		this.scope.register(['Mod'], 'd', () => { if (typing()) return true; if (!this.selected.size) return true; this.copySelected(); this.paste(); return false; });
		this.scope.register([], 'Escape', (e) => {
			if (e.isComposing || e.keyCode === 229) return true;
			if (this.fEdit) { this.finishEdit(false); return false; }
			if (typing() || !this.writingLine) return true;
			this.endLine();
			return false;
		});
		this.scope.register([], 'Delete', () => { if (typing()) return true; this.deleteSelected(); return false; });
		this.scope.register([], 'Backspace', () => { if (typing()) return true; this.deleteSelected(); return false; });
	}

	getViewType(): string { return VIEW_TYPE; }
	getDisplayText(): string { return this.file?.basename ?? tr('手写画布', 'Pen canvas'); }
	getIcon(): string { return 'pen-tool'; }
	canAcceptExtension(ext: string): boolean { return ext === EXT; }

	getViewData(): string {
		return this.broken !== null ? this.broken : serialize({ ...this.doc, items: this.visibleItems() });
	}

	setViewData(data: string, clear: boolean): void {
		this.resetWritingLines();
		try {
			this.doc = parseDoc(data) ?? emptyDoc(this.plugin.newBackground());
			this.broken = null;
		} catch (e) {
			// Never overwrite a file we cannot read.
			this.broken = data;
			this.doc = emptyDoc(this.plugin.newBackground());
			new Notice(tr('手写画布：文件无法解析，已进入只读保护，不会写回。', 'Pen canvas: this file could not be read. It is open read-only and will not be saved. ') + String(e));
		}
		if (this.fEdit) {
			// Apply the draft to the incoming canvas only if the same formula still has its original text.
			const original = this.fEdit.target;
			const incoming = original && this.doc.items.find((it) => it.id === original.id);
			const compatible = !original || (incoming?.type === 'formula' && incoming.tex === original.tex);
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
			this.msgEl.toggleClass('is-hidden', this.broken === null);
			if (this.needFit && this.w) this.fit();
			this.scheduleRender();
		}
	}

	clear(): void {
		this.finishEdit(false);
		this.resetWritingLines();
		this.doc = emptyDoc(this.plugin.newBackground());
		this.broken = null;
		this.undoStack = [];
		this.redoStack = [];
		this.selected.clear();
		this.needFit = true;
	}

	async onOpen(): Promise<void> {
		const root = this.contentEl;
		root.empty();
		root.addClass('pc-root');
		this.stage = root.createDiv({ cls: 'pc-stage' });
		if (this.plugin.settings.glFill) {
			const gcv = this.stage.createEl('canvas', { cls: 'pc-gl' });
			this.gl = GLFillLayer.create(gcv);
			if (!this.gl) gcv.remove();
			else this.glCanvas = gcv;
		}
		this.diag.glFill = !!this.gl;
		this.base = this.stage.createEl('canvas', { cls: 'pc-base' });
		// Formulas are DOM elements (Obsidian's MathJax) between the base and the live canvas: above lines and fills
		// (only their glyphs cover anything), below the stroke being drawn.
		this.fLayer = this.stage.createDiv({ cls: 'pc-formulas' });
		this.fRO = new ResizeObserver((es) => this.measureFormulas(es));
		this.live = this.stage.createEl('canvas', { cls: 'pc-live' });
		void mathReady().then((ok) => { this.diag.math = ok; if (ok) this.scheduleRender(); });
		this.buildToolbar(root);
		this.buildHmerButton(root);
		this.lineBusy = root.createDiv({ cls: 'pc-line-busy is-hidden', text: tr('正在识别…', 'Recognizing…'), attr: { role: 'status' } });
		this.msgEl = this.stage.createDiv({ cls: 'pc-msg is-hidden', text: tr('文件内容无法解析为手写画布，已暂停编辑以保护原文件。', 'This file could not be read as a pen canvas. Editing is paused to protect it.') });
		this.bctx = this.base.getContext('2d') as CanvasRenderingContext2D;
		const want = this.plugin.settings.desynchronized;
		this.diag.desyncRequested = want;
		this.lctx = this.live.getContext('2d', { desynchronized: want }) as CanvasRenderingContext2D;
		const attrs = (this.lctx as CanvasRenderingContext2D & { getContextAttributes?: () => { desynchronized?: boolean } }).getContextAttributes?.();
		this.diag.desyncGranted = attrs?.desynchronized;

		const s = this.stage;
		s.addEventListener('pointerdown', this.onDown);
		s.addEventListener('pointermove', this.onMove);
		s.addEventListener('pointerup', this.onUp);
		s.addEventListener('pointercancel', this.onUp);
		s.addEventListener('wheel', this.onWheel, { passive: false });
		s.addEventListener('contextmenu', (e) => e.preventDefault());
		// Keep Obsidian mobile's swipe gestures (sidebars, pull-down) from reacting while drawing.
		const stopTouch = (e: TouchEvent) => { e.stopPropagation(); if (e.cancelable) e.preventDefault(); };
		s.addEventListener('touchstart', stopTouch, { passive: false });
		s.addEventListener('touchmove', stopTouch, { passive: false });

		this.ro = new ResizeObserver(() => this.resize());
		this.ro.observe(s);
		this.applyBackground();
		this.setTool('pen');
		this.refreshToolbar();
	}

	async onUnloadFile(file: TFile): Promise<void> {
		await this.flushLines();
		await super.onUnloadFile(file);
	}

	private async flushLines(): Promise<void> {
		if (this.fEdit) this.finishEdit(true);
		this.endLine();
		if (this.g) this.cancelGesture();
		await this.recognitionQueue;
	}

	async onClose(): Promise<void> {
		await this.flushLines();
		this.ro?.disconnect();
		this.resetWritingLines();
		this.fLayer = null;
		this.fRO?.disconnect();
		if (this.raf) window.cancelAnimationFrame(this.raf);
		this.gl?.dispose();
		this.gl = null;
	}

	// ---------- toolbar ----------

	/**
	 * Keep touches on the menu disc and its panels away from Obsidian, whose mobile swipe gestures would
	 * otherwise open the side panes while the colour fan is turned. No preventDefault on touchstart, so taps
	 * still produce clicks.
	 */
	private shield(el: HTMLElement): void {
		el.addEventListener('touchstart', (e) => e.stopPropagation(), { passive: true });
		el.addEventListener('touchmove', (e) => { e.stopPropagation(); if (e.cancelable) e.preventDefault(); }, { passive: false });
		el.addEventListener('touchend', (e) => e.stopPropagation(), { passive: true });
	}

	/**
	 * Tap = pointerdown and pointerup on the element without moving away. Does not wait for the browser's click,
	 * which some pen/WebView combinations never send (or send late) for a stylus tap. Clicks right after a handled
	 * tap are ignored; a click without one (keyboard, synthetic) still works.
	 */
	private onTap(el: Element, fn: () => void): void {
		let down: { id: number; x: number; y: number } | null = null;
		const on = (type: string, f: (e: PointerEvent) => void) => el.addEventListener(type, (ev) => { const e = ev as PointerEvent; this.hubLog(e); f(e); });
		on('pointerdown', (e) => {
			if (e.pointerType === 'mouse' && e.button !== 0) return;
			down = { id: e.pointerId, x: e.clientX, y: e.clientY };
		});
		on('pointerup', (e) => {
			const d = down;
			down = null;
			if (!d || d.id !== e.pointerId || Math.hypot(e.clientX - d.x, e.clientY - d.y) > 16) return;
			this.swallowClickUntil = performance.now() + 800;
			this.runTap(fn);
		});
		on('pointercancel', () => { down = null; });
		// The click after a tap is hit-tested where the tap ended, which may now be another key (the shape drawer
		// slides in under the pen), so it is ignored on every key, not only on the tapped one.
		// Compared with performance.now(), not event timeStamps: a synthesized click and the pen's pointer events
		// need not share a time base.
		on('click', () => { if (performance.now() >= this.swallowClickUntil) this.runTap(fn); else this.hubNote('click ignored'); });
	}
	private swallowClickUntil = 0;

	private runTap(fn: () => void): void {
		try { fn(); } catch (err) { this.hubNote(`error: ${err instanceof Error ? err.message : String(err)}`); throw err; }
	}

	/** Last pointer events on the disc, shown in the diagnostics (to debug pens that behave differently). */
	private hubEvents: string[] = [];
	private hubLog(e: MouseEvent): void {
		const pe = e as PointerEvent;
		const t = e.target as Element | null;
		const cls = (t?.getAttribute?.('class') ?? t?.nodeName ?? '').split(' ')[0];
		this.hubNote(`${e.type}:${pe.pointerType ?? '-'} b${e.button}/${e.buttons} ${cls}`);
	}
	private hubNote(text: string): void {
		this.hubEvents.push(`${(performance.now() / 1000).toFixed(2)} ${text}`);
		if (this.hubEvents.length > 20) this.hubEvents.shift();
	}

	private btn(parent: HTMLElement, icon: string, label: string, onClick: () => void): HTMLElement {
		const b = parent.createEl('button', { cls: 'pc-btn', attr: { 'aria-label': label } });
		setIcon(b, icon);
		b.addEventListener('click', onClick);
		return b;
	}

	// Hub: a round, draggable disc. Core = current tool; middle ring = 5 sector keys that fill the ring, two of
	// them split in two by a slanted cut into parts of equal area; outer ring = two sliders (left half size, right half opacity;
	// bottom = min, top = max). The "···" grips at the top and bottom drag the disc, a tap opens the settings
	// menu. Radii in CSS px; keys span r0..r1, split at rm.
	// Sizes are 1.1x the 0.19 disc (Rino asked for 10% larger).
	private static HUB = { R: 123, core: 33, r0: 38.5, r1: 89, slideR: 107 };
	// Keys: path, icon, centre angle (deg, screen coords: 0 = right, 90 = down; mirrored in left-hand mode), radii.
	private hubKeys: { path: Element; ic: HTMLElement | null; mid: number; span: number }[] = [];
	private hubSeps: [Element, number][] = []; // group separator lines and their angle (right-hand frame)
	private quickBtns = new Map<Tool, Element>();
	private keyIcon = new WeakMap<Element, HTMLElement>();
	private drawerBtns = new Map<Tool, Element>();
	private drawerOpen = false;

	private setDrawer(open: boolean): void {
		if (open) {
			for (const q of this.popovers.values()) q.el.addClass('is-hidden');
			this.closeFillPanel();
		}
		this.drawerOpen = open;
		this.toolbarEl?.toggleClass('is-drawer', open);
	}
	private backTool: Tool = 'pen'; // tool to return to when a toggle key is tapped again
	private static TOGGLE_TOOLS: Tool[] = ['select', 'eraser', 'hand'];
	/** The shape drawer: the shapes and the formula tool. */
	private static DRAWER: DrawerKind[] = ['rect', 'ellipse', 'line', 'arrow', 'formula'];
	private shapeKey: Element | null = null;
	private hubSvg: SVGSVGElement | null = null;
	private hubLeft: boolean | null = null;
	private fanDir = 45;
	private fanOff = 0; // rotation of the colour fan (deg)
	private coreIcon!: HTMLElement;
	private coreText!: HTMLElement;
	private static get TOOLS(): [Tool, string, string][] {
		return [
			['pen', 'pencil', tr('笔', 'Pen')], ['eraser', 'eraser', tr('橡皮（整笔擦除；有选中内容时点它直接删除选中）', 'Eraser (removes whole strokes; with a selection, tap to delete it)')],
			['select', 'mouse-pointer-2', tr('框选 / 移动', 'Select / move')], ['fill', 'paint-bucket', tr('填充（点封闭区域）', 'Fill (tap a closed area)')],
			['hand', 'move', tr('平移', 'Pan')], ['rect', 'square', tr('矩形', 'Rectangle')], ['ellipse', 'circle', tr('椭圆', 'Ellipse')],
			['line', 'minus', tr('直线', 'Line')], ['arrow', 'move-up-right', tr('箭头', 'Arrow')],
			['formula', 'sigma', tr('公式 (LaTeX)：用笔手写，用鼠标输入，点已有公式编辑', 'Formula (LaTeX): write with a pen, type with a mouse, tap a formula to edit')],
		];
	}

	private buildToolbar(root: HTMLElement): void {
		const H = PenCanvasView.HUB;
		const hub = root.createDiv({ cls: 'pc-hub' });
		this.shield(hub);
		this.toolbarEl = hub;
		hub.style.width = hub.style.height = `${2 * H.R}px`;
		this.hubSvg = createSvg('svg');
		this.hubSvg.classList.add('pc-hub-disk');
		hub.appendChild(this.hubSvg);

		const core = hub.createEl('button', { cls: 'pc-btn pc-hub-core', attr: { 'aria-label': tr('平移（再点一次回到上一个工具）', 'Pan (tap again for the previous tool)') } });
		this.coreIcon = core.createSpan({ cls: 'pc-core-icon' });
		this.coreText = core.createSpan({ cls: 'pc-core-text' });
		// Core: hand (pan) tool, tap again for the previous tool; closes the shape drawer when it is open.
		this.onTap(core, () => {
			if (this.drawerOpen) { this.setDrawer(false); return; }
			this.setTool(this.tool === 'hand' ? this.backTool : 'hand');
		});

		// Keys are SVG sectors (largest possible tap area); their icons are HTML spans on top that ignore pointers.
		// Ten keys of 36 deg. Colour key on its own at the top; work zone (180 deg, pen to shape at the bottom): pen, select, eraser, fill, shape. Helper zone (144 deg, centred on the left): one group of
		// four equal 36 deg wedges, top to bottom undo, redo, copy, paste. Keys within a group are split by a thin
		// line; the groups (work, undo/redo, copy/paste) by a white one.
		const keys = createSvg('svg');
		keys.classList.add('pc-hub-keys');
		keys.setAttribute('viewBox', `0 0 ${2 * H.R} ${2 * H.R}`);
		hub.appendChild(keys);
		// One tinted background per group (work, undo/redo, copy/paste) so keys inside a group show no seams;
		// the keys themselves are transparent until hovered or active.
		for (const [cls, mid, span] of [['pc-key-work', 18, 180], ['pc-key-aux', 216, 72], ['pc-key-aux', 144, 72]] as [string, number, number][]) {
			const bgp = createSvg('path');
			bgp.setAttribute('class', `pc-key-bg ${cls}`);
			keys.appendChild(bgp);
			this.hubKeys.push({ path: bgp, ic: null, mid, span });
		}
		const key = (zone: string, label: string, mid: number, span: number, fn: () => void, icon?: string) => {
			const path = createSvg('path');
			path.setAttribute('class', `pc-key ${zone}`);
			path.setAttribute('aria-label', label);
			path.setAttribute('role', 'button');
			const title = createSvg('title');
			title.textContent = label;
			path.appendChild(title);
			this.onTap(path, fn);
			keys.appendChild(path);
			const ic = hub.createSpan({ cls: 'pc-key-icon' });
			if (icon) setIcon(ic, icon);
			this.hubKeys.push({ path, ic, mid, span });
			this.keyIcon.set(path, ic);
			return { path, ic };
		};
		const main: { path: Element; ic: HTMLElement }[] = [];
		// Colour key: a group of its own; the current colour fills the whole key, border included (drawn under the tap path).
		this.brushSwatch = createSvg('path');
		this.brushSwatch.classList.add('pc-key-swatch');
		keys.appendChild(this.brushSwatch);
		const brush = key('pc-key-work', tr('颜色 / 透明度', 'Color / opacity'), -90, 36, () => this.togglePopover('colors'));
		this.brushKey = brush.path;
		this.brushBtn = brush.ic;
		this.brushBtn.addClass('pc-brush');
		// Work zone, clockwise from the colour key: pen, select, eraser, fill, shape (36 deg each). Select and
		// eraser go back to the previous tool when tapped again; fill opens its style panel.
		for (const [t, mid] of [['pen', -54], ['select', -18], ['eraser', 18], ['fill', 54]] as [Tool, number][]) {
			const ti = PenCanvasView.TOOLS.find(([x]) => x === t) as [Tool, string, string];
			const back = PenCanvasView.TOGGLE_TOOLS.includes(t);
			const toggle = () => this.setTool(this.tool === t ? this.backTool : t);
			// Eraser with something selected: delete the selection instead of switching tools.
			const fn = t === 'fill' ? () => this.fillStyleMenu()
				: t === 'eraser' ? () => { if (this.selected.size) this.deleteSelected(); else toggle(); }
				: back ? toggle : () => this.setTool(t);
			const k = key('pc-key-work', back ? ti[2] + tr('（再点一次回到上一个工具）', ' (tap again for the previous tool)') : ti[2], mid, 36, fn, ti[1]);
			main.push(k);
			this.quickBtns.set(t, k.path);
		}
		// Shape key: shows the last used shape. Tap to use it; tap again while a shape is active to open the
		// shape drawer, which slides the four shapes and the formula tool over the work zone (36 deg keys). Picking one, tapping the
		// core or touching the canvas slides it back.
		const shape = key('pc-key-work', tr('形状 / 公式（选中时再点一次换别的）', 'Shapes / formula (tap again while active to pick another)'), 90, 36, () => {
			if ((PenCanvasView.DRAWER as Tool[]).includes(this.tool)) this.setDrawer(true);
			else this.setTool(this.plugin.settings.lastShape);
		});
		main.push(shape);
		shape.ic.addClass('pc-shape-ic'); // small corner triangle: more shapes inside
		this.shapeKey = shape.path;
		for (const k of main) { k.path.classList.add('pc-key-main'); k.ic.addClass('pc-key-main-ic'); }
		const rest = PenCanvasView.DRAWER.map((x) => PenCanvasView.TOOLS.find(([t]) => t === x) as [Tool, string, string]);
		const step = 180 / rest.length; // the drawer covers the work group (pen to shape); the colour key stays
		rest.forEach(([t, icon, label], i) => {
			const k = key('pc-key-work', label, -72 + step * (i + 0.5), step, () => { this.setTool(t); this.setDrawer(false); }, icon);
			k.path.classList.add('pc-key-drawer');
			k.ic.addClass('pc-key-drawer-ic');
			this.drawerBtns.set(t, k.path);
		});
		key('pc-key-aux', tr('撤销', 'Undo'), 234, 36, () => this.undo(), 'undo-2');
		key('pc-key-aux', tr('重做', 'Redo'), 198, 36, () => this.redo(), 'redo-2');
		key('pc-key-aux', tr('复制所选 (Ctrl+C)', 'Copy selection (Ctrl+C)'), 162, 36, () => this.copySelected(), 'copy');
		key('pc-key-aux', tr('粘贴 (Ctrl+V)', 'Paste (Ctrl+V)'), 126, 36, () => this.paste(), 'clipboard-paste');
		// Groups (colour | work | undo, redo | copy, paste) are split by a gap in the disc colour; keys inside a group are not.
		for (const a of [-72, 108, 180, 252]) {
			const line = createSvg('path');
			line.setAttribute('class', 'pc-key-sep');
			keys.appendChild(line);
			this.hubSeps.push([line, a]);
		}

		// Pointer on the disc: the outer ring drives the sliders, anywhere else (not a button) drags the disc.
		let mode: 'size' | 'op' | 'drag' | null = null;
		let grab = [0, 0], down = [0, 0], grip = false, moved = false;
		const polar = (e: PointerEvent) => {
			const b = hub.getBoundingClientRect();
			const dx = e.clientX - (b.left + b.width / 2), dy = e.clientY - (b.top + b.height / 2);
			return { r: Math.hypot(dx, dy) * ((2 * H.R) / b.width), deg: (Math.atan2(dy, dx) * 180) / Math.PI };
		};
		const slide = (e: PointerEvent) => {
			const d = this.sliderFrame(polar(e).deg);
			const [a0, a1] = PenCanvasView.SLIDERS[mode === 'size' ? 'size' : 'op'];
			const t = Math.max(0, Math.min(1, (d - a0) / (a1 - a0)));
			if (mode === 'size') this.setSizeT(t, false);
			else this.setOpacity(Math.round(5 + t * 95), false);
		};
		const svg = this.hubSvg;
		svg.addEventListener('pointerdown', (e) => {
			this.hubLog(e);
			const { r, deg } = polar(e);
			if (r > H.R + 2) return;
			try { svg.setPointerCapture(e.pointerId); } catch { /* synthetic events */ }
			e.preventDefault();
			const ring = r >= H.slideR - 14;
			const d = this.sliderFrame(deg);
			if (ring && Math.abs(d) < PenCanvasView.WORK) { // work-zone side of the ring: the sliders
				if (this.slidersOff()) { mode = null; return; }
				mode = d < 0 ? 'size' : 'op'; slide(e); return;
			}
			// The rest of the ring (grips, helper side) drags the disc; only a tap on the bottom grip opens settings.
			mode = 'drag';
			const [b0, b1] = PenCanvasView.GRIPS.bottom;
			grip = ring && d >= b0 && d <= b1; moved = false;
			down = [e.clientX, e.clientY];
			grab = [e.clientX - hub.offsetLeft, e.clientY - hub.offsetTop];
		});
		svg.addEventListener('pointermove', (e) => {
			if (mode === 'drag') {
				if (!moved && Math.hypot(e.clientX - down[0], e.clientY - down[1]) < 6) return; // still a tap
				moved = true;
				this.moveHub(e.clientX - grab[0], e.clientY - grab[1], false);
				return;
			}
			if (mode) slide(e);
		});
		const end = (e: PointerEvent) => {
			this.hubLog(e);
			const was = mode;
			mode = null;
			if (was === 'size') this.setSizeT(this.sizeT(), true);
			else if (was === 'op') this.setOpacity(Math.round(this.opacity * 100), true);
			else if (was === 'drag' && moved) this.moveHub(hub.offsetLeft, hub.offsetTop, true);
			else if (was === 'drag' && grip) this.togglePopover('more');
		};
		svg.addEventListener('pointerup', end);
		svg.addEventListener('pointercancel', end);

		// The opacity number input lives in the colour popover; the range input stays detached for the shared refresh code.
		this.opRange = createEl('input');
		this.opNum = createEl('input');
		this.opNum.className = 'pc-op-num';
		Object.assign(this.opNum, { type: 'number', min: '5', max: '100', step: '1' });
		this.opNum.addEventListener('change', () => this.setOpacity(Number(this.opNum.value), true));
		this.opNum.addEventListener('keydown', (e) => { if (e.key === 'Enter') this.opNum.blur(); e.stopPropagation(); });
		this.layoutHub();
	}

	/**
	 * Place the disc at (x, y) px inside the view, kept fully inside with a margin. The position is stored
	 * as a fraction of the free space so it survives resizes; left-hand mode mirrors it horizontally.
	 */
	private moveHub(x: number, y: number, save: boolean): void {
		const hub = this.toolbarEl, root = this.contentEl;
		const M = 8, freeX = Math.max(1, root.clientWidth - hub.offsetWidth - 2 * M), freeY = Math.max(1, root.clientHeight - hub.offsetHeight - 2 * M);
		const fx = Math.max(0, Math.min(1, (x - M) / freeX)), fy = Math.max(0, Math.min(1, (y - M) / freeY));
		hub.style.left = `${M + fx * freeX}px`;
		hub.style.top = `${M + fy * freeY}px`;
		if (save) {
			const st = this.plugin.settings;
			st.hubX = fx;
			st.hubY = fy;
			void this.plugin.saveSettings();
		}
	}

	/** Apply the stored position (default: top-left). Left-hand mode does not move the disc. */
	private placeHub(): void {
		const st = this.plugin.settings, hub = this.toolbarEl, root = this.contentEl;
		if (!root.clientWidth) return;
		const M = 8, freeX = Math.max(1, root.clientWidth - hub.offsetWidth - 2 * M), freeY = Math.max(1, root.clientHeight - hub.offsetHeight - 2 * M);
		const fx = st.hubX;
		hub.style.left = `${M + fx * freeX}px`;
		hub.style.top = `${M + st.hubY * freeY}px`;
	}

	/** Outline of an annular sector key in the right-hand frame, as x/y relative to the disc centre. */
	private static keyOutline(mid: number, span: number, N = 24): [number, number][] {
		const H = PenCanvasView.HUB, a0 = mid - span / 2;
		const at = (deg: number, r: number): [number, number] => [r * Math.cos((deg * Math.PI) / 180), r * Math.sin((deg * Math.PI) / 180)];
		const arc = (r: number, from: number, to: number) => Array.from({ length: N + 1 }, (_, i) => at(from + ((to - from) * i) / N, r));
		return [...arc(H.r1, a0, a0 + span), ...arc(H.r0, a0 + span, a0)];
	}

	/** A key's sector inset by g px (sides by gs px; corners rounded with radius about k, 0 = sharp), as an SVG path. */
	private static swatchPath(mid: number, span: number, g = 3, k = 6, gs = g): string {
		const H = PenCanvasView.HUB, D = 180 / Math.PI, ro = H.r1 - g, ri = H.r0 + g, a0 = mid - span / 2, a1 = mid + span / 2;
		const P = (deg: number, r: number): [number, number] => [H.R + r * Math.cos(deg / D), H.R + r * Math.sin(deg / D)];
		const oa0 = a0 + Math.asin(gs / ro) * D, oa1 = a1 - Math.asin(gs / ro) * D, ia0 = a0 + Math.asin(gs / ri) * D, ia1 = a1 - Math.asin(gs / ri) * D;
		const kO = (k / ro) * D, kI = (k / ri) * D;
		const O0 = P(oa0, ro), O1 = P(oa1, ro), I0 = P(ia0, ri), I1 = P(ia1, ri);
		const toward = (a: [number, number], b: [number, number], d: number) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [a[0] + ((b[0] - a[0]) * d) / l, a[1] + ((b[1] - a[1]) * d) / l]; };
		const f = (q: number[]) => `${q[0].toFixed(2)} ${q[1].toFixed(2)}`;
		return `M ${f(P(oa0 + kO, ro))} A ${ro} ${ro} 0 0 1 ${f(P(oa1 - kO, ro))} Q ${f(O1)} ${f(toward(O1, I1, k))} L ${f(toward(I1, O1, k))}`
			+ ` Q ${f(I1)} ${f(P(ia1 - kI, ri))} A ${ri} ${ri} 0 0 0 ${f(P(ia0 + kI, ri))} Q ${f(I0)} ${f(toward(I0, O0, k))} L ${f(toward(O0, I0, k))} Q ${f(O0)} ${f(P(oa0 + kO, ro))} Z`;
	}

	/** Key shapes and icon positions; the inner ring is mirrored left-right in left-hand mode. */
	private layoutHub(): void {
		const H = PenCanvasView.HUB, left = this.plugin.settings.leftHand;
		const sx = left ? -1 : 1; // left-hand mode mirrors x
		for (const [line, a] of this.hubSeps) {
			const c = Math.cos((a * Math.PI) / 180) * sx, si = Math.sin((a * Math.PI) / 180);
			line.setAttribute('d', `M ${(H.R + c * H.r0).toFixed(2)} ${(H.R + si * H.r0).toFixed(2)} L ${(H.R + c * H.r1).toFixed(2)} ${(H.R + si * H.r1).toFixed(2)}`);
		}
		for (const k of this.hubKeys) {
			const pts = PenCanvasView.keyOutline(k.mid, k.span);
			k.path.setAttribute('d', 'M ' + pts.map(([x, y]) => `${(H.R + sx * x).toFixed(2)} ${(H.R + y).toFixed(2)}`).join(' L ') + ' Z');
			if (!k.ic) continue;
			const a = (k.mid * Math.PI) / 180, r = Math.sqrt((H.r0 * H.r0 + H.r1 * H.r1) / 2); // half-area radius
			k.ic.style.left = `${H.R + sx * r * Math.cos(a)}px`;
			k.ic.style.top = `${H.R + r * Math.sin(a)}px`;
		}


		this.brushSwatch?.setAttribute('d', PenCanvasView.swatchPath(-90, 36, 2, 0, 5)); // top key: symmetric, no mirroring; inset by half the 4px border, sides 3px more (wider gap to the zones)
		const core = this.coreIcon.parentElement as HTMLElement;
		core.style.left = core.style.top = `${H.R}px`;
		this.placeHub();
		this.drawHubDisk();
	}

	/**
	 * Both sliders sit on the outer ring beside the work zone (Rino: the helper side invites mis-touches):
	 * size on the upper half (grows downwards), opacity on the lower half (grows upwards). They fill the work side
	 * from just inside the grips to a gap in the middle. Angles are in the right-hand frame (0 = right, 90 = down)
	 * as [value 0, value 1]; left-hand mode mirrors them with the keys.
	 */
	private static SLIDERS = { size: [-97, -8], op: [97, 8] } as const;
	/** Edge of the helper zone in the right-hand frame: |angle| < WORK is the work side of the outer ring. */
	private static WORK = 108;
	private static ringTextSeq = 0;
	/**
	 * Grips on the helper side of the outer ring, one key wide, flush with the helper zone's top and bottom
	 * edges (right-hand frame; the helper zone spans 108-252 deg). Top: drag handle. Bottom: settings ("···").
	 */
	private static GRIPS = { top: [216, 252], bottom: [108, 144] } as const;
	private sliderAngle(a: number): number { return this.plugin.settings.leftHand ? 180 - a : a; }
	/** Screen angle (deg) -> angle in the right-hand frame, in (-180, 180]. */
	private sliderFrame(deg: number): number {
		const d = this.plugin.settings.leftHand ? 180 - deg : deg;
		return ((d + 540) % 360) - 180;
	}

	private drawHubDisk(): void {
		const svg = this.hubSvg;
		if (!svg) return;
		const H = PenCanvasView.HUB, R = H.R, W = 2 * R, c = R, r = H.slideR;
		svg.setAttribute('width', String(W));
		svg.setAttribute('height', String(W));
		svg.setAttribute('viewBox', `0 0 ${W} ${W}`);
		const pt = (deg: number, rad = r) => [c + rad * Math.cos((deg * Math.PI) / 180), c + rad * Math.sin((deg * Math.PI) / 180)];
		const arc = (a0: number, a1: number) => {
			const [x0, y0] = pt(a0), [x1, y1] = pt(a1);
			return `M ${x0} ${y0} A ${r} ${r} 0 0 ${a1 > a0 ? 1 : 0} ${x1} ${y1}`;
		};
		const S = PenCanvasView.SLIDERS, A = (a: number) => this.sliderAngle(a);
		const at = (ends: readonly [number, number], t: number) => A(ends[0] + (ends[1] - ends[0]) * t);
		const sA = at(S.size, this.sizeT()), oA = at(S.op, (this.opacity * 100 - 5) / 95);
		const [hx1, hy1] = pt(sA), [hx2, hy2] = pt(oA);
		svg.empty();
		const off = this.slidersOff();
		this.slidersDrawnOff = off;
		const el = <K extends keyof SVGElementTagNameMap>(tag: K, cls: string, attr: Record<string, string | number>, parent: Element = svg) => createSvg(tag, { cls, attr, parent });
		el('circle', 'pc-disk', { cx: c, cy: c, r: R - 1 });
		el('circle', 'pc-disk-sep', { cx: c, cy: c, r: H.slideR - 15 });
		const gg = el('g', 'pc-grip-g', {});
		// Grips: rounded rectangles bent along the ring, ends flush with the helper zone's edges.
		const band = (g0: number, g1: number) => {
			const a0 = Math.min(g0, g1), a1 = Math.max(g0, g1), ri = r - 8.5, ro = r + 8.5, k = 4;
			const dO = (k / ro) * (180 / Math.PI), dI = (k / ri) * (180 / Math.PI), P = (a: number, rad: number) => pt(a, rad).join(' ');
			return `M ${P(a0 + dO, ro)} A ${ro} ${ro} 0 0 1 ${P(a1 - dO, ro)} Q ${P(a1, ro)} ${P(a1, ro - k)} L ${P(a1, ri + k)} Q ${P(a1, ri)} ${P(a1 - dI, ri)}`
				+ ` A ${ri} ${ri} 0 0 0 ${P(a0 + dI, ri)} Q ${P(a0, ri)} ${P(a0, ri + k)} L ${P(a0, ro - k)} Q ${P(a0, ro)} ${P(a0 + dO, ro)} Z`;
		};
		for (const [g0, g1] of [PenCanvasView.GRIPS.top, PenCanvasView.GRIPS.bottom]) el('path', 'pc-grip-band', { d: band(A(g0), A(g1)) }, gg);
		// "Pen Canvas" around the helper side of the ring, between the grips, like the lettering on a badge.
		const tc = A(180), tId = `pc-ring-text-${++PenCanvasView.ringTextSeq}`, tr = r;
		const [tx0, ty0] = pt(tc - 34, tr), [tx1, ty1] = pt(tc + 34, tr);
		el('path', 'pc-ring-text-path', { id: tId, d: `M ${tx0} ${ty0} A ${tr} ${tr} 0 0 1 ${tx1} ${ty1}` });
		const label = el('text', 'pc-ring-text', {});
		const tp = el('textPath', 'pc-ring-text-tp', { href: `#${tId}`, startOffset: '50%' }, label);
		tp.textContent = 'Pen Canvas';
		const sl = el('g', 'pc-sliders', {});
		if (off) sl.classList.add('is-off'); // createSvg's cls string must be a single class (classList.add)
		el('path', 'pc-slide-track', { d: arc(A(S.size[0]), A(S.size[1])) }, sl); el('path', 'pc-slide-track', { d: arc(A(S.op[0]), A(S.op[1])) }, sl);
		el('path', 'pc-slide-fill', { d: arc(A(S.size[0]), sA) }, sl); el('path', 'pc-slide-fill', { d: arc(A(S.op[0]), oA) }, sl);
		el('circle', 'pc-slide-handle', { cx: hx1, cy: hy1, r: 10 }, sl); el('circle', 'pc-slide-handle', { cx: hx2, cy: hy2, r: 10 }, sl);
		// Grip dots. Top: drag handle, a 3 x 2 dot grid along the band. Bottom: "···" for the settings menu.
		const mid = (g: readonly [number, number]) => (g[0] + g[1]) / 2;
		for (const o of [-5, 0, 5]) for (const dr of [-3.5, 3.5]) { const [x, y] = pt(A(mid(PenCanvasView.GRIPS.top) + o), H.slideR + dr); el('circle', 'pc-grip', { cx: x, cy: y, r: 1.8 }); }
		for (const o of [-8, 0, 8]) { const [x, y] = pt(A(mid(PenCanvasView.GRIPS.bottom) + o)); el('circle', 'pc-grip', { cx: x, cy: y, r: 3 }); }
		this.coreText?.setText(this.tool === 'eraser' ? `${this.eraserSize()}px` : `${this.size}px · ${Math.round(this.opacity * 100)}%`);
	}

	/** Popovers open beside the disc (below it when there is room, else above). */
	private placeAboveHub(el: HTMLElement): void {
		el.removeClass('is-hidden');
		const root = this.contentEl.getBoundingClientRect();
		const hub = this.toolbarEl.getBoundingClientRect();
		const x = hub.left - root.left + hub.width / 2 - el.offsetWidth / 2;
		let y = hub.bottom - root.top + 6;
		if (y + el.offsetHeight > root.height - 4) y = hub.top - root.top - el.offsetHeight - 6;
		el.style.left = `${Math.min(Math.max(4, x), root.width - el.offsetWidth - 4)}px`;
		el.style.top = `${Math.max(4, y)}px`;
	}

	/** Fill-style panel: pattern swatches on the left, density on the right (solid is fixed at 100%). */
	private fillStyleMenu(): void {
		const wasFill = this.tool === 'fill';
		this.setTool('fill');
		if (wasFill && this.fillPanel && !this.fillPanel.hasClass('is-hidden')) { this.closeFillPanel(); return; }
		if (!this.fillPanel) this.buildFillPanel();
		this.placeAboveHub(this.fillPanel as HTMLElement);
		this.refreshFillPanel();
	}

	private closeFillPanel(): void { this.fillPanel?.addClass('is-hidden'); }

	private buildFillPanel(): void {
		const p = this.contentEl.createDiv({ cls: 'pc-fill-panel is-hidden' });
		this.shield(p);
		this.fillPanel = p;
		const grid = p.createDiv({ cls: 'pc-fill-grid' });
		for (const [st, label] of fillStyles()) {
			const b = grid.createEl('button', { cls: 'pc-fill-swatch', attr: { 'aria-label': label, 'data-style': st } });
			const cv = b.createEl('canvas');
			cv.width = cv.height = 40 * (window.devicePixelRatio || 1);
			b.addEventListener('click', () => {
				this.fillStyle = st;
				this.refreshFillPanel();
				if (this.selected.size) this.mutateSelected((it) => (it.fill ? this.withFillStyle({ ...it }) : it));
			});
			this.fillSwatches.push(b);
		}
		const side = p.createDiv({ cls: 'pc-fill-density' });
		side.createSpan({ text: tr('密度', 'Density') });
		// Our own slider: a native range input does not move with the S Pen in Obsidian mobile.
		const range = side.createDiv({ cls: 'pc-range', attr: { role: 'slider', tabindex: '0', 'aria-label': tr('密度', 'Density'), 'aria-valuemin': '10', 'aria-valuemax': '100' } });
		range.createDiv({ cls: 'pc-range-fill' });
		range.createDiv({ cls: 'pc-range-thumb' });
		this.densityRange = range;
		this.densityLabel = side.createSpan({ cls: 'pc-fill-density-val' });
		const commit = () => { if (this.selected.size) this.mutateSelected((it) => (it.fill ? this.withFillStyle({ ...it }) : it)); };
		const setD = (v: number) => {
			v = Math.max(10, Math.min(100, Math.round(v / 10) * 10));
			if (v !== this.fillDensity) { this.fillDensity = v; this.refreshFillPanel(); }
		};
		dragArea(range, (fx) => setD(10 + fx * 90), commit);
		range.addEventListener('keydown', (e) => {
			if (range.hasClass('is-disabled')) return;
			const d = e.key === 'ArrowRight' || e.key === 'ArrowUp' ? 10 : e.key === 'ArrowLeft' || e.key === 'ArrowDown' ? -10 : 0;
			if (!d) return;
			e.preventDefault();
			setD(this.fillDensity + d);
			commit();
		});
		// Close when drawing or tapping elsewhere.
		this.registerDomEvent(activeDocument, 'pointerdown', (e) => {
			const t = e.target as Node;
			if (!p.contains(t) && !(this.quickBtns.get('fill') ?? this.toolBtns.get('fill'))?.contains(t)) this.closeFillPanel();
		}, true);
	}

	private refreshFillPanel(): void {
		if (!this.fillPanel) return;
		const solid = this.fillStyle === 'solid';
		for (const b of this.fillSwatches) {
			const st = b.dataset.style as FillStyle;
			b.toggleClass('is-active', st === this.fillStyle);
			const cv = b.querySelector('canvas') as HTMLCanvasElement;
			const c = cv.getContext('2d') as CanvasRenderingContext2D;
			const k = cv.width / 40;
			c.setTransform(1, 0, 0, 1, 0, 0);
			c.clearRect(0, 0, cv.width, cv.height);
			c.setTransform(k, 0, 0, k, 0, 0);
			// Icons are monochrome: white on a dark theme, black on a light theme.
			const mono = activeDocument.body.classList.contains('theme-dark') ? '#ffffff' : '#000000';
			drawFillIcon(c, st, mono);
		}
		const dv = solid ? 100 : this.fillDensity;
		this.densityRange.toggleClass('is-disabled', solid);
		this.densityRange.parentElement?.toggleClass('is-disabled', solid);
		this.densityRange.setAttribute('aria-valuenow', String(dv));
		this.densityRange.setAttribute('aria-disabled', String(solid));
		this.densityRange.style.setProperty('--pc-t', String((dv - 10) / 90));
		this.densityLabel.setText(`${solid ? 100 : this.fillDensity}%`);
	}

	private withFillStyle<T extends Item>(it: T): T {
		delete it.fillStyle; delete it.fillDensity;
		if (this.fillStyle !== 'solid') {
			it.fillStyle = this.fillStyle;
			if (this.fillDensity !== 50) it.fillDensity = this.fillDensity;
		}
		return it;
	}

	/** Opacity in percent. Applies to new ink and, on commit, to the selection. */
	private setOpacity(pct: number, commit: boolean): void {
		if (!isFinite(pct)) return;
		pct = Math.max(5, Math.min(100, Math.round(pct)));
		this.opacity = pct / 100;
		this.opRange.value = String(pct);
		this.opNum.value = String(pct);
		if (commit && this.selected.size) this.mutateSelected((it) => this.recolor(it, it.color.slice(0, 7)));
		this.refreshToolbar();
	}

	/** New colour (current opacity) for an item; its fill follows. */
	private recolor(it: Item, base: string): Item {
		const ink = this.withAlpha(base, this.opacity);
		return { ...it, color: ink, fill: it.fill ? ink : null };
	}

	private withAlpha(c: string, a: number): string {
		if (a >= 1 || !/^#[0-9a-fA-F]{6}$/.test(c)) return c;
		return c + Math.round(a * 255).toString(16).padStart(2, '0');
	}

	/** Current pen colour including opacity. */
	private get ink(): string { return this.withAlpha(this.color, this.opacity); }

	// ---------- popovers (fill styles, background, brush ring) ----------

	/** Opens the custom colour picker beside the disc; a tap outside it counts as Done. */
	private openPicker(opts: PickerOptions): void {
		if (!this.picker) {
			const pk = new ColorPicker(this.contentEl);
			this.picker = pk;
			this.shield(pk.el);
			this.registerDomEvent(activeDocument, 'pointerdown', (e) => {
				if (pk.isOpen() && !pk.el.contains(e.target as Node)) pk.close(true);
			}, true);
		}
		this.closeFillPanel();
		this.picker.open(opts);
		this.placeAboveHub(this.picker.el);
	}

	private togglePopover(name: 'more' | 'tools' | 'colors'): void {
		this.picker?.close(true);
		if (!this.popovers.has(name)) this.buildPopover(name);
		const p = this.popovers.get(name);
		if (!p) return;
		const open = !p.el.hasClass('is-hidden');
		for (const q of this.popovers.values()) q.el.addClass('is-hidden');
		this.closeFillPanel();
		this.hubNote(`${name} ${open ? 'close' : 'open'}`);
		if (open) return;
		this.placePopover(p.el, p.anchor());
		p.refresh();
		const b = p.el.getBoundingClientRect();
		this.hubNote(`${name} at ${Math.round(b.left)},${Math.round(b.top)} ${Math.round(b.width)}x${Math.round(b.height)} hidden=${p.el.hasClass('is-hidden')}`);
	}

	private placePopover(el: HTMLElement, _anchor: Element): void {
		if (!el.hasClass('pc-fan')) { this.placeAboveHub(el); return; }
		// Centre the fan on the disc and open it towards the middle of the view.
		el.removeClass('is-hidden');
		const root = this.contentEl.getBoundingClientRect(), hub = this.toolbarEl.getBoundingClientRect();
		const cx = hub.left + hub.width / 2 - root.left, cy = hub.top + hub.height / 2 - root.top;
		this.fanDir = (Math.atan2(root.height / 2 - cy, root.width / 2 - cx) * 180) / Math.PI;
		const F = PenCanvasView.HUB.R + 8 + 4 * 30 + 60;
		el.style.left = `${cx - F}px`;
		el.style.top = `${cy - F}px`;
		el.style.width = el.style.height = `${2 * F}px`;
	}

	private buildPopover(name: 'more' | 'tools' | 'colors'): void {
		const el = this.contentEl.createDiv({ cls: `pc-popover pc-pop-${name} is-hidden` });
		this.shield(el);
		const anchor = () => (name === 'more' ? this.toolbarEl : name === 'colors' ? this.brushKey : this.coreIcon.parentElement as HTMLElement);
		let refresh = () => {};
		if (name === 'more') {
			// Settings behind the "···" grips: canvas background, fit all, left-hand mode.
			el.createDiv({ cls: 'pc-more-title', text: tr('画布背景', 'Canvas background') });
			const bg = el.createDiv({ cls: 'pc-bg-grid' });
			const swatches: HTMLElement[] = [];
			for (const [label, c] of backgrounds()) {
				const sw = bg.createEl('button', { cls: 'pc-bg-swatch', attr: { 'aria-label': label, 'data-color': c } });
				sw.style.setProperty('--pc-c', c);
				sw.addEventListener('click', () => { this.setBackground(c); refresh(); });
				swatches.push(sw);
			}
			// Second row: background patterns (shown on the current background colour).
			el.createDiv({ cls: 'pc-more-title', text: tr('背景图案', 'Background pattern') });
			const pg = el.createDiv({ cls: 'pc-bg-grid' });
			const pats: HTMLElement[] = [];
			for (const [pat, label] of patterns()) {
				const b = pg.createEl('button', { cls: 'pc-bg-swatch pc-bg-pattern', attr: { 'aria-label': label, 'data-pattern': pat ?? '' } });
				b.addEventListener('click', () => { this.setPattern(pat); refresh(); });
				pats.push(b);
			}
			// Custom colour: a swatch like the others that opens a hidden native picker (the native input itself
			// cannot be sized reliably on mobile).
			const customBtn = bg.createEl('button', { cls: 'pc-bg-swatch pc-bg-custom-btn', attr: { 'aria-label': tr('自定义背景色', 'Custom background color') } });
			customBtn.addEventListener('click', () => {
				el.addClass('is-hidden');
				this.openPicker({
					value: this.doc.background,
					onInput: (c) => { this.doc.background = c; this.applyBackground(); }, // preview only
					onDone: (c) => { this.setBackground(c); refresh(); },
				});
			});
			const acts = el.createDiv({ cls: 'pc-more-acts' });
			const act = (icon: string, text: string, fn: () => void) => {
				const b = acts.createEl('button', { cls: 'pc-more-act' });
				setIcon(b.createSpan(), icon);
				b.createSpan({ text });
				b.addEventListener('click', fn);
				return b;
			};
			act('scan', tr('显示全部', 'Fit all'), () => { el.addClass('is-hidden'); this.fit(); this.scheduleRender(); });
			this.leftBtn = act('pc-left-hand', tr('左手模式', 'Left-hand mode'), () => { void this.plugin.setLeftHand(!this.plugin.settings.leftHand); });
			this.leftBtn.toggleClass('is-active', this.plugin.settings.leftHand);
			refresh = () => {
				for (const sw of swatches) sw.toggleClass('is-active', sw.dataset.color === this.doc.background);
				for (const b of pats) {
					const pat = (b.dataset.pattern || null) as BgPattern | null;
					b.toggleClass('is-active', pat === (this.doc.pattern ?? null));
					const css = this.patternCss(pat, 8);
					b.style.backgroundColor = this.doc.background;
					b.style.backgroundImage = css?.image ?? 'none';
					b.style.backgroundSize = css ? `${css.size}px ${css.size}px` : '';
					b.style.backgroundPosition = css ? `${css.size / 2 - 1}px ${css.size / 2 - 1}px` : '';
				}
				const isCustom = !swatches.some((sw) => sw.dataset.color === this.doc.background);
				customBtn.toggleClass('is-active', isCustom);
				customBtn.style.setProperty('--pc-c', isCustom ? this.doc.background : 'transparent');
			};
		} else if (name === 'tools') {
			const grid = el.createDiv({ cls: 'pc-tool-grid' });
			for (const [t, icon, label] of PenCanvasView.TOOLS.filter(([x]) => !this.quickBtns.has(x))) { // eraser and select have their own keys
				const b = this.btn(grid, icon, label, () => {
					el.addClass('is-hidden');
					if (t === 'fill') this.fillStyleMenu(); else this.setTool(t);
				});
				this.toolBtns.set(t, b);
			}
			refresh = () => { for (const [t, b] of this.toolBtns) b.toggleClass('is-active', t === this.tool); };
		} else {
			// Concepts-style fan: columns of shades radiate out from the disc towards the canvas. Drag along
			// the fan (with momentum) or use the wheel to turn it; tap a cell to pick. Each cell shows its hex code.
			// Turning only rotates an SVG group (cheap); the cells are rebuilt when the fan comes to rest. The
			// visible window and its soft edges are a CSS conic mask, so rotation needs no per-cell work.
			el.addClass('pc-fan');
			const svg = createSvg('svg');
			el.appendChild(svg);
			const rot = createSvg('g');
			svg.appendChild(rot);
			// Labels are not in the rotated group: each is re-placed on every turn so it stays upright and centred
			// in its cell (a rotated group would tilt them, and the upright flip would jump when the fan settles).
			const lab = createSvg('g');
			svg.appendChild(lab);
			let labs: { el: SVGTextElement; a: number; r: number }[] = [];
			const placeLabels = (delta: number) => {
				for (const l of labs) {
					const a = l.a + delta, x = F + l.r * Math.cos((a * Math.PI) / 180), y = F + l.r * Math.sin((a * Math.PI) / 180);
					let rt = (((a + 90) % 360) + 360) % 360;
					if (rt > 90 && rt < 270) rt -= 180; // keep text upright
					l.el.setAttribute('x', x.toFixed(2));
					l.el.setAttribute('y', y.toFixed(2));
					l.el.setAttribute('transform', `rotate(${rt.toFixed(1)} ${x.toFixed(2)} ${y.toFixed(2)})`);
				}
			};
			// Custom colour: our own picker (the native one is a short preset list on Android). The final pick is
			// applied (recolouring a selection once) and remembered in the fan's custom column.
			const openCustom = () => {
				el.addClass('is-hidden');
				this.openPicker({
					value: this.color,
					onInput: (c) => { this.color = c; this.refreshToolbar(); }, // preview only
					onDone: (c) => {
						this.pickColor(c);
						const st = this.plugin.settings;
						if (!FAN_COLUMNS.some((col) => col.includes(c)) && st.recentColors?.[0] !== c) {
							st.recentColors = [c, ...(st.recentColors ?? []).filter((x) => x !== c)].slice(0, 3);
							void this.plugin.saveSettings();
						}
					},
				});
			};
			// No opacity box beside the fan: the disc's right slider sets opacity (Rino, 2026-11-19).
			const STEP = 15, WIN = 210, ROWS = 4, R0 = PenCanvasView.HUB.R + 8, RH = 30, F = R0 + ROWS * RH + 60, EDGE = 14;
			let built = 0; // fanOff the cells were built for
			let spin = 0; // rAF id of the momentum animation
			const turn = (d: number) => {
				this.fanOff += d;
				const delta = this.fanOff - built;
				if (Math.abs(delta) > 60) refresh(); // rebuilt cells cover +-180 deg around the window
				else { rot.setAttribute('transform', `rotate(${delta.toFixed(2)} ${F} ${F})`); placeLabels(delta); }
			};
			const stopSpin = () => { if (spin) { window.cancelAnimationFrame(spin); spin = 0; } };
			let drag: { a: number; moved: boolean; target: string | null; hist: [number, number][] } | null = null;
			const angleAt = (e: { clientX: number; clientY: number }) => {
				const bb = svg.getBoundingClientRect();
				return (Math.atan2(e.clientY - (bb.top + bb.height / 2), e.clientX - (bb.left + bb.width / 2)) * 180) / Math.PI;
			};
			svg.addEventListener('pointerdown', (e) => {
				const tgt = e.target as Element;
				if (!tgt.classList.contains('pc-wedge') && !tgt.classList.contains('pc-wedge-empty')) return;
				const t = tgt.getAttribute('data-color');
				const spinning = !!spin;
				stopSpin();
				try { svg.setPointerCapture(e.pointerId); } catch { /* synthetic events */ }
				// A touch that stops a spinning fan only stops it; it does not pick a colour.
				drag = { a: angleAt(e), moved: spinning, target: spinning ? null : t, hist: [[performance.now(), 0]] };
				e.preventDefault();
			});
			svg.addEventListener('pointermove', (e) => {
				if (!drag) return;
				let d = angleAt(e) - drag.a;
				if (d > 180) d -= 360; else if (d < -180) d += 360;
				if (!drag.moved && Math.abs(d) < 3) return;
				drag.moved = true;
				drag.a = angleAt(e);
				turn(d);
				const now = performance.now();
				drag.hist.push([now, d]);
				while (drag.hist.length > 2 && now - drag.hist[0][0] > 100) drag.hist.shift();
			});
			const release = () => {
				const d = drag;
				drag = null;
				if (!d) return;
				if (!d.moved) {
					if (d.target === 'custom') openCustom();
					else if (d.target) { this.pickColor(d.target); refresh(); }
					return;
				}
				// Momentum: velocity over the last ~100 ms, then exponential decay.
				const now = performance.now(), recent = d.hist.filter(([t]) => now - t <= 100);
				const span = recent.length > 1 ? now - recent[0][0] : 0;
				let v = span > 0 ? recent.slice(1).reduce((s2, [, x]) => s2 + x, 0) / span : 0; // deg per ms
				if (Math.abs(v) < 0.02) { refresh(); return; }
				let last = now;
				const step = (t: number) => {
					const dt = Math.min(40, t - last);
					last = t;
					turn(v * dt);
					v *= Math.pow(0.994, dt); // ~0.9 per frame at 60 fps
					if (Math.abs(v) > 0.01) spin = window.requestAnimationFrame(step);
					else { spin = 0; refresh(); }
				};
				spin = window.requestAnimationFrame(step);
			};
			svg.addEventListener('pointerup', release);
			svg.addEventListener('pointercancel', release);
			let wheelTimer = 0;
			svg.addEventListener('wheel', (e) => {
				e.preventDefault();
				stopSpin();
				turn(-e.deltaY * 0.15);
				window.clearTimeout(wheelTimer);
				wheelTimer = window.setTimeout(() => refresh(), 120);
			}, { passive: false });
			refresh = () => {
				svg.setAttribute('width', String(2 * F)); svg.setAttribute('height', String(2 * F));
				svg.setAttribute('viewBox', `0 0 ${2 * F} ${2 * F}`);
				el.style.width = el.style.height = `${2 * F}px`;
				const w0 = this.fanDir - WIN / 2;
				// Window with soft edges (CSS conic angles start at 12 o'clock; ours at 3 o'clock).
				const mask = `conic-gradient(from ${(w0 + 90).toFixed(1)}deg at 50% 50%, transparent 0deg, #000 ${EDGE}deg, #000 ${WIN - EDGE}deg, transparent ${WIN}deg, transparent 360deg)`;
				svg.style.setProperty('-webkit-mask-image', mask);
				svg.style.setProperty('mask-image', mask);
				const pt = (r: number, d: number) => `${(F + r * Math.cos((d * Math.PI) / 180)).toFixed(2)} ${(F + r * Math.sin((d * Math.PI) / 180)).toFixed(2)}`;
				const cols = [...FAN_COLUMNS.slice(0, -1), ['custom', ...(this.plugin.settings.recentColors ?? []).slice(0, 3)]];
				rot.empty();
				lab.empty();
				rot.removeAttribute('transform');
				const activeCells: SVGPathElement[] = [];
				labs = [];
				// Columns repeat around the circle; build +-180 deg around the window so turning has cells to show.
				const k0 = Math.floor((this.fanDir - 180 - this.fanOff) / STEP), k1 = Math.ceil((this.fanDir + 180 - this.fanOff) / STEP);
				for (let k = k0; k < k1; k++) {
					const a0 = this.fanOff + k * STEP, a1 = a0 + STEP, am = a0 + STEP / 2;
					const col = cols[((k % cols.length) + cols.length) % cols.length];
					// Cells outside the window ignore taps (they are masked out and would block the canvas).
					const rel = (((am - this.fanDir) % 360) + 540) % 360 - 180;
					const off = Math.abs(rel) > WIN / 2 - EDGE / 2;
					for (let j = 0; j < ROWS; j++) {
						const c = col[j];
						const r0 = R0 + j * RH, r1 = r0 + RH;
						const d = `M ${pt(r0, a0)} A ${r0} ${r0} 0 0 1 ${pt(r0, a1)} L ${pt(r1, a1)} A ${r1} ${r1} 0 0 0 ${pt(r1, a0)} Z`;
						// Free slot for a custom colour: not pickable, but it still turns the fan (drag, wheel).
						if (!c) { createSvg('path', { cls: off ? ['pc-wedge-empty', 'is-off'] : 'pc-wedge-empty', attr: { d }, parent: rot }); continue; }
						const isCustom = c === 'custom';
						const on = c === this.color;
						// Cells touch: the stroke is the cell's own colour, which also hides seams between them.
						let fill = c;
						if (isCustom) {
							// Rainbow along the cell (user space), so it turns with the cell and is the same after a rebuild.
							const [gx0, gy0] = pt((r0 + r1) / 2, a0).split(' '), [gx1, gy1] = pt((r0 + r1) / 2, a1).split(' ');
							const g = createSvg('linearGradient', { attr: { id: `pc-rainbow-${k}`, gradientUnits: 'userSpaceOnUse', x1: gx0, y1: gy0, x2: gx1, y2: gy1 }, parent: rot });
							for (const [o, sc] of [['0', '#f00'], ['.33', '#0f0'], ['.66', '#00f'], ['1', '#f0f']]) createSvg('stop', { attr: { offset: o, 'stop-color': sc }, parent: g });
							fill = `url(#pc-rainbow-${k})`;
						}
						const cell = createSvg('path', { cls: ['pc-wedge', ...(on ? ['is-active'] : []), ...(off ? ['is-off'] : [])], attr: { 'data-color': c, fill, d } });
						if (!on) cell.style.stroke = isCustom ? 'none' : /^#f[0-9a-f]f[0-9a-f]f[0-9a-f]$/i.test(c) ? 'var(--background-modifier-border)' : c;
						if (on) activeCells.push(cell); else rot.appendChild(cell); // a colour can appear twice around the circle
						const label = isCustom ? tr('自定义', 'Custom') : c.slice(1).toUpperCase();
						// Inline fill so no theme rule can override it; labels go on top of every cell, the selected one too.
						const r = (r0 + r1) / 2;
						const t = createSvg('text', { cls: 'pc-wedge-code', parent: lab });
						t.style.fill = isCustom ? '#fff' : textOn(c);
						t.textContent = label;
						labs.push({ el: t, a: am, r });
					}
				}
				for (const cell of activeCells) rot.appendChild(cell); // the selected cell after the others so its outline is on top
				placeLabels(0);
				built = this.fanOff;
			};
		}
		this.popovers.set(name, { el, anchor, refresh });
		this.registerDomEvent(activeDocument, 'pointerdown', (e) => {
			const t = e.target as Node;
			if (!el.contains(t) && !anchor().contains(t) && !el.hasClass('is-hidden')) {
				el.addClass('is-hidden');
				this.hubNote(`${name} closed by ${e.type}:${e.pointerType} on ${((t as Element).getAttribute?.('class') ?? t.nodeName).split(' ')[0]}`);
			}
		}, true);
	}



	private eraserSize(): number { return this.plugin.settings.eraserSize; }

	/** Position of the size slider (0..1): pen width 1-30 px, or eraser diameter 6-100 px while erasing. */
	private sizeT(): number {
		return this.tool === 'eraser' ? (this.eraserSize() - 6) / 94 : (this.size - 1) / 29;
	}

	private setSizeT(t: number, commit: boolean): void {
		if (this.tool !== 'eraser') { this.setSize(Math.round(1 + t * 29), commit); return; }
		this.plugin.settings.eraserSize = Math.round(6 + t * 94);
		if (commit) void this.plugin.saveSettings();
		this.refreshToolbar();
	}

	private setSize(px: number, commit: boolean): void {
		this.size = Math.max(1, Math.min(30, px));
		if (commit && this.selected.size) this.mutateSelected((it) => (isFillOnly(it) || it.type === 'formula' ? it : { ...it, size: this.size }));
		this.refreshToolbar();
	}

	private setBackground(c: string): void {
		if (this.broken !== null) return;
		this.doc.background = c;
		this.applyBackground();
		this.requestSave();
		// Remember the last choice: new canvases start with it (each file still keeps its own colour).
		this.plugin.settings.defaultBackground = c;
		this.plugin.settings.bgChosen = true;
		void this.plugin.saveSettings();
	}

	private applyBackground(): void {
		this.stage.style.setProperty('--pc-bg', this.doc.background);
		this.patternKey = '';
		this.applyPattern();
	}

	private setPattern(p: BgPattern | null): void {
		if (this.broken !== null) return;
		if (p) this.doc.pattern = p; else delete this.doc.pattern;
		this.applyBackground();
		this.requestSave();
		this.plugin.settings.defaultPattern = p; // new canvases start with the last pattern picked
		void this.plugin.saveSettings();
	}

	/** CSS gradients for a pattern with period `size` screen px, in a colour that reads on the background. */
	private patternCss(p: BgPattern | null, size: number): { image: string; size: number } | null {
		if (!p || !BG_PATTERNS.includes(p)) return null;
		const bg = this.doc.background;
		const dark = /^#[0-9a-f]{6}/i.test(bg) && textOn(bg.slice(0, 7)) === '#ffffff';
		const c = dark ? 'rgba(255,255,255,0.13)' : 'rgba(0,0,0,0.12)', cd = dark ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.28)';
		const h = `linear-gradient(to bottom, ${c} 1px, transparent 1px)`, v = `linear-gradient(to right, ${c} 1px, transparent 1px)`;
		const image = p === 'grid' ? `${h}, ${v}` : p === 'lines' ? h : `radial-gradient(circle, ${cd} 1.3px, transparent 1.8px)`;
		return { image, size };
	}

	private patternKey = '';
	/** Background pattern on the stage (CSS, under every layer), following pan and zoom. */
	private applyPattern(): void {
		if (!this.stage) return;
		const p = this.doc.pattern ?? null;
		// Keep lines at least 12 px apart on screen: zoomed out, every 2nd, 4th... line is drawn.
		let step = PATTERN_STEP * this.scale;
		while (step < 12) step *= 2;
		const off = p === 'dots' ? step / 2 : 0; // dots on the grid crossings
		const key = `${p}|${step.toFixed(3)}|${(this.vx - off).toFixed(2)}|${(this.vy - off).toFixed(2)}`;
		if (key === this.patternKey) return;
		this.patternKey = key;
		const css = this.patternCss(p, step), st = this.stage.style;
		st.backgroundImage = css?.image ?? '';
		st.backgroundSize = css ? `${step}px ${step}px` : '';
		st.backgroundPosition = css ? `${(this.vx - off).toFixed(2)}px ${(this.vy - off).toFixed(2)}px` : '';
	}

	private setTool(t: Tool): void {
		if (this.tool !== t) {
			this.endLine();
			this.interaction++;
		}
		if (this.fEdit) this.finishEdit(true);
		if (!PenCanvasView.TOGGLE_TOOLS.includes(t)) this.backTool = t;
		this.tool = t;
		if ((PenCanvasView.DRAWER as Tool[]).includes(t) && this.plugin.settings.lastShape !== t) {
			this.plugin.settings.lastShape = t as DrawerKind;
			void this.plugin.saveSettings();
		}
		if (t !== 'select' && this.selected.size) { this.selected.clear(); this.scheduleRender(); }
		this.refreshToolbar();
	}

	private pickColor(c: string): void {
		this.color = c;
		if (this.selected.size) this.mutateSelected((it) => this.recolor(it, c));
		else if (this.tool === 'eraser' || this.tool === 'select' || this.tool === 'hand') this.tool = 'pen';
		this.refreshToolbar();
	}

	private drawRingIfOpen(): void {
		this.drawHubDisk();
	}

	/** Left-hand mode mirrors the keys of the inner ring (not the disc position or the sliders). */
	applyLeftHand(): void {
		const on = this.plugin.settings.leftHand;
		this.leftBtn?.toggleClass('is-active', on);
		if (this.toolbarEl && this.hubLeft !== on) {
			this.hubLeft = on;
			this.toolbarEl.toggleClass('is-left', on);
			this.layoutHub();
			for (const p of this.popovers.values()) p.el.addClass('is-hidden');
			this.closeFillPanel();
		}
	}

	private refreshToolbar(): void {
		for (const [t, b] of this.toolBtns) b.toggleClass('is-active', t === this.tool);
		for (const m of [this.quickBtns, this.drawerBtns]) for (const [t, b] of m) { b.classList.toggle('is-active', t === this.tool); this.keyIcon.get(b)?.toggleClass('is-active', t === this.tool); }
		if (this.shapeKey) {
			const on = (PenCanvasView.DRAWER as Tool[]).includes(this.tool), ic = this.keyIcon.get(this.shapeKey);
			this.shapeKey.classList.toggle('is-active', on);
			const si = PenCanvasView.TOOLS.find(([x]) => x === this.plugin.settings.lastShape);
			if (ic && si) {
				ic.toggleClass('is-active', on);
				if (ic.dataset.icon !== si[1]) { ic.empty(); setIcon(ic, si[1]); ic.dataset.icon = si[1]; }
			}
		}
		this.toolbarEl?.toggleClass('is-hand', this.tool === 'hand');
		this.toolbarEl?.toggleClass('is-select', this.tool === 'select');
		for (const b of this.colorBtns) b.toggleClass('is-active', b.dataset.color === this.color);
		this.brushSwatch?.style.setProperty('--pc-ink', this.ink);
		const ti = PenCanvasView.TOOLS.find(([t]) => t === this.tool);
		if (this.coreIcon && ti && this.coreIcon.dataset.icon !== ti[1]) { this.coreIcon.empty(); setIcon(this.coreIcon, ti[1]); this.coreIcon.dataset.icon = ti[1]; }
		this.drawRingIfOpen();
		if (this.tool !== 'fill') this.closeFillPanel();
		else this.refreshFillPanel();
		this.applyLeftHand();
		const pct = String(Math.round(this.opacity * 100));
		if (this.opRange) { this.opRange.value = pct; this.opNum.value = pct; }
	}

	// ---------- viewport ----------

	private resize(): void {
		const r = this.stage.getBoundingClientRect();
		this.rect = r;
		this.dpr = window.devicePixelRatio || 1;
		this.w = r.width; this.h = r.height;
		for (const c of [this.base, this.live, this.glCanvas]) {
			if (!c) continue;
			c.width = Math.max(1, Math.round(r.width * this.dpr));
			c.height = Math.max(1, Math.round(r.height * this.dpr));
		}
		if (this.needFit && this.w > 0) this.fit();
		if (this.toolbarEl) this.placeHub();
		this.renderBase();
	}

	private fit(): void {
		this.needFit = false;
		const items = this.doc.items;
		if (!items.length || !this.w) { this.vx = 0; this.vy = 0; this.scale = 1; return; }
		let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
		for (const it of items) { const b = itemBBox(it); x0 = Math.min(x0, b.x0); y0 = Math.min(y0, b.y0); x1 = Math.max(x1, b.x1); y1 = Math.max(y1, b.y1); }
		const pad = 40;
		const s = Math.min(1, (this.w - pad * 2) / Math.max(1, x1 - x0), (this.h - pad * 2) / Math.max(1, y1 - y0));
		this.scale = Math.max(0.05, s);
		this.vx = (this.w - (x1 - x0) * this.scale) / 2 - x0 * this.scale;
		this.vy = (this.h - (y1 - y0) * this.scale) / 2 - y0 * this.scale;
	}

	private applyT(c: CanvasRenderingContext2D): void {
		const k = this.dpr * this.scale;
		c.setTransform(k, 0, 0, k, this.dpr * this.vx, this.dpr * this.vy);
	}

	private clearCtx(c: CanvasRenderingContext2D): void {
		c.setTransform(1, 0, 0, 1, 0, 0);
		c.clearRect(0, 0, c.canvas.width, c.canvas.height);
	}

	private toWorld(e: PointerEvent): [number, number] {
		const r = this.rect ?? this.stage.getBoundingClientRect();
		return [(e.clientX - r.left - this.vx) / this.scale, (e.clientY - r.top - this.vy) / this.scale];
	}

	private viewBBox(): BBox {
		return { x0: -this.vx / this.scale, y0: -this.vy / this.scale, x1: (this.w - this.vx) / this.scale, y1: (this.h - this.vy) / this.scale };
	}

	private scheduleRender(): void {
		if (this.viewTimer) { window.clearTimeout(this.viewTimer); this.viewTimer = 0; }
		if (!this.raf) this.raf = window.requestAnimationFrame(() => { this.raf = 0; this.renderBase(); });
		if (this.slidersOff() !== this.slidersDrawnOff) this.drawHubDisk(); // selection changed while selecting
	}

	/** Select tool with nothing selected: the size / opacity sliders would change nothing, so they are dimmed and ignore input. */
	private slidersOff(): boolean { return this.tool === 'select' && this.selected.size === 0; }
	private slidersDrawnOff = false;

	/**
	 * Pan / zoom: when a full render is slow (many fills on screen), show the last full render
	 * stretched to the new view, and render properly once the view stops changing.
	 */
	private scheduleViewRender(): void {
		if (this.lastRenderMs < SLOW_MS || !this.snap) { this.scheduleRender(); return; }
		if (!this.raf) this.raf = window.requestAnimationFrame(() => { this.raf = 0; this.drawSnap(); });
		if (this.viewTimer) window.clearTimeout(this.viewTimer);
		this.viewTimer = window.setTimeout(() => { this.viewTimer = 0; this.scheduleRender(); }, 150);
	}

	private glOn(): boolean {
		if (this.gl?.lost) { this.gl = null; this.glCanvas?.remove(); this.glCanvas = null; } // fall back to 2D fills
		return !!this.gl;
	}

	/** Fills on the WebGL layer (cheap, so drawn for real on every frame, including previews). */
	private renderGL(): void {
		if (!this.glOn()) return;
		const moving = this.moveDx !== 0 || this.moveDy !== 0;
		const k = this.dpr * this.scale;
		(this.gl as GLFillLayer).render(this.doc.items, k, this.dpr * this.vx, this.dpr * this.vy, this.viewBBox(),
			moving ? (it) => (this.selected.has(it.id) ? [this.moveDx, this.moveDy] : null) : null);
	}

	private drawSnap(): void {
		this.renderGL();
		this.applyPattern();
		this.layoutFormulas();
		const sn = this.snap;
		if (!sn || !this.bctx) return;
		const c = this.bctx;
		this.clearCtx(c);
		const k = this.scale / sn.scale;
		c.drawImage(sn.cv, this.dpr * (this.vx - sn.vx * k), this.dpr * (this.vy - sn.vy * k), sn.cv.width * k, sn.cv.height * k);
	}

	/** Draw items (fills first, then lines) that pass `want`, culled to the view. Returns the bbox of selected ones. */
	private drawItems(c: CanvasRenderingContext2D, want: (isSel: boolean) => boolean, offsetSel: boolean): BBox | null {
		const vb = this.viewBBox();
		let sel: BBox | null = null;
		const items = this.visibleItems();
		// Pass 1: fills, pass 2: lines — a fill never covers a line.
		for (const pass of this.glOn() ? [drawLine] : [drawFill, drawLine]) {
			for (const it of items) {
				const isSel = this.selected.has(it.id);
				if (!want(isSel)) continue;
				const b = itemBBox(it);
				if (isSel && pass === drawLine) sel = sel ? { x0: Math.min(sel.x0, b.x0), y0: Math.min(sel.y0, b.y0), x1: Math.max(sel.x1, b.x1), y1: Math.max(sel.y1, b.y1) } : { ...b };
				if (isSel && offsetSel) { c.save(); c.translate(this.moveDx, this.moveDy); pass(c, it); c.restore(); continue; }
				if (!intersects(b, vb)) continue;
				pass(c, it);
			}
		}
		return sel;
	}

	private drawSelBox(c: CanvasRenderingContext2D, sel: BBox | null, dx: number, dy: number): void {
		if (!sel) return;
		c.save();
		c.translate(dx, dy);
		c.setLineDash([6 / this.scale, 4 / this.scale]);
		c.lineWidth = 1 / this.scale;
		c.strokeStyle = '#4c8bf5';
		c.strokeRect(sel.x0, sel.y0, sel.x1 - sel.x0, sel.y1 - sel.y0);
		// Only formulas selected: a resize handle at the bottom-right corner.
		if (this.formulasOnlySelected()) {
			const k = PenCanvasView.HANDLE / this.scale;
			c.setLineDash([]);
			c.fillStyle = '#4c8bf5';
			c.strokeStyle = '#ffffff';
			c.beginPath(); c.rect(sel.x1 - k / 2, sel.y1 - k / 2, k, k); c.fill(); c.stroke();
		}
		c.restore();
	}

	/** Size of the formula resize handle in screen px. */
	private static HANDLE = 14;

	private formulasOnlySelected(): boolean {
		if (!this.selected.size) return false;
		for (const it of this.doc.items) if (this.selected.has(it.id) && it.type !== 'formula') return false;
		return true;
	}

	// ---------- formulas ----------

	/** Create, update, place and remove the formula elements to match the items and the view. */
	private layoutFormulas(): void {
		const layer = this.fLayer;
		if (!layer) return;
		const ready = mathLoaded();
		const vb = this.viewBBox();
		const moving = this.moveDx !== 0 || this.moveDy !== 0;
		const seen = new Set<string>();
		let order = 0;
		for (const it of this.visibleItems()) {
			if (it.type !== 'formula') continue;
			seen.add(it.id);
			let e = this.fEls.get(it.id);
			if (!e) {
				const el = layer.createDiv({ cls: 'pc-math pc-formula', attr: { 'data-id': it.id } });
				e = { el, tex: null, fs: 0, color: '', mw: 0, mh: 0 };
				this.fEls.set(it.id, e);
				this.fRO?.observe(el);
			}
			const el = e.el;
			// Keep the document order (later items on top).
			if (layer.children[order] !== el) layer.insertBefore(el, layer.children[order] ?? null);
			order++;
			if (e.tex !== it.tex && (ready || e.tex === null)) {
				if (ready) renderTex(el, it.tex);
				else { el.empty(); el.createSpan({ cls: 'pc-math-raw', text: it.tex }); }
				e.tex = ready ? it.tex : '';
				e.mw = e.mh = 0;
			}
			if (e.fs !== it.fontSize) { el.style.fontSize = `${it.fontSize}px`; e.fs = it.fontSize; e.mw = e.mh = 0; }
			if (e.color !== it.color) { el.style.color = it.color; e.color = it.color; }
			const dx = moving && this.selected.has(it.id) ? this.moveDx : 0, dy = moving && this.selected.has(it.id) ? this.moveDy : 0;
			const b = itemBBox(it);
			const show = intersects({ x0: b.x0 + dx, y0: b.y0 + dy, x1: b.x1 + dx, y1: b.y1 + dy }, vb);
			el.toggleClass('is-hidden', !show || this.fEdit?.target?.id === it.id); // the one being edited shows as the live preview
			if (show) el.style.transform = `translate(${(this.vx + (it.x + dx) * this.scale).toFixed(2)}px, ${(this.vy + (it.y + dy) * this.scale).toFixed(2)}px) scale(${this.scale})`;
			// Measured size differs from the stored one (new formula, fonts loaded, another device): adopt it.
			if (e.mw > 0 && (Math.abs(e.mw - it.w) > 0.5 || Math.abs(e.mh - it.h) > 0.5)) this.queueSizeFix();
		}
		for (const [id, e] of this.fEls) if (!seen.has(id)) { this.fRO?.unobserve(e.el); e.el.remove(); this.fEls.delete(id); }
		this.layoutLineGuide();
		this.layoutEdit();
		this.layoutHmerButton();
	}

	private measureFormulas(entries: ResizeObserverEntry[]): void {
		let changed = false;
		for (const en of entries) {
			const el = en.target as HTMLElement, id = el.dataset.id;
			const e = id ? this.fEls.get(id) : undefined;
			const w = en.contentRect.width, h = en.contentRect.height;
			if (!e || e.tex === null || !mathLoaded() || w <= 0 || h <= 0) continue; // hidden, or not rendered yet
			e.mw = round(w, 2); e.mh = round(h, 2);
			changed = true;
		}
		if (changed) this.queueSizeFix();
	}

	private sizeFixTimer = 0;
	private queueSizeFix(): void {
		if (this.sizeFixTimer) return;
		this.sizeFixTimer = window.setTimeout(() => { this.sizeFixTimer = 0; this.fixFormulaSizes(); }, 30);
	}

	/**
	 * Store the measured size of each formula in its item (for hit testing, the selection box and fitting). Not an
	 * undoable edit; saved with the next change.
	 */
	private fixFormulaSizes(): void {
		if (this.g) { this.queueSizeFix(); return; } // not while dragging: gestures hold the items
		let any = false;
		const items = this.doc.items.map((it) => {
			if (it.type !== 'formula') return it;
			const e = this.fEls.get(it.id);
			if (!e || e.mw <= 0 || e.tex !== it.tex || e.fs !== it.fontSize) return it;
			if (Math.abs(e.mw - it.w) <= 0.5 && Math.abs(e.mh - it.h) <= 0.5) return it;
			any = true;
			return { ...it, w: e.mw, h: e.mh };
		});
		if (!any) return;
		this.doc.items = items;
		this.scheduleRender();
	}

	/**
	 * Formula being edited in place: the panel with the source, the live result on the canvas (preview) and, for a
	 * formula drawn as a box, the box (the formula is fitted into it while typing).
	 */
	private fEdit: {
		target: FormulaItem | null; x: number; y: number; box: BBox | null; fs: number; per: PerFont | null; tex: string;
		ed: FormulaEditor; prev: HTMLElement; frame: HTMLElement | null; ro: ResizeObserver;
	} | null = null;

	/**
	 * Edit a formula in place: an existing one, or a new one with its top-left corner at (x, y). With a box (dragged
	 * with the formula tool, like a text box) the new formula is scaled to fit inside it.
	 */
	private editFormula(target: FormulaItem | null, x = 0, y = 0, box: BBox | null = null): void {
		if (this.broken !== null || !this.fLayer) return;
		if (this.fEdit) this.finishEdit(true);
		const layer = this.fLayer;
		const prev = layer.createDiv({ cls: 'pc-math pc-formula pc-formula-live' });
		const frame = box ? layer.createDiv({ cls: 'pc-formula-frame' }) : null;
		const fs = target ? target.fontSize : box ? (box.y1 - box.y0) / 1.25 : round(24 / this.scale, 2);
		const tex0 = target?.tex ?? '';
		const ed = new FormulaEditor(this.contentEl, tex0, (tex) => this.previewFormula(tex), () => this.finishEdit(true), () => this.finishEdit(false));
		this.shield(ed.el);
		const ro = new ResizeObserver((es) => {
			const f = this.fEdit, r = es[es.length - 1]?.contentRect;
			if (!f || !r || r.width <= 0 || r.height <= 0 || !f.tex) return;
			f.per = { w: r.width / f.fs, h: r.height / f.fs };
			if (!f.box) return;
			// Largest size that fits the box, but no taller than one line filling its height.
			const fit = fittedFont(f.box, f.per);
			if (Math.abs(fit - f.fs) / f.fs > 0.01) { f.fs = fit; this.layoutFormulas(); }
		});
		ro.observe(prev);
		this.fEdit = { target, x: target?.x ?? x, y: target?.y ?? y, box, fs, per: null, tex: '', ed, prev, frame, ro };
		this.selected.clear();
		this.previewFormula(tex0);
		this.scheduleRender();
	}

	private previewFormula(tex: string): void {
		const f = this.fEdit;
		if (!f) return;
		f.tex = tex;
		if (!tex) { f.prev.empty(); f.per = null; if (f.box) f.fs = (f.box.y1 - f.box.y0) / 1.25; }
		else if (mathLoaded()) renderTex(f.prev, tex);
		else { f.prev.empty(); f.prev.createSpan({ cls: 'pc-math-raw', text: tex }); }
		this.layoutFormulas();
	}

	/** Place the live formula, its box and the editor panel (below the formula, or above when there is no room). */
	private layoutEdit(): void {
		const f = this.fEdit;
		if (!f) return;
		const color = f.target?.color ?? this.ink;
		f.prev.style.color = color;
		f.prev.style.fontSize = `${f.fs}px`;
		f.prev.style.transform = `translate(${(this.vx + f.x * this.scale).toFixed(2)}px, ${(this.vy + f.y * this.scale).toFixed(2)}px) scale(${this.scale})`;
		const w = f.per && f.tex ? f.per.w * f.fs : 0, h = f.per && f.tex ? f.per.h * f.fs : f.fs * 1.25;
		const b = f.box ?? { x0: f.x, y0: f.y, x1: f.x + w, y1: f.y + h };
		if (f.frame) this.placeFrame(f.frame, b);
		const root = this.contentEl.getBoundingClientRect(), st = this.stage.getBoundingClientRect(), p = f.ed.el;
		const ox = st.left - root.left, oy = st.top - root.top;
		const x0 = ox + this.vx + b.x0 * this.scale, y0 = oy + this.vy + b.y0 * this.scale, y1 = oy + this.vy + b.y1 * this.scale;
		let top = y1 + 10;
		if (top + p.offsetHeight > root.height - 4) top = Math.max(4, y0 - p.offsetHeight - 10);
		p.style.left = `${Math.max(4, Math.min(x0, root.width - p.offsetWidth - 4))}px`;
		p.style.top = `${Math.min(top, root.height - p.offsetHeight - 4)}px`;
	}

	/** End in-place editing: keep (save) the text or throw it away. */
	private finishEdit(keep: boolean): void {
		const f = this.fEdit;
		if (!f) return;
		const tex = f.ed.value;
		if (keep && tex && f.box) {
			if (tex !== f.tex) this.previewFormula(tex);
			const r = f.prev.getBoundingClientRect();
			if (r.width && r.height) {
				f.per = { w: r.width / (f.fs * this.scale), h: r.height / (f.fs * this.scale) };
				f.fs = fittedFont(f.box, f.per);
			}
		}
		this.fEdit = null;
		f.ro.disconnect();
		f.ed.destroy();
		f.prev.remove();
		f.frame?.remove();
		this.scheduleRender();
		if (!keep || this.broken !== null) return;
		const size = (fs: number) => (f.per ? { w: round(f.per.w * fs, 2), h: round(f.per.h * fs, 2) } : {});
		if (f.target) {
			const cur = this.doc.items.find((it) => it.id === f.target?.id);
			if (!cur || cur.type !== 'formula' || tex === cur.tex) return;
			if (!tex) { this.removeItem(cur); return; }
			this.replaceItem(cur, { ...cur, tex, ...size(cur.fontSize) });
			return;
		}
		if (!tex) return;
		const fs = round(f.fs, 2);
		const it: FormulaItem = {
			type: 'formula', id: uid(), color: this.ink, size: 0, fill: null, tex, x: round(f.x, 2), y: round(f.y, 2), fontSize: fs,
			w: round(f.per ? f.per.w * fs : Math.max(1, tex.length) * 0.5 * fs, 2), h: round(f.per ? f.per.h * fs : 1.2 * fs, 2),
		};
		this.commit(it);
		this.selectFormula(it);
	}

	private selectFormula(it: FormulaItem): void {
		this.setTool('select');
		this.selected.clear();
		this.selected.add(it.id);
		this.scheduleRender();
	}

	// ---------- handwriting -> formula ----------

	private buildHmerButton(root: HTMLElement): void {
		const b = root.createDiv({ cls: 'pc-hmer-btn is-hidden', attr: { 'aria-label': tr('把选中的手写识别为公式', 'Recognize the selected handwriting as a formula') } });
		setIcon(b.createSpan({ cls: 'pc-hmer-ic' }), 'sigma');
		b.createSpan({ cls: 'pc-hmer-label', text: tr('识别公式', 'Recognize') });
		this.shield(b);
		b.addEventListener('pointerdown', (e) => e.stopPropagation());
		this.onTap(b, () => { void this.recognizeSelection(); });
		this.hmerBtn = b;
	}

	private selectedStrokes(): StrokeItem[] {
		return this.doc.items.filter((it): it is StrokeItem => it.type === 'stroke' && this.selected.has(it.id) && it.points.length > 0);
	}

	/** Show the button above the selection while handwriting is selected with the select tool. */
	private layoutHmerButton(): void {
		const b = this.hmerBtn;
		if (!b) return;
		const moving = this.moveDx !== 0 || this.moveDy !== 0;
		const sb = this.plugin.settings.hmerEnabled && this.tool === 'select' && !this.fEdit && !moving && this.broken === null && this.selectedStrokes().length ? this.selectionBBox() : null;
		b.toggleClass('is-hidden', !sb);
		b.toggleClass('is-busy', this.pendingRecognitions > 0);
		if (!sb) return;
		const root = this.contentEl.getBoundingClientRect(), st = this.stage.getBoundingClientRect();
		const ox = st.left - root.left, oy = st.top - root.top;
		const x1 = ox + this.vx + sb.x1 * this.scale, y0 = oy + this.vy + sb.y0 * this.scale, y1 = oy + this.vy + sb.y1 * this.scale;
		let top = y0 - b.offsetHeight - 8;
		if (top < 4) top = Math.min(y1 + 8, root.height - b.offsetHeight - 4);
		b.style.left = `${Math.max(4, Math.min(x1 - b.offsetWidth, root.width - b.offsetWidth - 4))}px`;
		b.style.top = `${Math.max(4, top)}px`;
	}

	private placeFrame(frame: HTMLElement, b: BBox): void {
		Object.assign(frame.style, {
			left: `${this.vx + b.x0 * this.scale}px`, top: `${this.vy + b.y0 * this.scale}px`,
			width: `${(b.x1 - b.x0) * this.scale}px`, height: `${(b.y1 - b.y0) * this.scale}px`,
		});
	}

	/** During a pause the preview replaces only the ink the model has already read.
	 * History keeps the raw strokes until the entire line is committed. */
	private visibleItems(): Item[] {
		if (!this.lines.size) return this.doc.items;
		const hidden = new Set<Item>(), previews: FormulaItem[] = [];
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

	private resetWritingLines(): void {
		window.clearTimeout(this.lineTimer);
		this.writingLine = null;
		if (this.g?.line || this.g?.kind === 'formula') this.cancelGesture();
		this.lines.clear();
		this.layoutLineGuide();
	}

	private lineRegion(line: WritingLine): { left: number; start: number; right: number; top: number; bottom: number; baseline: number } | null {
		const f = line.result?.formula;
		let b = f ? { x0: f.x, y0: f.y, x1: f.x + f.w, y1: f.y + f.h } : null;
		const include = (p: BBox) => {
			if (!b) { b = { ...p }; return; }
			b.x0 = Math.min(b.x0, p.x0); b.y0 = Math.min(b.y0, p.y0);
			b.x1 = Math.max(b.x1, p.x1); b.y1 = Math.max(b.y1, p.y1);
		};
		for (let i = line.result?.count ?? 0; i < line.strokes.length; i++) include(itemGeomBBox(line.strokes[i]));
		if (this.g?.line === line && this.g.lineInkBox) include(this.g.lineInkBox);
		if (!b) return null;
		const h = Math.max(b.y1 - b.y0, (f ? 8 : 24) / this.scale);
		return { left: b.x0 - h * 0.25, start: b.x0, right: b.x1 + 3 * h, top: b.y0 - h * 0.65, bottom: b.y1 + h * 0.65,
			baseline: f ? f.y + f.h : b.y1 - 0.1 * (b.y1 - b.y0) };
	}

	private continuesLine(line: WritingLine, x: number, y: number): boolean {
		const r = this.lineRegion(line);
		return !r || (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom);
	}

	private layoutLineGuide(): void {
		const r = this.writingLine && this.lineRegion(this.writingLine);
		if (!r || !this.fLayer) {
			this.lineGuide?.remove();
			this.lineGuide = null;
			return;
		}
		this.lineGuide ??= this.fLayer.createDiv({ cls: 'pc-line-guide', attr: { 'aria-hidden': 'true' } });
		Object.assign(this.lineGuide.style, {
			left: `${this.vx + r.start * this.scale}px`, top: `${this.vy + r.baseline * this.scale}px`,
			width: `${(r.right - r.start) * this.scale}px`,
		});
	}

	private armLineTimer(line: WritingLine): void {
		window.clearTimeout(this.lineTimer);
		this.lineTimer = window.setTimeout(() => { if (this.writingLine === line) this.readLine(line); }, 800);
	}

	private endLine(): void {
		const line = this.writingLine;
		if (!line) return;
		window.clearTimeout(this.lineTimer);
		this.writingLine = null;
		this.layoutLineGuide();
		line.closed = true;
		if (this.g?.line === line && this.g.stroke) {
			this.commit(this.g.stroke);
			line.strokes.push(this.g.stroke);
			this.g = null;
		}
		if (!line.strokes.length) this.lines.delete(line);
		else if (line.result?.count === line.strokes.length) this.commitLine(line);
		else this.readLine(line);
	}

	private commitLine(line: WritingLine): void {
		const result = line.result;
		if (!result) return;
		this.lines.delete(line);
		this.replaceInk(line.strokes, result.formula);
		void this.plugin.hmer.saveSample({ strokes: line.strokes, rec: result.rec }, result.rec.tex, line.file?.path ?? null);
	}

	private readLine(line: WritingLine): void {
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
			if (!valid()) return;
			line.job = null;
			if (line.result?.count !== line.strokes.length) {
				// An unsuccessful read exposes every original stroke, including those of an earlier preview.
				this.lines.delete(line);
				if (line === this.writingLine) { this.writingLine = null; this.layoutLineGuide(); }
				this.snap = null;
				this.scheduleRender();
				this.requestSave();
			}
		});
	}

	private replaceInk(strokes: StrokeItem[], formula: FormulaItem): void {
		const sources = new Set<Item>(strokes);
		this.snapshot();
		if (!this.plugin.settings.hmerKeepInk) this.doc.items = this.doc.items.filter((it) => !sources.has(it));
		this.doc.items.push(formula);
		this.snap = null;
		this.scheduleRender();
		this.requestSave();
	}

	async recognizeSelection(): Promise<void> {
		if (this.broken !== null) return;
		if (this.pendingRecognitions) { new Notice(tr('正在识别，请稍候', 'Recognition in progress, please wait')); return; }
		const strokes = this.selectedStrokes();
		if (!strokes.length) { new Notice(tr('先用选择工具框选手写的公式', 'Select some handwriting with the select tool first')); return; }
		const interaction = this.interaction;
		await this.recognizeStrokes(strokes, () => true, (item, rec) => {
			this.replaceInk(strokes, item);
			if (this.interaction === interaction && !this.writingLine && !this.fEdit) this.selectFormula(item);
			void this.plugin.hmer.saveSample({ strokes, rec }, rec.tex, this.file?.path ?? null);
		}, () => { new Notice(tr('手写内容已改变，请重新识别', 'Handwriting changed during recognition, please recognize again')); });
	}

	private showDisabledHint(): void {
		if (this.disabledHintShown) return;
		this.disabledHintShown = true;
		new Notice(tr('手写公式识别已关闭，可使用键盘输入 LaTeX。', 'Handwriting recognition is disabled. Use the keyboard to enter LaTeX.'));
	}

	private recognizeStrokes(strokes: StrokeItem[], valid: () => boolean, accept: (item: FormulaItem, rec: Recognition) => void, onInkChanged?: () => void): Promise<void> {
		if (!this.plugin.settings.hmerEnabled) {
			this.showDisabledHint();
			return Promise.resolve();
		}
		const doc = this.doc, layer = this.fLayer;
		const current = () => layer !== null && this.fLayer === layer && this.doc === doc && this.broken === null && valid();
		this.pendingRecognitions++;
		this.lineBusy?.removeClass('is-hidden');
		this.layoutHmerButton();
		this.recognitionQueue = this.recognitionQueue.then(async () => {
			if (!current() || !layer) return;
			const rec = await this.plugin.hmer.recognizer();
			if (!current()) return;
			const result = await rec.run(strokes.map((s) => s.points));
			if (!current()) return;
			if (!result.tokens.length || !result.tex.trim()) { new Notice(tr('没有识别出内容', 'Nothing was recognized')); return; }
			const item = await this.fitRecognizedFormula(layer, strokes, result.tex);
			// Move, resize and erase gestures own their history entry until pointer-up.
			while (current() && this.g) await new Promise((resolve) => window.setTimeout(resolve, 40));
			const present = new Set(doc.items);
			if (!current()) return;
			if (strokes.some((s) => !present.has(s))) { onInkChanged?.(); return; }
			accept(item, result);
		}).catch((e) => {
			if (current()) new Notice(tr('公式识别失败：', 'Formula recognition failed: ') + (e instanceof Error ? e.message : String(e)), 10000);
		}).finally(() => {
			this.pendingRecognitions--;
			this.lineBusy?.toggleClass('is-hidden', this.pendingRecognitions === 0);
			if (this.fLayer) this.layoutHmerButton();
		});
		return this.recognitionQueue;
	}

	private async fitRecognizedFormula(layer: HTMLElement, strokes: StrokeItem[], tex: string): Promise<FormulaItem> {
		const box = inkBox(strokes);
		// Dots and horizontal/vertical strokes can have zero extent on one axis.
		const minExtent = Math.max(1, strokes[0].size);
		box.x1 = Math.max(box.x1, box.x0 + minExtent);
		box.y1 = Math.max(box.y1, box.y0 + minExtent);
		const ready = await mathReady();
		const el = layer.createDiv({ cls: 'pc-math pc-formula' });
		let per: PerFont;
		try {
			el.style.visibility = 'hidden';
			el.style.fontSize = '100px';
			if (ready) { renderTex(el, tex); await finishRenderMath(); }
			else el.createSpan({ cls: 'pc-math-raw', text: tex });
			const r = el.getBoundingClientRect();
			per = { w: r.width / 100 || tex.length * 0.5, h: r.height / 100 || 1.2 };
		} finally { el.remove(); }
		const fs = Math.max(0.01, round(fittedFont(box, per), 2));
		return { type: 'formula', id: uid(), size: 0, fill: null, tex, color: strokes[0].color,
			x: round(box.x0, 2), y: round(box.y0, 2), fontSize: fs, w: round(per.w * fs, 2), h: round(per.h * fs, 2) };
	}

	private removeItem(old: Item): void {
		this.snapshot();
		this.doc.items = this.doc.items.filter((it) => it !== old);
		this.scheduleRender();
		this.requestSave();
	}

	/** Topmost formula at (x, y) within r. */
	private formulaAt(x: number, y: number, r: number): FormulaItem | null {
		for (let i = this.doc.items.length - 1; i >= 0; i--) {
			const it = this.doc.items[i];
			if (it.type === 'formula' && hitItem(it, x, y, r)) return it;
		}
		return null;
	}

	private layer(): CanvasRenderingContext2D {
		const cv = createEl('canvas');
		cv.width = this.bctx.canvas.width; cv.height = this.bctx.canvas.height;
		const c = cv.getContext('2d') as CanvasRenderingContext2D;
		this.applyT(c);
		return c;
	}

	private renderBase(): void {
		if (!this.bctx) return;
		const c = this.bctx;
		const moving = this.moveDx !== 0 || this.moveDy !== 0;
		this.renderGL();
		this.layoutFormulas();
		this.applyPattern();
		if (!moving) this.moveLayers = null;
		else if (this.moveLayers || this.lastRenderMs >= SLOW_MS) {
			// Dragging a selection over a heavy scene: render the rest and the selection once, then just shift a bitmap.
			if (!this.moveLayers || this.moveLayers.scale !== this.scale || this.moveLayers.vx !== this.vx || this.moveLayers.vy !== this.vy) {
				const rest = this.layer(), selc = this.layer();
				this.drawItems(rest, (s) => !s, false);
				const dx = this.moveDx, dy = this.moveDy;
				this.moveDx = this.moveDy = 0; // draw the selection at its original place
				this.drawSelBox(selc, this.drawItems(selc, (s) => s, false), 0, 0);
				this.moveDx = dx; this.moveDy = dy;
				this.moveLayers = { rest: rest.canvas, sel: selc.canvas, scale: this.scale, vx: this.vx, vy: this.vy };
			}
			const L = this.moveLayers;
			this.clearCtx(c);
			c.drawImage(L.rest, 0, 0);
			c.drawImage(L.sel, this.moveDx * this.scale * this.dpr, this.moveDy * this.scale * this.dpr);
			return;
		}
		const t0 = performance.now();
		this.clearCtx(c);
		this.applyT(c);
		this.drawSelBox(c, this.drawItems(c, () => true, moving), this.moveDx, this.moveDy);
		// Recording the commands is cheap; the real cost (rasterising, often on the GPU) shows up as a late next frame.
		this.lastRenderMs = Math.max(this.lastRenderMs * 0.5, performance.now() - t0);
		window.requestAnimationFrame(() => { const d = performance.now() - t0 - 17; if (d > this.lastRenderMs) this.lastRenderMs = d; });
		if (moving) return;
		// Keep a copy for fast pan / zoom previews (only needed when rendering is slow).
		if (this.lastRenderMs >= SLOW_MS) {
			const w = c.canvas.width, h = c.canvas.height;
			const cv = this.snap?.cv.width === w && this.snap.cv.height === h ? this.snap.cv : Object.assign(createEl('canvas'), { width: w, height: h });
			const sc = cv.getContext('2d') as CanvasRenderingContext2D;
			sc.clearRect(0, 0, w, h);
			sc.drawImage(c.canvas, 0, 0);
			this.snap = { cv, scale: this.scale, vx: this.vx, vy: this.vy };
		} else this.snap = null;
	}

	private selectionBBox(): BBox | null {
		let sel: BBox | null = null;
		for (const it of this.doc.items) {
			if (!this.selected.has(it.id)) continue;
			const b = itemBBox(it);
			sel = sel ? { x0: Math.min(sel.x0, b.x0), y0: Math.min(sel.y0, b.y0), x1: Math.max(sel.x1, b.x1), y1: Math.max(sel.y1, b.y1) } : { ...b };
		}
		return sel;
	}

	// ---------- history ----------

	private snapshot(): void {
		this.undoStack.push(this.doc.items.slice());
		if (this.undoStack.length > 200) this.undoStack.shift();
		this.redoStack = [];
	}

	private dropPendingLines(all: boolean): void {
		let changed = false;
		for (const line of this.lines) {
			if (line.closed && (all || (line.result && line.result.count < line.strokes.length))) {
				this.lines.delete(line);
				changed = true;
			}
		}
		if (changed) { this.snap = null; this.scheduleRender(); this.requestSave(); }
	}

	private finishLineForHistory(): void {
		this.dropPendingLines(true);
		const line = this.writingLine;
		if (!line) return;
		if (line.result?.count === line.strokes.length) this.endLine();
		else {
			// Undo a still-unrecognized stroke as ordinary ink. Ignore any obsolete model result.
			this.lines.delete(line);
			this.writingLine = null;
			this.layoutLineGuide();
			window.clearTimeout(this.lineTimer);
			if (this.g?.line === line) this.cancelGesture();
			this.snap = null;
			this.scheduleRender();
		}
	}

	private undo(): void {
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

	private redo(): void {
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

	private mutateSelected(fn: (it: Item) => Item): void {
		if (this.broken !== null) return;
		this.snapshot();
		this.doc.items = this.doc.items.map((it) => (this.selected.has(it.id) ? fn(it) : it));
		this.scheduleRender();
		this.requestSave();
	}

	private copySelected(): void {
		if (!this.selected.size) { new Notice(tr('先选中要复制的内容', 'Select something to copy first')); return; }
		clipboard = this.doc.items.filter((it) => this.selected.has(it.id)).map((it) => JSON.parse(JSON.stringify(it)) as Item);
		pasteCount = 0;
	}

	/** Paste the copied items, offset a little more each time; centred in the view when the originals are off screen. */
	private paste(): void {
		if (!clipboard.length) { new Notice(tr('还没有复制内容', 'Nothing has been copied yet')); return; }
		if (this.broken !== null) return;
		let b: BBox | null = null;
		for (const it of clipboard) {
			const q = itemBBox(it);
			b = b ? { x0: Math.min(b.x0, q.x0), y0: Math.min(b.y0, q.y0), x1: Math.max(b.x1, q.x1), y1: Math.max(b.y1, q.y1) } : { ...q };
		}
		if (!b) return;
		const vb = this.viewBBox();
		let dx: number, dy: number;
		if (intersects(b, vb)) { pasteCount++; dx = dy = (24 / this.scale) * pasteCount; }
		else { dx = (vb.x0 + vb.x1 - b.x0 - b.x1) / 2; dy = (vb.y0 + vb.y1 - b.y0 - b.y1) / 2; }
		this.snapshot();
		this.selected.clear();
		for (const it of clipboard) {
			const n = { ...translateItem(it, dx, dy), id: uid() };
			this.doc.items.push(n);
			this.selected.add(n.id);
		}
		this.scheduleRender();
		this.requestSave();
	}

	private deleteSelected(): void {
		if (!this.selected.size || this.broken !== null) return;
		this.snapshot();
		this.doc.items = this.doc.items.filter((it) => !this.selected.has(it.id));
		this.selected.clear();
		this.scheduleRender();
		this.requestSave();
	}

	// ---------- input ----------

	private newGesture(e: PointerEvent, kind: Gesture['kind']): Gesture {
		const [x, y] = this.toWorld(e);
		return { pid: e.pointerId, pointerType: e.pointerType, kind, sx: x, sy: y, cx: x, cy: y, lx: e.clientX, ly: e.clientY, t0: e.timeStamp, events: 0, coalesced: 0, pmin: 1, pmax: 0 };
	}

	private onDown = (e: PointerEvent): void => {
		if (this.broken !== null) return;
		this.diag.types.add(e.pointerType);
		this.rect = this.stage.getBoundingClientRect();
		if (this.drawerOpen) this.setDrawer(false);
		if (this.fEdit) { this.finishEdit(true); return; } // a tap on the canvas finishes the formula being edited

		if (e.pointerType === 'touch') {
			if (this.g && this.g.pointerType !== 'touch') return; // palm rejection while pen/mouse is active
			this.touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
			this.capture(e.pointerId);
			if (this.touches.size >= 2) {
				if (this.g) this.cancelGesture();
				this.startPinch();
				return;
			}
			if (this.plugin.settings.penOnly || this.tool === 'hand') { this.g = this.newGesture(e, 'pan'); return; }
			this.startTool(e, this.tool);
			return;
		}

		// Pen or mouse: a touch gesture in progress (e.g. resting palm) yields to the pen.
		if (this.g && this.g.pointerType === 'touch') this.cancelGesture();
		this.pinch = null;
		if (this.g) return;
		this.capture(e.pointerId);
		if (e.pointerType === 'mouse' && (e.button === 1 || this.tool === 'hand')) { this.g = this.newGesture(e, 'pan'); return; }
		if (e.pointerType === 'mouse' && e.button !== 0) return;
		let tool = this.tool;
		// Pen eraser end (button 5 / buttons&32) or barrel button (buttons&2) -> eraser while held.
		if (e.pointerType === 'pen' && (e.button === 5 || (e.buttons & 32) !== 0 || (e.buttons & 2) !== 0)) tool = 'eraser';
		if (tool === 'hand') { this.g = this.newGesture(e, 'pan'); return; }
		this.startTool(e, tool);
	};

	private capture(id: number): void {
		try { this.stage.setPointerCapture(id); } catch { /* pointer already gone */ }
	}

	private pressure(e: PointerEvent): number {
		if (e.pointerType !== 'pen') return 0.5;
		const p = Math.min(1, Math.max(0.02, e.pressure || 0.02));
		return Math.pow(p, this.plugin.settings.pressureGamma);
	}

	private startTool(e: PointerEvent, tool: Tool): void {
		this.interaction++;
		let line: WritingLine | null = null;
		let tapTarget: FormulaItem | null = null;
		const penFormula = tool === 'formula' && e.pointerType !== 'mouse';
		if (penFormula && !this.plugin.settings.hmerEnabled) this.showDisabledHint();
		if (penFormula && this.plugin.settings.hmerEnabled) {
			const [x, y] = this.toWorld(e);
			line = this.writingLine;
			if (line && !this.continuesLine(line, x, y)) { this.endLine(); line = null; }
			if (!line) {
				tapTarget = this.formulaAt(x, y, 8 / this.scale);
				line = { file: this.file, strokes: [], id: uid(), revision: 0, closed: false, result: null, job: null };
				this.writingLine = line;
				this.lines.add(line);
			}
			window.clearTimeout(this.lineTimer);
			line.revision++;
			line.job = null;
			tool = 'pen';
		} else {
			if (this.writingLine) this.endLine();
			this.dropPendingLines(false);
		}
		const st = this.plugin.settings;
		if (tool === 'pen') {
			const g = this.newGesture(e, 'stroke');
			if (line) {
				g.line = line;
				g.lineInkBox = { x0: g.sx, x1: g.sx, y0: g.sy, y1: g.sy };
			}
			g.hitId = tapTarget?.id;
			const p = this.pressure(e);
			g.stroke = {
				type: 'stroke', id: uid(), color: this.ink, size: this.size, fill: null,
				thinning: st.thinning, smoothing: st.smoothing, streamline: st.streamline, sim: e.pointerType !== 'pen',
				points: [[g.sx, g.sy, p]],
			};
			g.pmin = g.pmax = p;
			g.lo = new LiveOutline({ size: this.size, thinning: st.thinning, smoothing: st.smoothing, streamline: st.streamline, sim: e.pointerType !== 'pen' });
			const m = /^(#[0-9a-fA-F]{6})([0-9a-fA-F]{2})$/.exec(this.ink);
			g.rgb = m ? m[1] : this.ink; g.alpha = m ? parseInt(m[2], 16) / 255 : 1;
			this.g = g;
			if (line) this.layoutLineGuide();
			this.drawLiveStroke([]);
		} else if (tool === 'eraser') {
			this.g = this.newGesture(e, 'erase');
			this.eraseAt(this.g.sx, this.g.sy);
		} else if (tool === 'fill') {
			const [x, y] = this.toWorld(e);
			this.bucket(x, y);
		} else if (tool === 'formula') {
			// Drag a box for a new formula (like a text box), tap to add one at the default size, tap a formula to edit it. Acts on pointer-up.
			const g = this.newGesture(e, 'formula');
			g.hitId = this.formulaAt(g.sx, g.sy, 8 / this.scale)?.id;
			this.g = g;
		} else if (tool === 'select') {
			const [x, y] = this.toWorld(e);
			const sb = this.selectionBBox();
			// Resize handle of a formula selection.
			if (sb && this.formulasOnlySelected() && Math.hypot(x - sb.x1, y - sb.y1) * this.scale <= PenCanvasView.HANDLE) {
				const gb = this.selectionGeomBBox() as BBox;
				const g = this.newGesture(e, 'scale');
				this.snapshot();
				g.orig = this.doc.items;
				g.anchor = [gb.x0, gb.y0, gb.x1, gb.y1];
				this.g = g;
				return;
			}
			// Tap/click on an item's outline (or inside a filled one) selects just that item, topmost first.
			// Unfilled shapes are only hit on their line, so the outer of two nested circles can be picked alone.
			const r = 8 / this.scale;
			let hit: Item | null = null;
			for (let i = this.doc.items.length - 1; i >= 0; i--) {
				const it = this.doc.items[i];
				if (!isFillOnly(it) && hitItem(it, x, y, r)) { hit = it; break; }
			}
			if (!hit) for (let i = this.doc.items.length - 1; i >= 0; i--) {
				const it = this.doc.items[i];
				if (isFillOnly(it) && hitItem(it, x, y, 0)) { hit = it; break; }
			}
			if (hit && !this.selected.has(hit.id)) {
				if (!e.shiftKey) this.selected.clear();
				this.selected.add(hit.id);
				this.scheduleRender();
			}
			const inSel = sb && x >= sb.x0 && x <= sb.x1 && y >= sb.y0 && y <= sb.y1;
			if (hit || inSel) {
				const g = this.newGesture(e, 'move');
				g.hitId = hit?.id;
				g.sel0 = this.selectionGeomBBox() ?? undefined;
				this.buildSnap(g, this.selected);
				this.g = g;
			} else {
				if (!e.shiftKey) this.selected.clear();
				this.scheduleRender();
				this.g = this.newGesture(e, 'box');
			}
		} else if (tool !== 'hand') {
			const g = this.newGesture(e, 'shape');
			this.buildSnap(g, null);
			g.sx += this.snap1([g.sx], g.snapX).d;
			g.sy += this.snap1([g.sy], g.snapY).d;
			g.shape = { type: tool, id: uid(), color: this.ink, size: this.size, fill: null, x1: g.sx, y1: g.sy, x2: g.sx, y2: g.sy };
			this.g = g;
		}
	}

	private onMove = (e: PointerEvent): void => {
		const pe = e as PEvt;
		if (e.pointerType === 'touch' && this.touches.has(e.pointerId)) {
			this.touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
			if (this.pinch) { this.updatePinch(); return; }
		}
		const g = this.g;
		if (!g || g.pid !== e.pointerId) return;
		g.events++;
		const evs = pe.getCoalescedEvents?.() ?? [];
		const list = evs.length ? evs : [e];
		g.coalesced += list.length;
		const [x, y] = this.toWorld(e);
		g.cx = x; g.cy = y;

		switch (g.kind) {
			case 'pan':
				this.vx += e.clientX - g.lx; this.vy += e.clientY - g.ly;
				g.lx = e.clientX; g.ly = e.clientY;
				this.scheduleViewRender();
				break;
			case 'stroke': {
				const s = g.stroke as StrokeItem;
				for (const ev of list) {
					const [wx, wy] = this.toWorld(ev);
					const p = this.pressure(ev);
					if (p < g.pmin) g.pmin = p;
					if (p > g.pmax) g.pmax = p;
					s.points.push([wx, wy, p]);
					const b = g.lineInkBox;
					if (b) {
						b.x0 = Math.min(b.x0, wx); b.y0 = Math.min(b.y0, wy);
						b.x1 = Math.max(b.x1, wx); b.y1 = Math.max(b.y1, wy);
					}
				}
				let pred: Pt[] = [];
				if (this.plugin.settings.prediction && pe.getPredictedEvents) {
					// Use only the first predicted sample: further ones overshoot on curves.
					pred = pe.getPredictedEvents().slice(0, 1).map((ev) => { const [wx, wy] = this.toWorld(ev); return [wx, wy, this.pressure(ev)] as Pt; });
				}
				if (g.line) this.layoutLineGuide();
				this.drawLiveStroke(pred);
				break;
			}
			case 'erase':
				for (const ev of list) { const [wx, wy] = this.toWorld(ev); this.eraseAt(wx, wy); }
				break;
			case 'shape': {
				const sh = g.shape as ShapeItem;
				const rx = this.snap1([x], g.snapX), ry = this.snap1([y], g.snapY);
				sh.x2 = x + rx.d; sh.y2 = y + ry.d;
				const label = this.stickyShape(sh);
				g.cx = sh.x2; g.cy = sh.y2;
				this.clearCtx(this.lctx); this.applyT(this.lctx); drawShape(this.lctx, sh);
				if (label) this.drawLabel(label, sh.x2, sh.y2);
				else this.drawGuides(rx.at, ry.at);
				break;
			}
			case 'scale': {
				// Scale the selected formulas about the top-left corner: the pen's projection on the box diagonal.
				const [ax, ay, bx, by] = g.anchor as [number, number, number, number];
				const ux = bx - ax, uy = by - ay, l2 = ux * ux + uy * uy;
				if (!l2) break;
				let f = ((x - ax) * ux + (y - ay) * uy) / l2;
				let minFs = Infinity;
				for (const it of g.orig as Item[]) if (it.type === 'formula' && this.selected.has(it.id)) minFs = Math.min(minFs, it.fontSize);
				f = Math.max(f, 4 / this.scale / minFs); // no smaller than 4 px on screen
				this.doc.items = (g.orig as Item[]).map((it) => (it.type === 'formula' && this.selected.has(it.id) ? scaleFormula(it, ax, ay, f) : it));
				this.scheduleRender();
				break;
			}
			case 'formula':
			case 'box': {
				const c = this.lctx;
				this.clearCtx(c); this.applyT(c);
				c.setLineDash([6 / this.scale, 4 / this.scale]);
				c.lineWidth = 1 / this.scale;
				c.strokeStyle = '#4c8bf5';
				c.strokeRect(g.sx, g.sy, x - g.sx, y - g.sy);
				c.setLineDash([]);
				break;
			}
			case 'move': {
				let dx = x - g.sx, dy = y - g.sy;
				let gx: number | null = null, gy: number | null = null;
				const b = g.sel0;
				if (b) {
					const rx = this.snap1([b.x0 + dx, (b.x0 + b.x1) / 2 + dx, b.x1 + dx], g.snapX);
					const ry = this.snap1([b.y0 + dy, (b.y0 + b.y1) / 2 + dy, b.y1 + dy], g.snapY);
					dx += rx.d; dy += ry.d; gx = rx.at; gy = ry.at;
				}
				this.moveDx = dx; this.moveDy = dy;
				this.scheduleRender();
				this.clearCtx(this.lctx); this.applyT(this.lctx);
				this.drawGuides(gx, gy);
				break;
			}
		}
	};

	private onUp = (e: PointerEvent): void => {
		if (e.pointerType === 'touch') {
			this.touches.delete(e.pointerId);
			if (this.pinch) {
				if (this.touches.size < 2) this.pinch = null;
				return;
			}
		}
		const g = this.g;
		if (!g || g.pid !== e.pointerId) return;
		this.g = null;
		switch (g.kind) {
			case 'stroke': {
				const s = g.stroke as StrokeItem;
				if (g.hitId && e.type !== 'pointercancel' && s.points.every(([x, y]) => Math.hypot(x - g.sx, y - g.sy) * this.scale < 8)) {
					const target = this.doc.items.find((it) => it.id === g.hitId);
					if (target?.type === 'formula') {
						this.clearCtx(this.lctx);
						this.endLine();
						this.editFormula(target);
						break;
					}
				}
				s.points = s.points.map((p) => [round(p[0], 2), round(p[1], 2), round(p[2], 3)] as Pt);
				this.commit(s);
				if (g.line && g.line === this.writingLine) {
					g.line.strokes.push(s);
					this.layoutLineGuide();
					this.armLineTimer(g.line);
				}
				const dur = e.timeStamp - g.t0;
				const pps = (g.coalesced / (dur / 1000)).toFixed(0), eps = (g.events / (dur / 1000)).toFixed(0);
				this.diag.last = tr(`${g.pointerType}：${g.events} 次 move 事件，${s.points.length} 个采样点，${dur.toFixed(0)} ms`, `${g.pointerType}: ${g.events} move events, ${s.points.length} samples, ${dur.toFixed(0)} ms`) +
					(dur > 0 ? tr(`（约 ${pps} 点/秒，事件 ${eps} 次/秒）`, ` (about ${pps} samples/s, ${eps} events/s)`) : '') +
					tr(`，压感 ${g.pmin.toFixed(2)}–${g.pmax.toFixed(2)}`, `, pressure ${g.pmin.toFixed(2)}–${g.pmax.toFixed(2)}`);
				break;
			}
			case 'shape': {
				const sh = g.shape as ShapeItem;
				sh.x2 = g.cx; sh.y2 = g.cy;
				this.clearCtx(this.lctx);
				if (Math.hypot(sh.x2 - sh.x1, sh.y2 - sh.y1) * this.scale < 4) break;
				sh.x1 = round(sh.x1, 2); sh.y1 = round(sh.y1, 2); sh.x2 = round(sh.x2, 2); sh.y2 = round(sh.y2, 2);
				this.commit(sh);
				break;
			}
			case 'erase':
				this.clearCtx(this.lctx);
				if (g.snapped) this.requestSave();
				break;
			case 'box': {
				this.clearCtx(this.lctx);
				const b: BBox = { x0: Math.min(g.sx, g.cx), y0: Math.min(g.sy, g.cy), x1: Math.max(g.sx, g.cx), y1: Math.max(g.sy, g.cy) };
				for (const it of this.doc.items) if (itemTouchesBox(it, b)) this.selected.add(it.id);
				this.scheduleRender();
				break;
			}
			case 'move': {
				const dx = this.moveDx, dy = this.moveDy;
				this.moveDx = this.moveDy = 0;
				this.clearCtx(this.lctx);
				if (dx || dy) {
					this.snapshot();
					this.doc.items = this.doc.items.map((it) => (this.selected.has(it.id) ? translateItem(it, dx, dy) : it));
					this.requestSave();
					this.lastTap = null;
				} else if (g.hitId && Math.hypot(e.clientX - g.lx, e.clientY - g.ly) < 10) {
					// Double tap on a formula opens its editor.
					const now = performance.now(), lt = this.lastTap;
					const hit = this.doc.items.find((it) => it.id === g.hitId);
					if (lt && lt.id === g.hitId && now - lt.t < 450 && Math.hypot(e.clientX - lt.x, e.clientY - lt.y) < 24 && hit?.type === 'formula') {
						this.lastTap = null;
						this.editFormula(hit);
					} else this.lastTap = { id: g.hitId, t: now, x: e.clientX, y: e.clientY };
				}
				this.scheduleRender();
				break;
			}
			case 'scale': {
				if (this.doc.items === g.orig) this.undoStack.pop(); // never moved: nothing to undo
				else this.requestSave();
				this.scheduleRender();
				break;
			}
			case 'formula': {
				this.clearCtx(this.lctx);
				if (e.type === 'pointercancel') break;
				if (Math.hypot(e.clientX - g.lx, e.clientY - g.ly) >= 10) {
					// Dragged a box, like a text box: the new formula goes in it, scaled to fit.
					const x0 = Math.min(g.sx, g.cx), y0 = Math.min(g.sy, g.cy);
					let x1 = Math.max(g.sx, g.cx), y1 = Math.max(g.sy, g.cy);
					if ((x1 - x0) * this.scale < 24) x1 = x0 + 24 / this.scale;
					if ((y1 - y0) * this.scale < 20) y1 = y0 + 30 / this.scale; // a flat drag: one line of the default size
					const box = { x0, y0, x1, y1 };
					this.editFormula(null, x0, y0, box);
					break;
				}
				const hit = g.hitId ? this.doc.items.find((it) => it.id === g.hitId) : undefined;
				if (hit?.type === 'formula') this.editFormula(hit);
				else this.editFormula(null, g.sx, g.sy);
				break;
			}
			case 'pan':
				break;
		}
	};

	private cancelGesture(): void {
		const g = this.g;
		this.g = null;
		if (!g) return;
		if (g.line) this.layoutLineGuide();
		if (g.line && g.line === this.writingLine && g.line.strokes.length) this.armLineTimer(g.line);
		if (g.kind === 'move') { this.moveDx = this.moveDy = 0; this.scheduleRender(); }
		if (g.kind === 'scale' && g.orig) {
			if (this.doc.items !== g.orig) { this.doc.items = g.orig; this.scheduleRender(); }
			this.undoStack.pop();
		}
		if (g.kind === 'erase' && g.snapped) this.requestSave();
		this.clearCtx(this.lctx);
	}

	private commit(it: Item): void {
		this.snapshot();
		this.doc.items.push(it);
		this.snap = null; // the preview bitmap no longer matches
		// Draw the finished item onto the base layer, then clear the live layer in the same task.
		if (it.fill) this.renderBase();
		else { this.applyT(this.bctx); drawItem(this.bctx, it); }
		this.clearCtx(this.lctx);
		this.requestSave();
	}

	/**
	 * OneNote-style sticky sizes while dragging a shape: rect/ellipse stick to 1:1 (and 4:3, 2:1 ...),
	 * line/arrow stick to multiples of 45 degrees. Returns a label when stuck.
	 */
	private stickyShape(sh: ShapeItem): string | null {
		const w = sh.x2 - sh.x1, h = sh.y2 - sh.y1;
		const aw = Math.abs(w), ah = Math.abs(h);
		if (Math.max(aw, ah) * this.scale < 12) return null;
		if (sh.type === 'rect' || sh.type === 'ellipse') {
			if (!aw || !ah) return null;
			const ratios: [number, string][] = [[1, '1:1'], [4 / 3, '4:3'], [3 / 4, '3:4'], [2, '2:1'], [1 / 2, '1:2']];
			for (const [t, name] of ratios) {
				const tol = 0.1;
				if (Math.abs(Math.log(aw / ah / t)) < tol) {
					if (aw >= ah * t) sh.y2 = sh.y1 + Math.sign(h) * aw / t;
					else sh.x2 = sh.x1 + Math.sign(w) * ah * t;
					return name;
				}
			}
			return null;
		}
		const len = Math.hypot(w, h);
		const ang = Math.atan2(h, w);
		const step = Math.PI / 4;
		const snapped = Math.round(ang / step) * step;
		if (Math.abs(ang - snapped) < (4 * Math.PI) / 180) {
			sh.x2 = sh.x1 + Math.cos(snapped) * len;
			sh.y2 = sh.y1 + Math.sin(snapped) * len;
			return `${Math.round(((snapped * 180) / Math.PI + 360) % 360)}°`;
		}
		return null;
	}

	private drawLabel(text: string, x: number, y: number): void {
		const c = this.lctx;
		c.save();
		c.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
		const sx = x * this.scale + this.vx + 12, sy = y * this.scale + this.vy + 12;
		c.font = '12px sans-serif';
		const tw = c.measureText(text).width;
		c.fillStyle = 'rgba(120,82,238,0.9)';
		c.fillRect(sx - 4, sy - 12, tw + 8, 17);
		c.fillStyle = '#fff';
		c.fillText(text, sx, sy);
		c.restore();
	}

	/** Paint bucket: fill the closed region under (x, y) with the current colour + opacity. */
	private bucket(x: number, y: number): void {
		const ink = this.ink;
		const items = this.doc.items;
		// Tapping an existing fill region recolours it.
		for (let i = items.length - 1; i >= 0; i--) {
			const it = items[i];
			if (isFillOnly(it) && hitItem(it, x, y, 0)) { this.replaceItem(it, this.withFillStyle({ ...it, color: ink, fill: ink })); return; }
		}
		// Smallest closed shape / closed stroke around the point.
		let best: Item | null = null, bestA = Infinity;
		for (const it of items) {
			const o = closedOutline(it);
			if (!o || !pointInPoly(x, y, o)) continue;
			const a = polygonArea(o);
			if (a < bestA) { best = it; bestA = a; }
		}
		const res = bucketRegion(items, this.viewBBox(), this.scale, x, y, this.plugin.settings.fillGap);
		if (res.kind === 'wall') return;
		if (res.kind === 'open' || !res.rings.length) {
			if (best) this.replaceItem(best, this.withFillStyle({ ...best, fill: ink }));
			else new Notice(tr('这里不是封闭区域（或者区域超出了当前屏幕）', 'This is not a closed area (or it extends past the screen)'));
			return;
		}
		// The region is exactly one shape's inside: store the fill on the shape so it moves with it.
		if (best && res.rings.length === 1 && Math.abs(res.area - bestA) / bestA < 0.12) {
			this.replaceItem(best, this.withFillStyle({ ...best, fill: ink }));
			return;
		}
		const rings = res.rings.slice().sort((a, b) => polygonArea(b) - polygonArea(a));
		this.commit(this.withFillStyle({ type: 'polygon', id: uid(), color: ink, size: 0, fill: ink, points: rings[0], ...(rings.length > 1 ? { holes: rings.slice(1) } : {}) }));
	}

	private replaceItem(old: Item, next: Item): void {
		this.snapshot();
		this.doc.items = this.doc.items.map((it) => (it === old ? next : it));
		this.scheduleRender();
		this.requestSave();
	}

	private selectionGeomBBox(): BBox | null {
		let sel: BBox | null = null;
		for (const it of this.doc.items) {
			if (!this.selected.has(it.id)) continue;
			const b = itemGeomBBox(it);
			sel = sel ? { x0: Math.min(sel.x0, b.x0), y0: Math.min(sel.y0, b.y0), x1: Math.max(sel.x1, b.x1), y1: Math.max(sel.y1, b.y1) } : { ...b };
		}
		return sel;
	}

	/** Snap targets: edges and centres of visible shapes (handwriting is ignored). */
	private buildSnap(g: Gesture, exclude: Set<string> | null): void {
		if (!this.plugin.settings.snap) return;
		const xs: number[] = [], ys: number[] = [];
		const vb = this.viewBBox();
		for (const it of this.doc.items) {
			if (it.type === 'stroke' || exclude?.has(it.id)) continue;
			const b = itemGeomBBox(it);
			if (!intersects(b, vb)) continue;
			xs.push(b.x0, (b.x0 + b.x1) / 2, b.x1);
			ys.push(b.y0, (b.y0 + b.y1) / 2, b.y1);
		}
		g.snapX = xs; g.snapY = ys;
	}

	private snap1(vals: number[], cands?: number[]): { d: number; at: number | null } {
		let best = Infinity, d = 0, at: number | null = null;
		if (!cands) return { d, at };
		const tol = 6 / this.scale;
		for (const v of vals) for (const c of cands) {
			const e = Math.abs(c - v);
			if (e < tol && e < best) { best = e; d = c - v; at = c; }
		}
		return { d, at };
	}

	private drawGuides(gx: number | null, gy: number | null): void {
		if (gx === null && gy === null) return;
		const c = this.lctx, vb = this.viewBBox();
		c.save();
		c.lineWidth = 1 / this.scale;
		c.strokeStyle = '#7852ee';
		c.setLineDash([4 / this.scale, 4 / this.scale]);
		c.beginPath();
		if (gx !== null) { c.moveTo(gx, vb.y0); c.lineTo(gx, vb.y1); }
		if (gy !== null) { c.moveTo(vb.x0, gy); c.lineTo(vb.x1, gy); }
		c.stroke();
		c.restore();
	}

	private drawLiveStroke(pred: Pt[]): void {
		const g = this.g;
		if (!g || !g.stroke) return;
		const s = g.stroke;
		const c = this.lctx;
		const lo = g.lo;
		// Long strokes: freeze all but the last points once the unfrozen tail gets long, so each move only
		// recomputes and fills a short tail (constant cost) instead of the whole stroke.
		if (lo && !s.fill) {
			if (s.points.length - lo.rawFrozen > 160) lo.advance(s.points, s.points.length - 32);
			if (lo.ready) {
				const full = this.bakeLive(g, lo) || !g.dirty;
				const t = lo.tail(s.points, pred);
				// Joint with the baked part: restart at its second-to-last point, from the chord midpoint (see smoothPath).
				const L = lo.L.slice(Math.max(0, (g.bl ?? 0) - 2)).concat(t.L);
				const R = lo.R.slice(Math.max(0, (g.br ?? 0) - 2)).concat(t.R);
				const poly = L.concat(t.cap, R.reverse());
				// Only repaint the area of the previous and the current tail.
				const k = this.dpr * this.scale, ox = this.dpr * this.vx, oy = this.dpr * this.vy;
				let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
				for (const q of poly) { if (q[0] < x0) x0 = q[0]; if (q[0] > x1) x1 = q[0]; if (q[1] < y0) y0 = q[1]; if (q[1] > y1) y1 = q[1]; }
				const cur: [number, number, number, number] = [Math.floor(x0 * k + ox) - 3, Math.floor(y0 * k + oy) - 3, Math.ceil(x1 * k + ox) + 3, Math.ceil(y1 * k + oy) + 3];
				const W = c.canvas.width, H = c.canvas.height, pd = g.dirty;
				const rx0 = Math.max(0, full ? 0 : Math.min(cur[0], pd![0])), ry0 = Math.max(0, full ? 0 : Math.min(cur[1], pd![1]));
				const rx1 = Math.min(W, full ? W : Math.max(cur[2], pd![2])), ry1 = Math.min(H, full ? H : Math.max(cur[3], pd![3]));
				g.dirty = cur;
				if (rx1 <= rx0 || ry1 <= ry0) return;
				const rw = rx1 - rx0, rh = ry1 - ry0;
				c.setTransform(1, 0, 0, 1, 0, 0);
				c.clearRect(rx0, ry0, rw, rh);
				c.drawImage(this.bakeCv as HTMLCanvasElement, rx0, ry0, rw, rh, rx0, ry0, rw, rh);
				this.applyT(c);
				c.fillStyle = g.rgb as string;
				c.fill(smoothPath(poly, false));
				// Pieces are drawn opaque (overlaps stay invisible), then the repainted area gets the pen opacity.
				if ((g.alpha ?? 1) < 1) {
					// destination-in wipes everything outside the drawn shape, so clip it to the repainted box.
					c.save();
					c.setTransform(1, 0, 0, 1, 0, 0);
					c.beginPath(); c.rect(rx0, ry0, rw, rh); c.clip();
					c.globalCompositeOperation = 'destination-in';
					c.fillStyle = `rgba(0,0,0,${g.alpha})`;
					c.fillRect(rx0, ry0, rw, rh);
					c.restore();
				}
				return;
			}
		}
		this.clearCtx(c);
		this.applyT(c);
		const pts = pred.length ? s.points.concat(pred) : s.points;
		if (s.fill && pts.length > 2) {
			c.beginPath();
			c.moveTo(pts[0][0], pts[0][1]);
			for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
			c.closePath();
			c.fillStyle = s.fill;
			c.fill();
		}
		c.fillStyle = s.color;
		c.fill(strokeOutlinePath(pts, s));
	}

	private bakeCv: HTMLCanvasElement | null = null;

	/** Draw newly frozen outline pieces of the live stroke onto the bake canvas (opaque colour). */
	private bakeLive(g: Gesture, lo: LiveOutline): boolean {
		const cv = this.bakeCv ?? (this.bakeCv = createEl('canvas'));
		const ctx = cv.getContext('2d') as CanvasRenderingContext2D;
		const W = this.live.width, H = this.live.height;
		const sig = `${W}x${H}|${this.dpr}|${this.scale}|${this.vx}|${this.vy}`;
		if (g.bakeSig !== sig) {
			// New stroke or the view moved: start over and bake every frozen piece again.
			if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
			ctx.setTransform(1, 0, 0, 1, 0, 0);
			ctx.clearRect(0, 0, W, H);
			g.bakeSig = sig; g.bl = 0; g.br = 0; g.dirty = undefined;
		}
		const bl = g.bl ?? 0, br = g.br ?? 0;
		if (bl === lo.L.length && br === lo.R.length) return !g.dirty;
		const first = bl === 0 && br === 0;
		let poly = lo.L.slice(Math.max(0, bl - 2)).concat(lo.R.slice(Math.max(0, br - 2)).reverse());
		// The first piece carries the start cap and starts at vertex 0 exactly like the final outline.
		if (first) poly = poly.concat(startCap(lo.first, lo.R[0]));
		this.applyT(ctx);
		ctx.fillStyle = g.rgb as string;
		ctx.fill(smoothPath(poly, first));
		g.bl = lo.L.length; g.br = lo.R.length;
		return !g.dirty;
	}

	private eraseAt(x: number, y: number): void {
		const g = this.g;
		const r = this.eraserSize() / 2 / this.scale;
		const items = this.doc.items;
		// Like a paint program's eraser, but per item: whatever the eraser circle touches (line or fill) is removed whole.
		let next: Item[] | null = null;
		const hits = items.filter((it) => hitItem(it, x, y, r, true) || fillTouchesCircle(it, x, y, r));
		if (hits.length) {
			const hit = new Set(hits);
			next = items.filter((it) => !hit.has(it));
		}
		if (next && g) {
			if (!g.snapped) { this.snapshot(); g.snapped = true; }
			this.doc.items = next;
			this.scheduleRender();
		}
		const c = this.lctx;
		this.clearCtx(c); this.applyT(c);
		c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
		c.lineWidth = 1 / this.scale; c.strokeStyle = '#888'; c.stroke();
	}

	private startPinch(): void {
		const [a, b] = [...this.touches.values()];
		this.pinch = { s0: this.scale, vx0: this.vx, vy0: this.vy, cx0: (a.x + b.x) / 2, cy0: (a.y + b.y) / 2, d0: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)) };
	}

	private updatePinch(): void {
		const p = this.pinch;
		if (!p || this.touches.size < 2) return;
		const [a, b] = [...this.touches.values()];
		const r = this.rect ?? this.stage.getBoundingClientRect();
		const cx = (a.x + b.x) / 2, cy = (a.y + b.y) / 2;
		const s = Math.min(8, Math.max(0.05, p.s0 * Math.hypot(a.x - b.x, a.y - b.y) / p.d0));
		const wx = (p.cx0 - r.left - p.vx0) / p.s0, wy = (p.cy0 - r.top - p.vy0) / p.s0;
		this.scale = s;
		this.vx = cx - r.left - wx * s;
		this.vy = cy - r.top - wy * s;
		this.scheduleViewRender();
	}

	private onWheel = (e: WheelEvent): void => {
		e.preventDefault();
		const r = this.stage.getBoundingClientRect();
		if (e.ctrlKey || e.metaKey) {
			const mx = e.clientX - r.left, my = e.clientY - r.top;
			const s = Math.min(8, Math.max(0.05, this.scale * Math.exp(-e.deltaY * 0.01)));
			this.vx = mx - ((mx - this.vx) / this.scale) * s;
			this.vy = my - ((my - this.vy) / this.scale) * s;
			this.scale = s;
		} else {
			this.vx -= e.shiftKey ? e.deltaY : e.deltaX;
			this.vy -= e.shiftKey ? 0 : e.deltaY;
		}
		this.scheduleViewRender();
	};

	// ---------- diagnostics ----------

	showDiagnostics(): void {
		const proto = PointerEvent.prototype as unknown as Record<string, unknown>;
		const lines = [
			tr(`desynchronized：请求=${this.diag.desyncRequested}，getContextAttributes 报告=${String(this.diag.desyncGranted)}`,
				`desynchronized: requested=${this.diag.desyncRequested}, getContextAttributes reports=${String(this.diag.desyncGranted)}`),
			tr(`WebGL 填充：${this.diag.glFill ? '开' : '关/不可用'}`, `WebGL fills: ${this.diag.glFill ? 'on' : 'off / unavailable'}`),
			`MathJax: ${this.diag.math ? tr('已加载', 'loaded') : tr('未加载', 'not loaded')}`,
			`getCoalescedEvents: ${typeof proto.getCoalescedEvents === 'function' ? tr('支持', 'supported') : tr('不支持', 'not supported')}`,
			`getPredictedEvents: ${typeof proto.getPredictedEvents === 'function' ? tr('支持', 'supported') : tr('不支持', 'not supported')}`,
			tr(`见到的输入类型：${[...this.diag.types].join(', ') || '（还没有）'}`, `Input types seen: ${[...this.diag.types].join(', ') || '(none yet)'}`),
			tr(`上一笔：${this.diag.last || '（先画一笔再看）'}`, `Last stroke: ${this.diag.last || '(draw a stroke first)'}`),
			tr('圆盘最近的指针事件：', 'Recent pointer events on the disc:'),
			...(this.hubEvents.length ? this.hubEvents.map((x) => '  ' + x) : [tr('  （还没有）', '  (none yet)')]),
			`devicePixelRatio: ${window.devicePixelRatio}`,
			`Platform: ${['isDesktopApp', 'isMobileApp', 'isAndroidApp', 'isIosApp', 'isTablet', 'isPhone'].filter((k) => (Platform as unknown as Record<string, boolean>)[k]).join(', ')}`,
		];
		const m = new Modal(this.app);
		m.titleEl.setText(tr('手写输入诊断', 'Pen input diagnostics'));
		const pre = m.contentEl.createEl('pre', { cls: 'pc-diag' });
		pre.setText(lines.join('\n'));
		m.contentEl.createEl('p', { text: tr('注意：desynchronized=true 只说明浏览器接受了这个提示，不能证明真的走了前缓冲渲染。真实延迟要用高速摄像（如手机慢动作）对比。', 'Note: desynchronized=true only means the browser accepted the hint; it does not prove front-buffer rendering. Measure real latency with a slow-motion video.') });
		m.open();
	}
}

/** Crisp, fully opaque 40x40 icon for a fill style (independent of zoom and pen opacity). */
function drawFillIcon(c: CanvasRenderingContext2D, st: FillStyle, color: string): void {
	c.fillStyle = c.strokeStyle = color;
	c.lineWidth = 2.2;
	c.lineCap = 'butt';
	c.save();
	c.beginPath(); c.rect(2, 2, 36, 36); c.clip();
	const line = (x0: number, y0: number, x1: number, y1: number) => { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
	const dot = (x: number, y: number, r: number) => { c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };
	if (st === 'solid') c.fillRect(2, 2, 36, 36);
	else if (st === 'hatch' || st === 'cross') {
		for (let d = -40; d <= 80; d += 9) {
			line(d, 40, d + 40, 0);
			if (st === 'cross') line(d, 0, d + 40, 40);
		}
	} else if (st === 'dots') {
		for (let y = 6; y < 40; y += 9) for (let x = (y / 9) % 2 ? 6 : 10.5; x < 40; x += 9) dot(x, y, 2.3);
	} else {
		let seed = 7;
		const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
		for (let i = 0; i < 34; i++) dot(3 + rnd() * 34, 3 + rnd() * 34, 1 + rnd() * 1.2);
	}
	c.restore();
}
