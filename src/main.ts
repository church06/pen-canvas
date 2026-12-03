import { App, Notice, Plugin, PluginSettingTab, Setting, SettingDefinition, SettingDefinitionItem, TFolder, normalizePath } from 'obsidian';
import { DARK_BG, EXT, PenCanvasView, VIEW_TYPE } from './view';
import { DEFAULT_SETTINGS, PenSettings } from './types';
import { emptyDoc, serialize } from './geometry';
import { setLang, tr } from './i18n';
import { HmerService } from './hmer/service';

const newLabel = () => tr('新建手写画布', 'New pen canvas');

export default class PenCanvasPlugin extends Plugin {
	settings: PenSettings = { ...DEFAULT_SETTINGS };
	hmer!: HmerService;

	async onload(): Promise<void> {
		await this.loadSettings();
		setLang(this.settings.lang);
		this.hmer = new HmerService(this.app, () => this.settings, this.manifest.dir ?? `${this.app.vault.configDir}/plugins/${this.manifest.id}`);
		this.registerView(VIEW_TYPE, (leaf) => new PenCanvasView(leaf, this));
		this.registerExtensions([EXT], VIEW_TYPE);
		this.addRibbonIcon('pen-tool', newLabel(), () => { void this.createCanvas(); });
		this.addCommand({ id: 'new-canvas', name: newLabel(), callback: () => { void this.createCanvas(); } });
		this.addCommand({
			id: 'diagnostics',
			name: tr('显示手写输入诊断信息', 'Show pen input diagnostics'),
			checkCallback: (checking) => {
				const v = this.app.workspace.getActiveViewOfType(PenCanvasView);
				if (!v) return false;
				if (!checking) v.showDiagnostics();
				return true;
			},
		});
		this.addCommand({
			id: 'recognize-formula',
			name: tr('把选中的手写识别为公式', 'Recognize selected handwriting as a formula'),
			checkCallback: (checking) => {
				const v = this.app.workspace.getActiveViewOfType(PenCanvasView);
				if (!v) return false;
				if (!checking) void v.recognizeSelection();
				return true;
			},
		});
		this.addCommand({
			id: 'recognition-stats',
			name: tr('手写公式识别：样本统计', 'Handwriting formulas: sample statistics'),
			callback: () => { void this.hmer.stats().then((m) => new Notice(m, 10000)); },
		});
		this.registerEvent(this.app.workspace.on('file-menu', (menu, file, source) => {
			try {
				const folder = file instanceof TFolder ? file : file.parent;
				if (!folder) return;
				menu.addItem((item) => item.setTitle(newLabel()).setIcon('pen-tool')
					.onClick(() => { void this.createCanvas(folder); }));
			} catch (e) {
				console.error('[pen-canvas] file-menu handler failed', e);
			}
		}));
		this.addSettingTab(new PenCanvasSettingTab(this.app, this));
	}

	async createCanvas(folder?: TFolder): Promise<void> {
		const active = this.app.workspace.getActiveFile();
		const parent = folder ?? this.app.fileManager.getNewFileParent(active?.path ?? '');
		const dir = parent.isRoot() ? '' : parent.path + '/';
		const base = tr('手写画布', 'Pen canvas');
		let i = 0;
		while (this.app.vault.getAbstractFileByPath(normalizePath(`${dir}${base}${i ? ' ' + i : ''}.${EXT}`))) i++;
		const path = normalizePath(`${dir}${base}${i ? ' ' + i : ''}.${EXT}`);
		const file = await this.app.vault.create(path, serialize(emptyDoc(this.newBackground(), this.settings.defaultPattern)));
		await this.app.workspace.getLeaf(true).openFile(file);
	}

	async setLeftHand(on: boolean): Promise<void> {
		this.settings.leftHand = on;
		await this.saveSettings();
		this.app.workspace.getLeavesOfType(VIEW_TYPE).forEach((l) => { if (l.view instanceof PenCanvasView) l.view.applyLeftHand(); });
	}

