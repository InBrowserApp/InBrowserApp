# KiCanvas renderer

The viewer bundles the board and schematic rendering classes from [KiCanvas at
b031159](https://github.com/theacodes/kicanvas/tree/b031159eb74aaa7eef2b026fd85d35bc05ff2095).
The bundle includes the KiCad theme, glyphs, shaders, and drawing-sheet
template. InBrowserApp supplies the controls and localization.

Run `bash tools/kicad-viewer/vendor/rebuild.sh` from the repository root to
rebuild from the pinned source. The preview patch guards queued work when a file
closes and skips empty label outlines when calculating drawing bounds. The bundle header preserves notices for KiCanvas (MIT), Earcut (ISC), and
Newstroke and the font sources recorded by upstream.
