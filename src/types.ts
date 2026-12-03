import { Lang, tr } from './i18n';
export type Pt = [number, number, number]; // x, y, pressure (world coords)

export interface StrokeItem {
	type: 'stroke';
	id: string;
	color: string;
	size: number;
	fill: string | null;
	fillStyle?: FillStyle; // pattern for the fill; absent = solid
	fillDensity?: number; // percent 10..100, absent = 50; ignored for solid
	// Rendering params are stored per stroke so a stroke looks identical on every
	// device and never changes when settings change later.
	thinning: number;
	smoothing: number;
	streamline: number;
	sim: boolean; // simulated pressure (mouse / finger)
	points: Pt[];
}

export type ShapeKind = 'rect' | 'ellipse' | 'line' | 'arrow';

export interface ShapeItem {
	type: ShapeKind;
	id: string;
	color: string;
	size: number;
	fill: string | null;
	fillStyle?: FillStyle; // pattern for the fill; absent = solid
	fillDensity?: number; // percent 10..100, absent = 50; ignored for solid
	x1: number;
	y1: number;
	x2: number;
	y2: number;
}

export interface PolygonItem {
	type: 'polygon';
	id: string;
	color: string;
	size: number;
	fill: string | null;
	fillStyle?: FillStyle; // pattern for the fill; absent = solid
	fillDensity?: number; // percent 10..100, absent = 50; ignored for solid
	points: [number, number][];
	holes?: [number, number][][]; // extra rings, filled with even-odd rule
}

/**
 * A LaTeX formula. The source is stored as text, so it stays editable (double-tap with the select tool). It is drawn
 * by Obsidian's MathJax as a DOM element over the canvas; w/h are its measured size in world units, kept for hit
 * testing, selection and fitting without a renderer.
 */
export interface FormulaItem {
	type: 'formula';
	id: string;
	color: string;
	size: number; // unused (0), present so code shared by all items keeps working
	fill: string | null; // always null: a formula has no fill
	fillStyle?: FillStyle;
	fillDensity?: number;
	tex: string;
	x: number; // top-left corner (world)
	y: number;
	fontSize: number; // world units
	w: number;
	h: number;
}

export type Item = StrokeItem | ShapeItem | PolygonItem | FormulaItem;
/** Drawer entries: the shapes plus the formula tool. */
export type DrawerKind = ShapeKind | 'formula';

export type FillStyle = 'solid' | 'hatch' | 'cross' | 'dots' | 'stipple';
export const fillStyles = (): [FillStyle, string][] => [
	['solid', tr('实心', 'Solid')], ['hatch', tr('斜线', 'Hatch')], ['cross', tr('网格线', 'Crosshatch')],
	['dots', tr('圆点', 'Dots')], ['stipple', tr('电子云（随机点）', 'Stipple (random dots)')],
];

/** Background pattern drawn under everything; absent = plain. */
export type BgPattern = 'grid' | 'dots' | 'lines';
export const BG_PATTERNS: BgPattern[] = ['grid', 'dots', 'lines'];

export interface CanvasDoc {
	type: 'pen-canvas';
	version: 1;
	background: string;
	pattern?: BgPattern;
	items: Item[];
}

export interface PenSettings {
	penOnly: boolean;
	thinning: number;
	smoothing: number;
	streamline: number;
	pressureGamma: number;
	prediction: boolean;
	desynchronized: boolean;
	defaultBackground: string;
	bgChosen: boolean; // false = follow the theme (dark -> black canvas, light -> white)
	defaultPattern: BgPattern | null; // background pattern of new canvases (the last one picked)
	snap: boolean;
	leftHand: boolean;
	fillGap: number;
	glFill: boolean; // draw fills with WebGL (falls back to 2D when unavailable)
	hubX: number; // menu disc position as a fraction of the free space
	hubY: number;
	recentColors: string[]; // last custom colours, newest first (max 3), shown in the fan's custom column
	lastShape: DrawerKind; // shown on the hub's shape key
	eraserSize: number; // eraser diameter in screen px (6-100)
	lang: Lang; // interface language: auto follows Obsidian
	// Handwriting -> LaTeX (own model, runs on the device)
	hmerEnabled: boolean; // show the "recognise formula" button for selected handwriting
	hmerDir: string; // vault path of the model folder; empty = <plugin folder>/hmer
	hmerKeepInk: boolean; // keep the handwriting after inserting the formula (default: replace it)
	hmerSamples: boolean; // save handwriting + final LaTeX as a sample after each recognition
	hmerSampleDir: string; // vault folder for the samples
}

export const DEFAULT_SETTINGS: PenSettings = {
	penOnly: true,
	thinning: 0.6,
	smoothing: 0.5,
	streamline: 0.3,
	pressureGamma: 1,
	prediction: true,
	desynchronized: true,
	defaultBackground: '#ffffff',
	bgChosen: false,
	defaultPattern: null,
	snap: true,
	leftHand: false,
	fillGap: 5,
	glFill: true,
	hubX: 0,
	hubY: 0,
	recentColors: [],
	lastShape: 'rect',
	eraserSize: 24,
	lang: 'auto',
	hmerEnabled: true,
	hmerDir: '',
	hmerKeepInk: false,
	hmerSamples: true,
	hmerSampleDir: 'Pen Canvas samples',
};

// Obsidian's default accent palette (light-theme values) plus neutrals.
export const PALETTE: [string, string][] = [
	['Black', '#1e1e1e'], ['Grey', '#8a8a8a'], ['White', '#ffffff'],
	['Red', '#e93147'], ['Orange', '#ec7500'], ['Yellow', '#e0ac00'], ['Green', '#08b94e'],
	['Cyan', '#00bfbc'], ['Blue', '#086ddd'], ['Purple', '#7852ee'], ['Pink', '#d53984'],
];
export const OPACITIES = [1, 0.75, 0.5, 0.3, 0.15];
