## Export Kindle highlights and notes to Markdown

If your Kindle stores a `My Clippings.txt` file, connect it by USB and look in the documents folder. Copy the file to your computer, then open it here. The filename may vary by device language. You can also paste a few complete entries to start.

Choose a book or keep all books selected. Copy the Markdown into a note or save the `.md` file in an Obsidian vault. To check the rendered layout, paste the result into the [Markdown previewer](/tools/markdown-previewer/).

## How entries are grouped

Each block starts with the book line, followed by a line beginning with a dash that usually contains a location and date. A line of ten equals signs (`==========`) separates entries. For example, a clipping titled `Field Notes (A. Reed)` with the text `Look for the tide line.` produces the heading `## Field Notes (A. Reed)`, the original metadata as a list item and the quote `> Look for the tide line.`.

The full book line identifies a group, including the author when present. Books appear in the order first encountered. Within each book, the file order, repeated entries and bookmarks without text are retained. Metadata stays in its original language, so a change of device language does not require translating dates or location labels.

## Why a highlight may be missing

Check the source file first. It may predate your latest highlights or contain a publisher’s clipping limit notice. The converter reads only this local file and cannot recover missing text or sync your Amazon account. A notebook exported as HTML or a CSV table uses a different format.

If a block lacks a title or metadata line, check the reported block numbers in the original file. Count nonempty blocks from 1. Markdown punctuation is escaped where needed to keep text from becoming formatting. Review private notes before sharing a file or [converting it to PDF](/tools/markdown-to-pdf-converter/).
