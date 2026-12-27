## How to convert tabs to spaces

Paste a code snippet and set the tab width to match your editor. **Indentation only** changes spaces and tabs before the first other character on each line. This keeps tabs inside comments, text and data fields intact. Turn it off to expand tabs between columns in a plain text report.

The input and result can look identical in a monospace font. Check the count below the result to see how many tabs changed. Copy the result or download a UTF-8 text file. The browser normalizes line endings to LF.

## Why a tab can become fewer than four spaces

At width 4, tab stops are at columns 4, 8, 12 and so on, counting from zero. A tab advances to the next stop. In the examples, `→` represents one tab and `·` represents one space.

- `→item` becomes `····item`.
- `··→item` also becomes `····item` because two columns are already filled.
- With indentation only turned off, `name→42` becomes `name····42`. The tab starts at column 4 and moves to column 8.

## Converting spaces back to tabs

Choose **Spaces to tabs** to shorten runs of ordinary spaces. Six leading spaces at width 4 become one tab and two spaces. Single spaces between words stay in place. Expanding the result again restores the same column positions, although the exact mix of tabs and spaces can change.

Each Unicode code point counts as one column. A terminal may display wide characters, emoji and combining marks differently. The converter treats input as plain text. Check string literals, tab-separated files and Makefile recipes before saving, since tabs can carry meaning.

Use the [Invisible Character Checker](../unicode-invisible-character-checker/) to locate hidden characters or [Remove Extra Spaces](../remove-extra-spaces/) to collapse repeated spaces in prose.
