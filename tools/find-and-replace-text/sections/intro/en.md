## How to replace all occurrences

Paste your original text and enter a word, phrase or several lines in **Find**. Type the new text in **Replace with**. The match count and result update as you type. Check the preview, then copy the result. Your original text stays in place while you try different replacements.

- **Update links.** Find `old.example` and replace it with `new.example` to change the domain in a list of URLs without changing the paths. The dot matches only a dot.
- **Remove a repeated label.** Find `TODO: ` including the space and leave the replacement empty. Include the line break too if you want to remove a whole line and its separator.
- **Insert a price.** Replace `[price]` with `$10`. Brackets and dollar signs are ordinary characters. To insert a line break, press Enter in the field.

## Which matches change?

**Match case** is on by default. Turn it off to replace both `Blue` and `blue`. Matches can occur inside longer words, so finding `blue` also finds the start of `blueberry`. The search proceeds from left to right without overlap. Replacing `aa` with `X` in `aaa` gives `Xa`. The tool never searches the inserted text again.

For whole words, patterns or capture groups, use the [Regex Tester & Replacer](/tools/regex-tester-replacer/). To inspect edits side by side, compare the original and the result in [Text Diff](/tools/text-diff/).