	/** Background for a new canvas: the last one picked, or black/white following the theme. */
	newBackground(): string {
		if (this.settings.bgChosen) return this.settings.defaultBackground;
		return activeDocument.body.classList.contains('theme-dark') ? DARK_BG : '#ffffff';
	}

	async loadSettings(): Promise<void> {
		this.settings = { ...DEFAULT_SETTINGS, ...((await this.loadData()) as Partial<PenSettings> | null) };
	}

	async saveSettings(): Promise<void> {
		await this.saveData(this.settings);
	}
}

type RowKey = 'leftHand' | 'penOnly' | 'thinning' | 'pressureGamma' | 'smoothing' | 'streamline' | 'prediction' | 'desynchronized' | 'snap' | 'fillGap' | 'glFill';
interface Row { key: RowKey; name: string; desc?: string; slider?: [number, number, number] }

function rows(): Row[] {
	return [
		{ key: 'leftHand', name: tr('左手模式', 'Left-hand mode'), desc: tr('圆盘内圈的按键左右镜像（位置和外圈滑条不变）。也可以在圆盘“···”菜单里切换。', 'Mirrors the keys of the disc menu left to right (its position and the outer sliders stay). Also in the disc\'s "···" menu.') },
		{ key: 'penOnly', name: tr('只用笔画画', 'Draw with pen only'), desc: tr('开启后手指只用来平移/缩放，笔才画画（防误触）。', 'Fingers only pan and zoom; only the pen draws (avoids accidental marks).') },
		{ key: 'thinning', name: tr('压感变细程度 (thinning)', 'Pressure thinning'), desc: tr('0 = 不受压力影响，1 = 变化最大。', '0 = width ignores pressure, 1 = strongest effect.'), slider: [0, 1, 0.05] },
		{ key: 'pressureGamma', name: tr('压感曲线', 'Pressure curve'), desc: tr('<1 轻压就粗，>1 要用力才粗。', 'Below 1: light pressure already gives thick lines. Above 1: press harder for thick lines.'), slider: [0.3, 2.5, 0.05] },
		{ key: 'smoothing', name: tr('轮廓平滑 (smoothing)', 'Edge smoothing'), slider: [0, 1, 0.05] },
		{ key: 'streamline', name: tr('防抖 (streamline)', 'Stabilizer (streamline)'), desc: tr('越大越顺，但笔迹会更明显地落后笔尖。', 'Higher is smoother, but the line trails further behind the pen tip.'), slider: [0, 0.9, 0.05] },
		{ key: 'prediction', name: tr('笔尖预测', 'Pen tip prediction'), desc: tr('用 getPredictedEvents 提前画一小段，减少视觉延迟；抬笔后预测部分被丢弃。', 'Draws a short predicted piece ahead of the pen (getPredictedEvents) to hide latency. The prediction is dropped when you lift the pen.') },
		{ key: 'desynchronized', name: tr('低延迟画布 (desynchronized)', 'Low-latency canvas (desynchronized)'), desc: tr('重新打开画布后生效。若出现撕裂或闪烁可关闭。', 'Applies after reopening the canvas. Turn off if you see tearing or flicker.') },
		{ key: 'snap', name: tr('对齐吸附', 'Snapping'), desc: tr('画形状、移动选中内容时，吸附到其他形状的边和中线并显示参考线（手写笔画不参与）。拖椭圆/矩形时会在 1:1、4:3、2:1 等比例停一下，直线/箭头在 45° 倍数停一下。', 'When drawing shapes or moving a selection, snap to the edges and centre lines of other shapes and show guides (handwriting is ignored). Ellipses and rectangles pause at 1:1, 4:3, 2:1 and similar ratios; lines and arrows at multiples of 45°.') },
		{ key: 'fillGap', name: tr('填充封口间隙（像素）', 'Fill gap tolerance (px)'), desc: tr('线条之间小于这个距离的缺口，填充时当作封闭。0 = 必须完全封口。', 'Gaps between lines smaller than this count as closed when filling. 0 = the area must be fully closed.'), slider: [0, 20, 1] },
		{ key: 'glFill', name: tr('GPU 渲染填充 (WebGL)', 'GPU fills (WebGL)'), desc: tr('填充用显卡绘制，大量图案填充时更流畅、放大不糊。重新打开画布后生效；若显示异常可关闭，改回原来的方式。', 'Draws fills on the GPU: smoother with many pattern fills and sharp when zoomed. Applies after reopening the canvas; turn off if fills look wrong.') },
	];
}

