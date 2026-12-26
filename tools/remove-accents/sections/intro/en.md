## How to remove accents from Latin letters

Paste a list or a paragraph and copy the result. For example, `Crème brûlée, São Paulo, Hà Nội` becomes `Creme brulee, Sao Paulo, Ha Noi`. Capitalization, punctuation and line breaks stay in place. The conversion runs in your browser.

This can help you match names across spreadsheets or prepare search terms for a system that ignores accents. Keep the original spelling for display. Distinct words such as the Spanish `año` and `ano` can become identical, so check matches before merging records.

## Why do some letters stay the same?

Letters such as `ø` and `ł` do not split into a base letter and an accent in Unicode. Turn on the extra replacements to change `Łódź` to `Lodz` and `Straße` to `Strasse`. This option uses the following approximations, including their uppercase forms where applicable.

```text
æ → ae   œ → oe   ß → ss   þ → th
ø → o    ł → l    đ → d    ð → d
ħ → h    ı → i
```

These replacements do not guarantee ASCII output. Other writing systems and emoji stay intact. For a lowercase URL component with separators, use the [Slug Generator](../slug-generator/).

## Why two identical accents can be stored differently

The letter `é` can be one character or an `e` followed by a combining acute accent. The tool uses Unicode canonical decomposition to separate accents on Latin letters and remove the marks in either spelling. To compare the code points without losing accents, try the [Unicode Normalizer](../unicode-normalizer/).
