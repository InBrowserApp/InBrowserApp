## Turn a column of text into a regex

Paste one value per line from a spreadsheet, keyword list or report. The generator treats every entry as literal text. It skips empty lines, removes exact duplicates and keeps different capitalizations. Turn off trimming if spaces at the start or end matter. The list stays in your browser.

Use this to filter a report by several landing pages, find any of a set of product IDs or group spelling variations of a brand. For a single comma-separated row, use the [list converter](../comma-separated-list-converter/) to put one entry on each line first.

## How the pattern works

Try the example with `v1.2`, `C++` and `A|B`. Matching entire values produces `^(?:v1\.2|C\+\+|A\|B)$`. The unescaped pipes separate alternatives. The backslashes make the dot, plus signs and the pipe inside `A|B` literal. The non-capturing group keeps both anchors attached to all alternatives.

- **Entire value** uses both `^` and `$`. It matches `v1.2` and rejects `v1x2` and `v1.20`.
- **Contains** leaves off both anchors so a search can find `C++` in `Learn C++ today`.
- **Starts with** keeps only `^`. Use it for path prefixes such as `/shop/`.
- **Ends with** keeps only `$`. Use it for extensions such as `.pdf`.

Longer entries come first so a search for `cat` and `catalog` can match all of `catalog`. Pattern length counts UTF-16 code units, including escapes and anchors.

## Where to paste the result

Copy the pattern into a regex field or the [regex tester](../regex-tester-replacer/). The output has no surrounding slashes or flags. For substring searches, choose a search operation in the destination. A tool that always matches the full field still requires a full match. Case sensitivity and multiline behavior depend on the destination.

If you embed the pattern in a quoted string in source code, follow that language’s escaping rules. For example, a literal dot is `\.` in a regex field and `"\\."` in a JSON string. Some services limit pattern length, so test a smaller batch if a long list is rejected.