type HmerToggle = 'hmerEnabled' | 'hmerKeepInk' | 'hmerSamples';
type HmerText = 'hmerDir' | 'hmerSampleDir';
function hmerRows(): ({ key: HmerToggle; name: string; desc: string } | { key: HmerText; name: string; desc: string; placeholder: string })[] {
	return [
		{ key: 'hmerEnabled', name: tr('手写公式识别', 'Handwriting formula recognition'), desc: tr('用选择工具框选手写的公式后，旁边会出现“识别公式”按钮。识别在本机运行（自己训练的模型），不联网。', 'After selecting handwritten maths with the select tool, a "Recognize" button appears next to it. Runs on this device (our own model), no network.') },
		{ key: 'hmerDir', name: tr('模型文件夹', 'Model folder'), desc: tr('库内路径，里面要有 enc.onnx、dec.onnx、vocab.json、ort-wasm-simd-threaded.wasm。留空 = 插件文件夹下的 hmer。', 'Vault path containing enc.onnx, dec.onnx, vocab.json and ort-wasm-simd-threaded.wasm. Empty = the hmer folder inside the plugin folder.'), placeholder: '.obsidian/plugins/pen-canvas/hmer' },
		{ key: 'hmerKeepInk', name: tr('识别后保留手写笔迹', 'Keep the handwriting after recognition'), desc: tr('默认用公式替换手写（可撤销）。', 'By default the formula replaces the handwriting (undo brings it back).') },
		{ key: 'hmerSamples', name: tr('保存识别样本', 'Save recognition samples'), desc: tr('每次确认识别结果时，把手写笔迹、模型输出和最终（改正后）的 LaTeX 存成一个 JSON 文件，用来测试和继续训练模型。', 'Each time a recognition is confirmed, save the handwriting, the model output and the final (corrected) LaTeX as a JSON file, for testing and further training.') },
		{ key: 'hmerSampleDir', name: tr('样本文件夹', 'Sample folder'), desc: tr('库内路径。', 'Vault path.'), placeholder: 'Pen Canvas samples' },
	];
}

const langName = () => tr('界面语言', 'Language');
const langDesc = () => tr('默认跟随 Obsidian 的语言。重新打开画布后生效（命令名要重启 Obsidian）；设置页若没立即切换，重新打开即可。', 'Follows Obsidian\'s language by default. Applies to canvases opened afterwards (command names after restarting Obsidian). If this page does not switch right away, reopen it.');
const langOptions = (): Record<string, string> => ({ auto: tr('跟随 Obsidian', 'Follow Obsidian'), zh: '中文', en: 'English' });
const noteName = () => tr('笔迹参数只影响之后画的新笔画', 'Stroke settings only affect new strokes');
const noteDesc = () => tr('旧笔画按各自保存的参数渲染，所以在电脑和平板上看起来一致。', 'Existing strokes keep the settings they were drawn with, so they look the same on every device.');
const bgName = () => tr('新画布默认背景色', 'Default background for new canvases');
const bgDesc = () => tr('默认跟随主题（暗色主题黑底、亮色主题白底）；在画布里选过背景色后会记住上次的选择。', 'Follows the theme by default (dark theme: black, light theme: white). Once you pick a background in a canvas, that choice is remembered.');

class PenCanvasSettingTab extends PluginSettingTab {
	plugin: PenCanvasPlugin;
	constructor(app: App, plugin: PenCanvasPlugin) { super(app, plugin); this.plugin = plugin; }

