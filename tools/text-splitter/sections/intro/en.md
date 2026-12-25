## How to split a long message by character count

Paste your text and enter the maximum length for each part. Use the arrows to review and copy one part at a time. To save all parts, download the ZIP. Its numbered UTF-8 text files follow the original order.

For example, if a form accepts 500 characters, set the maximum to 500. With whitespace breaks enabled, a part may end early so the next word stays together. A word longer than the limit is split. Turn the option off to fill each part as closely as possible.

## What counts as a character?

**Visible characters** counts grapheme clusters. A letter with a combining accent or a family emoji can contain several Unicode code points but still count as one. Spaces and line breaks also count.

**UTF-16 code units** matches the length limit used by many web forms. For example, 📝 takes two units. The splitter never cuts a character in half. If a single character exceeds the limit, increase it or switch counting methods. Some sites count bytes, tokens or links differently.

## Can I put the text back together?

The parts keep spaces and line breaks from the text box. Join them in order without adding separators to recover the text. The [merge text files tool](/tools/merge-text-files/) can combine the extracted files. Processing stays in your browser.
