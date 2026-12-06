## 1.1.0

New: editable LaTeX formulas, rendered with Obsidian's MathJax. The file stores the LaTeX source. Formulas can be moved, recolored, copied, undone and erased like other items; drag the corner handle to resize them.

- **Write formulas by hand** (experimental): pick the Σ formula tool and write with the pen. After a short pause the line is recognized and replaced by a formula of the same size; keep writing to the right and it extends the same formula. A dashed guide shows the line and how far it continues. Esc, switching tools or writing elsewhere finishes the line.
- **Recognize existing ink**: select handwriting with the select tool and tap *Recognize*; the formula replaces the ink (undo brings it back).
- **Type LaTeX**: with a mouse/keyboard, tap the canvas with the formula tool (or double-tap a formula with the select tool) and type in the small input. Enter finishes, Esc cancels, clearing the text deletes the formula.
- Background patterns: grid, dots or lines.

Recognition runs on the device with our own model (trained on synthetic handwriting only). The model files are not part of the release: put `enc.onnx`, `dec.onnx`, `vocab.json` and `ort-wasm-simd-threaded.wasm` in `<plugin folder>/hmer/` or a folder set in the settings.

Note: versions before 1.1.0 do not recognize formulas and drop them when saving a file. Update every device before you use formulas.

**Full Changelog**: https://github.com/church06/pen-canvas/compare/1.0.4...1.1.0
