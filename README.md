# google-font-to-svg-path
Create an SVG path from a Google font

> ✨ **This tool has evolved into [Fontezzi](https://fontezzi.com?ref=gh-readme).** Everything here is 100% free there too — plus shadows, layers, effects & more.

https://danmarshall.github.io/google-font-to-svg-path

## Features

### Multi-line Text Support
You can now create SVG paths for multiple lines of text:
- Enter text in the textarea field (supports multiple lines)
- Press Enter to create new lines
- Adjust the "Line Height" parameter to control spacing between lines (default: 1.2)
- Empty lines are automatically skipped

### Parameters
- **Text**: Multi-line textarea for entering text (use Enter/Return for new lines)
- **Size**: Font size in units
- **Line Height**: Multiplier for vertical spacing between lines (e.g., 1.2 means 120% of font size)
- **Union**: Combine overlapping paths
- **Kerning**: Apply font kerning
- **Fill**: Fill the paths with color
- **Separate Characters**: Assign each character to a separate layer
- **Relative SVG coordinates**: Move a path by editing just its first `M` point
- Other styling options: bezier accuracy, fill color, stroke, etc.

### Moving text in another SVG

Enable **relative SVG coordinates** under **Options** before copying or downloading the SVG.
For example, `M10 20l5 0l0 8z` can be moved by changing `M10 20` to `M40 50`.
All contours of that path move together, including the holes in letters.
With **Separate Characters**, each path has its own starting point.
The option is off by default and does not affect DXF output.

## Fontezzi — the new home for this tool

Everything google-font-to-svg-path does is **free on Fontezzi** — same Google Fonts, same SVG path output, same downloads. You lose nothing. You gain:

- 🎨 Shadows, outlines, halos, arc warp & 15+ effects
- 📐 Multi-layer compositions
- 📸 Snapshot comparison & Showdowns
- 🔗 Shareable Showdown links *(Pro)*
- ⚛️ React `.tsx` export
- 📦 Batch automation from CSV *(Pro)*
- 🖥️ Mobile-friendly editor

The core editor and basic effects are completely free. Pro unlocks cloud sync, batch automation, and more.

Built by the same author. **[Try Fontezzi free →](https://fontezzi.com?ref=gh-readme)**

