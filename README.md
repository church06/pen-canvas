# Pen Canvas

An infinite canvas for handwriting in Obsidian, for desktop and Android tablets (S Pen pressure supported).

- **New canvas**: right-click a folder → *New pen canvas*, the ribbon pen icon, or the command *New pen canvas*. Files end in `.pencanvas`.
- **Disc menu** (no toolbar): two handles sit on the outer ring at the top and bottom ends of the helper zone; drag either to move the disc; tap the bottom "···" for settings (canvas background color and pattern: plain, grid, dots or lines; fit all, left-hand mode).
  - Centre: shows the current tool; tap for *Pan*, tap again for the previous tool.
  - *Color / opacity* sits alone at the top, filled with the current color. Work keys: *Pen*, *Select / move*, *Eraser* (removes every item its circle touches, line or fill, as a whole; with a selection, tapping it deletes the selection), *Fill* (opens the pattern panel), *Shapes*. Select and Eraser go back to the previous tool when tapped again. While the eraser is active, the size slider sets the eraser size (6–100 px) instead of the line width. The Shapes key shows the last shape; tap it again while a shape is active to open the drawer with *Rectangle*, *Ellipse*, *Line*, *Arrow* and *Formula* (Σ).
  - Helper keys: *Undo*, *Redo*, *Copy selection*, *Paste*.
  - Outer ring, on the work-zone side: the upper arc sets the size (larger towards the middle), the lower arc the opacity (larger towards the middle). They are dimmed with the select tool when nothing is selected.
  - *Left-hand mode* mirrors the keys only.
