## Clean up spaces without losing line breaks

Paste text from a web page, a PDF or a spreadsheet. By default, the tool removes spaces at both ends of each line and reduces runs of ordinary spaces to one. For example, `Green   tea` becomes `Green tea`. Line order, blank lines and the final line break stay in place. Copy the result or download it as a UTF-8 text file. Processing stays in your browser.

## Trim spreadsheet cells and keep columns

Copy a range from Excel or Google Sheets. The clipboard usually puts a tab between cells and a line break between rows. Leave tab conversion off to trim each cell separately. Two consecutive tabs still mark an empty column, so you can paste the result back into the same grid. This is plain text, so check the preview if a cell itself contains a tab or line break.

To turn a table into plain lines of words, convert tabs to spaces and keep the repeated-space option on. To remove only leading and trailing spaces, turn off both repeated-space and nonbreaking-space replacement. Check the preview before cleaning code or fixed-width data where indentation and alignment matter.

## Why do some spaces survive TRIM?

Excel’s TRIM targets ordinary spaces (`U+0020`). Web pages often use a nonbreaking space (`U+00A0`) between a number and its unit to keep them together. This tool can replace that character and the narrow nonbreaking space (`U+202F`) before trimming. Turn this option off to preserve those line-wrapping rules.

Other characters, including full-width spaces and zero-width marks, are left alone. Use the [Invisible Character Checker](../unicode-invisible-character-checker/) to inspect hidden marks or [Remove Line Breaks](../remove-line-breaks/) to join wrapped sentences.
