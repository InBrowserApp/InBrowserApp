## Open an Anki deck in a spreadsheet

Choose an **Anki deck (.apkg)** to preview its notes. Download the CSV file and import it into Excel, Google Sheets or LibreOffice Calc as UTF-8 with a comma separator. Set columns to text when importing to preserve leading zeros and avoid automatic date conversion.

By default, the converter extracts readable text from HTML, so `<b>Paris</b>` becomes **Paris**. Select **Keep original HTML** to retain the stored markup. Neither mode opens external links or downloads images.

## Why can there be fewer rows than cards?

Anki stores information in notes and generates cards from templates. One note containing **Paris** and **France** can produce two cards for practice in both directions. It still exports as one row.

The CSV uses `Field 1`, `Field 2` and so on in the stored order, followed by `Tags`. These are often the front and back, but custom note types can use different fields. Shorter rows are padded with empty cells. Tags are separated by spaces. Cloze markers stay in the text. A leading apostrophe protects cells that could be read as spreadsheet formulas.

## What is included in the CSV?

The converter reads current and legacy deck packages. It omits media files, card templates, deck assignments and review history. Media references such as sound filenames may remain in the fields. Keep the original deck as your backup.

Files can be up to 200 MiB with an unpacked database up to 32 MiB and 50,000 notes. Large individual notes and very wide tables can also exceed the limit. If needed, export one smaller deck at a time without media.

Use the [CSV editor](../csv-editor/) to rename columns or [convert CSV to Anki](../csv-to-anki-converter/) to make a new two-sided deck.
