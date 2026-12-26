## Insert real line breaks at a character limit

Paste plain text and choose the number of characters per line. The result inserts **hard line breaks** that stay in place when you copy the text or download the UTF-8 file. The preview scrolls horizontally on narrow screens so a visual line always corresponds to one line of output.

Try 72 characters for a Git commit body, 78 for a plain-text email draft or 80 for a README. These are common targets, not universal requirements. The tool counts visible characters (grapheme clusters). An accented letter or a family emoji can count as one even if it contains several code points. A wide character can take up two terminal columns.

## How word wrapping works

At a limit of 9, `one two three` becomes two lines. The first is `one two` and the second is `three`. The tool prefers to break at spaces or tabs. It trims those at the edges of each line and replaces runs with one space. This can change indentation, so avoid using it on source code or aligned tables.

Existing line breaks stay in place by default. When pasting a paragraph from a PDF, join its lines first with the paragraph option. It inserts a space at each single break and preserves blank lines between paragraphs.

If a URL or identifier is longer than the limit, turn off word splitting to keep it intact on a line of its own. The longest line may then exceed your target. To undo unwanted breaks without adding new ones, use [Remove Line Breaks](../remove-line-breaks/). To send a long message in separate parts, use the [Text Splitter](../text-splitter/).