	/** Writes one setting and its side effects; shared by both settings UIs. Returns true when the tab must be rebuilt. */
	private apply(key: string, value: unknown): boolean {
		const s = this.plugin.settings;
		if (key === 'leftHand') { void this.plugin.setLeftHand(value === true); return false; }
		(s as unknown as Record<string, unknown>)[key] = value;
		if (key === 'lang') setLang(s.lang);
		if (key === 'hmerDir') this.plugin.hmer.reset();
		void this.plugin.saveSettings();
		return key === 'lang';
	}

	private background(setting: Setting): void {
		const s = this.plugin.settings;
		setting.addColorPicker((c) => {
			c.setValue(this.plugin.newBackground()).onChange((v) => { s.defaultBackground = v; s.bgChosen = true; void this.plugin.saveSettings(); });
			setting.addExtraButton((b) => b.setIcon('rotate-ccw').setTooltip(tr('恢复跟随主题', 'Follow the theme again'))
				.onClick(() => { s.bgChosen = false; void this.plugin.saveSettings(); c.setValue(this.plugin.newBackground()); }));
		});
	}

	// Obsidian 1.13 and later: declarative settings (also indexed by the settings search).
	getSettingDefinitions(): SettingDefinitionItem[] {
		const stroke: SettingDefinition[] = rows().map((r) => ({
			name: r.name, desc: r.desc,
			control: r.slider ? { type: 'slider', key: r.key, min: r.slider[0], max: r.slider[1], step: r.slider[2] } : { type: 'toggle', key: r.key },
		}));
		return [
			{ name: langName(), desc: langDesc(), control: { type: 'dropdown', key: 'lang', options: langOptions() } },
			{ name: noteName(), desc: noteDesc(), searchable: false },
			...stroke,
			{ name: bgName(), desc: bgDesc(), render: (setting) => this.background(setting) },
			...hmerRows().map((r): SettingDefinition => ({
				name: r.name, desc: r.desc,
				control: 'placeholder' in r ? { type: 'text', key: r.key, placeholder: r.placeholder } : { type: 'toggle', key: r.key },
			})),
		];
	}

	getControlValue(key: string): unknown { return (this.plugin.settings as unknown as Record<string, unknown>)[key]; }

	// No update() here: it only exists on 1.13+, and the review bot rejects it at minAppVersion 1.8.7. A language change
	// relabels this page the next time it is opened.
	setControlValue(key: string, value: unknown): void { this.apply(key, value); }

	// Obsidian older than 1.13: imperative fallback with the same rows.
	display(): void { this.build(); }

	private build(): void {
		const { containerEl } = this;
		containerEl.empty();
		const s = this.plugin.settings as unknown as Record<string, unknown>;
		new Setting(containerEl).setName(langName()).setDesc(langDesc())
			.addDropdown((d) => d.addOptions(langOptions()).setValue(this.plugin.settings.lang)
				.onChange((v) => { if (this.apply('lang', v)) this.build(); }));
		new Setting(containerEl).setName(noteName()).setDesc(noteDesc());
		for (const r of rows()) {
			const row = new Setting(containerEl).setName(r.name);
			if (r.desc) row.setDesc(r.desc);
			const sl = r.slider;
			if (sl) row.addSlider((c) => c.setLimits(sl[0], sl[1], sl[2]).setValue(s[r.key] as number).onChange((v) => { this.apply(r.key, v); }));
			else row.addToggle((c) => c.setValue(s[r.key] as boolean).onChange((v) => { this.apply(r.key, v); }));
		}
		this.background(new Setting(containerEl).setName(bgName()).setDesc(bgDesc()));
		for (const r of hmerRows()) {
			const row = new Setting(containerEl).setName(r.name).setDesc(r.desc);
			if ('placeholder' in r) row.addText((c) => c.setPlaceholder(r.placeholder).setValue(s[r.key] as string).onChange((v) => { this.apply(r.key, v); }));
			else row.addToggle((c) => c.setValue(s[r.key] as boolean).onChange((v) => { this.apply(r.key, v); }));
		}
	}
}