- **Color fan**: 15 hues × 4 shades with hex codes, plus your last 3 custom colors. Drag or scroll to turn it. *Custom* opens a picker with a saturation/brightness square, a hue bar and HEX / RGB / HSB fields.
- **LaTeX formulas**: in the Shapes drawer (Σ key). With a mouse and keyboard, drag a box on the canvas (or click for the default size) to open a minimal single-line LaTeX input; the formula previews live in the box as you type, scaled to fit it. Press Enter or tap the canvas to save; press Esc to discard. With handwriting recognition disabled, pen and drawing-enabled touch use the same LaTeX input. With recognition enabled, use a pen (or touch when *Draw with pen only* is off) to write directly on the canvas with no box, panel or keyboard: ~0.8 s after you lift the pen, the whole line is recognized and replaced with a formula. A faint dashed baseline reaches the right edge of the continuation area. Keep writing over or just to the right of the current formula (within ~3 line heights) to update it (all past raw strokes of the line plus the fresh ones are recognized together); writing farther away starts a new line, and switching tools, switching/closing the file or pressing Esc ends the active line (saving one final sample; undo restores the ink). Formulas are rendered by Obsidian's own MathJax and stay editable: the file keeps the LaTeX source, not a picture. Double-tap a formula with *Select* — or tap a formula with the formula tool (an open active handwriting line takes precedence for overlapping handwriting) — to edit it in place with the same minimal input (Enter or tapping the canvas saves, Esc discards, clearing the text deletes it). Select, move, recolor, copy/paste, undo and erase work like any other item; drag the square handle at the bottom-right of the selection to resize.
- **Handwriting → formula** (experimental, runs on the device, no network): select handwritten maths with *Select* and tap the *Recognize* button above it, or write directly on the canvas with the formula tool (Σ) using a pen (or touch when *Draw with pen only* is off): ~0.8 s idle recognizes the whole line, continuing over or just right of the current formula (within ~3 line heights) updates it using all past raw strokes plus the new ones, writing farther away starts a new line, and switching tools, switching/closing the file or pressing Esc ends the line. The recognized formula directly replaces the ink with no editor panel (undo brings the ink back; a setting keeps the ink); to fix mistakes, double-tap the formula with *Select* (or tap it with Σ when not overlapping an open active line) to edit the LaTeX in the minimal input. The model is our own (trained on synthetic handwriting only, so accuracy on real handwriting is still unknown) and runs with [onnxruntime-web](https://github.com/microsoft/onnxruntime) (MIT) on the CPU. Its files are **not** part of the release: put `enc.onnx`, `dec.onnx`, `vocab.json` and `ort-wasm-simd-threaded.wasm` (about 41 MB) in `<plugin folder>/hmer/` or a folder set in the settings. Each recognition — or each completed direct-write line (one final sample) — automatically saves one JSON file (strokes and recognized LaTeX, where the saved final text equals the model output) in `Pen Canvas samples/` for testing and training; turn this off in the settings. Because samples record the automatic recognition text rather than corrected text, the command *Handwriting formulas: sample statistics* does not measure recognition accuracy.
- **Fill**: tap inside a closed area; styles *Solid*, *Hatch*, *Crosshatch*, *Dots*, *Stipple* with a density slider. Small gaps (default 5 px) still count as closed.
- **Snapping**: shapes and moved selections snap to other shapes' edges and centres; ellipses/rectangles pause at 1:1, 4:3, 2:1…, lines at multiples of 45°.
- **Touch and keys**: one finger pans, two fingers zoom (with *Draw with pen only*). Mouse: left draws, middle or wheel pans, Ctrl+wheel zooms. Ctrl+Z / Ctrl+Shift+Z, Ctrl+C / X / V, Ctrl+D duplicates, Delete removes the selection.
- **Language** follows Obsidian (Chinese or English) and can be fixed in settings. **Colors** follow Obsidian's light or dark theme.

## Install

From Obsidian: *Settings → Community plugins → Browse*, search for **Pen Canvas**.
Manually: copy `main.js`, `manifest.json` and `styles.css` from the latest release into `<vault>/.obsidian/plugins/pen-canvas/` and enable the plugin.

## File format

`.pencanvas` files are plain JSON (one item per line), so they sync and diff well. A formula is stored as `{"type":"formula","tex":"…","x":…,"y":…,"fontSize":…,"w":…,"h":…,"color":…}`. Versions before 1.1.0 do not know formulas and drop them when they save the file, so update the plugin on every device before using them. Each stroke stores its own rendering settings, so changing the settings never changes old drawings, and a file that cannot be read is opened read-only and never overwritten.

## Development

`npm install`, then `npm run build`. Stroke outlines use [perfect-freehand](https://github.com/steveruizok/perfect-freehand) (MIT).

---

# 中文说明

Obsidian 无限画布 + 手写插件。电脑和安卓平板都能用。

## 安装
把 `main.js`、`manifest.json`、`styles.css` 复制到 vault 的 `.obsidian/plugins/pen-canvas/`，在设置里启用。
（`.obsidian` 文件夹要被 Autosync 同步，平板上才会有这个插件。）

## 用法
- 文件列表右键「新建手写画布」（在该文件夹里建），或左侧功能区「笔」图标、命令「新建手写画布」：新建 `手写画布.pencanvas`。
- 选择工具：点在线条上选中这一个（最上层优先，未填充的形状只在线上才算点中，所以嵌套时能只选外圈），按住直接拖动；Shift+点击加选；在空白处拖框，框碰到元素的线条就选中（只框外圈的一段线就只选外圈）。
- 橡皮：像绘图软件一样只看橡皮圆圈的范围，圆圈边缘碰到的线条或填充，整笔（连同它的填充）删掉。橡皮大小用圆盘的粗细滑条调（选中橡皮时粗细滑条变成橡皮大小，6–100 px）。有选中内容时点橡皮键，直接删除选中。
- 工具：笔、橡皮（整笔擦除；有选中时点它删除选中）、框选/移动、平移、矩形、椭圆、直线、箭头、公式。
- 圆盘菜单（参考 Concepts）：没有顶部工具栏，一个可拖动的圆盘。辅助区外侧上下两端各有一个手柄（和辅助区上下边缘对齐），拖动可移动圆盘（位置会记住）；上面是 3×2 点阵（拖动用），下面是“···”，轻点打开设置菜单（画布背景、显示全部、左手模式）。中心显示当前工具，点一下切到平移，再点回到上一个工具。中间一圈是 10 个 36° 的扇形按键：正上方是单独的颜色键（整个键铺满当前颜色）；紫色工作区从它右边起顺时针是笔、框选、橡皮、填充（点开图案面板）、形状（正下方，显示上次用的形状，角上的小三角（在工作区那一侧，左手模式在左下）表示里面还有别的形状；形状已选中时再点一次，笔到形状这一段会像抽屉一样换成矩形、椭圆、直线、箭头、公式（Σ）五个键，选完、点中心或点画布自动收回），框选/橡皮再点一次回到上一个工具；青色辅助区居中在左侧，从上到下撤销、重做、复制、粘贴。分四组：颜色、工作区、撤销/重做、复制/粘贴，组与组之间留一道缝，组内按键之间不分隔。左手模式只把这一圈左右镜像，圆盘位置和外圈滑条不变。最外圈工作区那一侧：上段拖动调粗细（往下变粗），下段调透明度（往上变大），两段在中间留空隔开；辅助区那一侧不放滑条。点颜色弹出扇形色板（15 列 × 4 档 + 自定义，每格标色号；自定义那一列外面三格是最近用过的 3 个自定义色，没有就空着），色块之间无边框紧挨着；沿扇形拖动（松手后带惯性）或滚轮可以转动。
- 颜色（Obsidian 默认调色板 + 自定义取色器：饱和度/亮度方块、色相条、HEX / RGB / HSB 数值）、透明度（滑条或直接输入百分比）。圆盘外圈工作区那一侧：上段调粗细（往下拖变粗），下段调透明度（往上拖变大）；框选且没选中东西时两条变暗不可用。
- LaTeX 公式：在形状抽屉里（Σ 键）。用鼠标/键盘在画布上拖一个框（只点一下就是默认大小），会在框旁弹出极简单行输入框，边输入 LaTeX 边在框里实时预览并自动缩放；按 Enter 或点画布保存，按 Esc 放弃。关闭识别时，笔和可绘画的触控同样使用 LaTeX 输入框。开启识别后，用笔（或关闭「只用笔画画」时的手指）可以直接在画布上手写（无需画框，也不弹面板或键盘）：淡色基线的右端标出可续写范围，停顿约 0.8 秒自动识别整行并替换为公式；在当前公式上方或紧邻右侧（约 3 倍行高以内）继续书写，会把该行之前的原始笔迹连同新笔迹一起重新识别并更新公式；写到更远处则开启新的一行；切换工具、切换/关闭文件或按 Esc 结束当前行（结束时保存一条最终样本，撤销可恢复为原始手写笔迹）。公式用 Obsidian 自带的 MathJax 渲染，文件里存的是 LaTeX 源码，不是图片，随时能改：用框选工具双击公式，或用公式工具轻点公式（若当前有未结束的手写行，在其上方继续手写优先于点选编辑），即可在原地用同一个极简输入框修改（Enter 或点画布保存，Esc 放弃，清空内容保存即删除）。选中、移动、改颜色/透明度、复制粘贴、撤销、橡皮擦都和其他元素一样；只选中公式时选框右下角有一个方块手柄，拖动缩放大小。
- 手写公式识别（实验功能，在本机运行，不联网）：用框选工具选中手写公式后点上方的「识别公式」按钮，或用公式工具（Σ）配合笔（或关闭「只用笔画画」时的手指）直接在画布上书写——停顿约 0.8 秒自动识别整行，在当前公式上方或紧邻右侧约 3 倍行高以内续写会把历史原始笔迹与新笔迹合并重识别，写到更远处另起一行，切换工具、切换/关闭文件或按 Esc 结束当前行。识别结果不再弹出编辑面板，直接把公式替换到原手写位置（撤销可恢复为原始笔迹；设置里可改为保留手写）；识别有误时用框选双击公式（或在没有重叠活跃手写行时用公式工具点它）即可用极简输入框修改。模型是自己训练的，目前只在合成数据上测过，真实手写的准确率还不知道；用 onnxruntime-web（MIT）在 CPU 上跑。模型文件不在发布包里：把 `enc.onnx`、`dec.onnx`、`vocab.json`、`ort-wasm-simd-threaded.wasm`（约 41 MB）放到插件文件夹下的 `hmer/`，或设置里指定的文件夹。每次框选识别或每完成一行直接手写识别（保存一条最终样本），会自动在 `Pen Canvas samples/` 存一个 JSON（笔迹与模型识别结果，保存的最终文本即识别文本），用于测试和继续训练，设置里可关；由于样本直接保存自动识别文本而非手动校正结果，命令「手写公式识别：样本统计」不能用来衡量识别准确率。
- 复制/粘贴：选中后点菜单里的复制、粘贴按钮，或 Ctrl+C / Ctrl+X / Ctrl+V，Ctrl+D 原地复制一份。可以跨画布粘贴。
- 填充默认用 WebGL（显卡）绘制：图案逐像素计算，放大不糊、大量填充不卡；缩小到图案比像素还细时淡化成平均灰度，避免闪烁。设置里可关闭（改回 Canvas 2D），WebGL 不可用时自动回退。
- 画布背景色（BG，色块选择，记住上次的选择）。第二排是背景图案：无、方格、点阵、横线，跟着画布平移缩放（缩得很小时自动隔几条才画一条），存在文件的 `pattern` 字段里，新画布沿用上次的选择。没选过时跟随主题：暗色主题黑底白笔，亮色主题白底黑笔。
- 填充（油漆桶）：点封闭区域内部就用当前颜色+透明度填充。多条笔画围成的区域也可以；区域刚好是一个形状的内部时，填充记在形状上，跟着形状移动；否则生成一个独立的填充区域（`polygon`，`size` 为 0）。填充总是画在线条下面。点填充工具会弹出面板：左边是样式图示（实心、斜线、网格线、圆点、电子云），右边是密度 10–100%（实心固定 100%）；存为 `fillStyle` / `fillDensity`。没画闭合的手画笔画，首尾缺口小于笔画大小约 60% 时也当作封闭。区域要在当前屏幕内封闭；线条之间约 5 像素以内的小缺口会被当作封闭（设置里可调）。
- 比例吸附（类似 OneNote）：拖椭圆/矩形时在 1:1（正圆/正方形）、4:3、3:4、2:1、1:2 停一下（每档约 ±10%），旁边显示比例；直线/箭头在 0°/45°/90°… 停一下。
- 对齐吸附：画形状、移动选中内容时吸附到其他形状的边和中线，显示参考线。选中内容后点颜色/粗细/填充会改选中的内容。
- 手指：单指平移，双指缩放（设置「只用笔画画」开着时）。笔画画时手掌触摸被忽略。
- 电脑：鼠标左键画；中键拖动平移；滚轮平移；Ctrl+滚轮 / 触控板捏合缩放。Ctrl+Z / Ctrl+Shift+Z；选中后按 Delete 也能删除（菜单里没有删除按钮，用橡皮）。
- S Pen 侧键按住时临时变橡皮（未在真机验证）。
- 界面语言：默认跟随 Obsidian（中文显示中文，其他语言显示英文），设置里可以固定成中文或英文。
- 亮色/暗色：界面配色跟随 Obsidian 主题自动切换。
- 命令「显示手写输入诊断信息」：查看本机是否支持 desynchronized、getCoalescedEvents、getPredictedEvents，以及上一笔的采样率和压感范围。

## 文件格式
`.pencanvas` 是 JSON，一个元素一行：
```json
{"type":"pen-canvas","version":1,"background":"#ffffff","items":[
{"type":"stroke","id":"…","color":"#1e1e1e","size":3,"fill":null,"thinning":0.6,"smoothing":0.5,"streamline":0.3,"sim":false,"points":[[x,y,压力],…]},
{"type":"rect","id":"…","color":"#1e1e1e","size":3,"fill":"#1e1e1e40","x1":0,"y1":0,"x2":100,"y2":50},
{"type":"arrow","id":"…","color":"#e03131","size":3,"fill":null,"x1":0,"y1":0,"x2":100,"y2":50},
{"type":"formula","id":"…","color":"#1e1e1e","size":0,"fill":null,"tex":"\\frac{a}{b}","x":0,"y":0,"fontSize":24,"w":20,"h":40}
]}
```
公式：`tex` 是 LaTeX 源码，`x`/`y` 是左上角，`fontSize` 是字号，`w`/`h` 是渲染后的大小（插件会自动更新）。1.1.0 之前的版本不认识公式，保存时会把它们丢掉，所以电脑和平板都要先更新插件再用公式。
形状类型：`rect` `ellipse` `line` `arrow`，以及 `polygon`（`points: [[x,y],…]`，任意多边形）。颜色可以是 `#rrggbbaa`（带透明度）。笔画的渲染参数跟着笔画保存，所以改设置不会改变旧笔画，两台设备显示一致。
文件解析失败时插件不会写回，避免损坏同步中的文件。

## 开发
`npm install`，`npm run build`。笔迹轮廓用 [perfect-freehand](https://github.com/steveruizok/perfect-freehand)（MIT）。
