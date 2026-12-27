## How to compare two .env files

Choose a local file or paste its contents into each panel. Use `.env.example` as A and the file you want to check as B. **Only in A** lists variables missing from B. **Only in B** lists extra keys you may want to document. Swap the files to reverse the comparison.

For example, if A contains `PORT=3000` and `LOG_LEVEL=info`, while B contains `PORT=8080` and `DEBUG=false`, the report lists `LOG_LEVEL` only in A, `DEBUG` only in B and `PORT` under different values. An empty assignment such as `TOKEN=` counts as a defined variable.

## What counts as a difference?

Names are case-sensitive. Order, comments and equivalent quoting do not affect the result. The parser accepts an optional `export` prefix and multiline quoted values. Use letters (A–Z, a–z), digits (0–9) and underscores for names, starting with a letter or underscore. Quote a value containing a literal `#`. If a name appears twice, its last assignment is used. Fix invalid lines in your editor and load the file again.

The comparison uses strings, so `001` differs from `1`. References such as `${HOST}` stay literal. No shell commands run. Check your own loader’s rules for expansion and escaping. The [.env converter](/tools/env-converter/) uses the same parser for JSON and YAML conversion.

## Sharing a configuration report

The tool reads both inputs in your browser. Values are hidden and excluded from the copied report. Variable names alone can reveal internal services, so review the report before sharing it. Clear the inputs when finished. Use [Text Diff](/tools/text-diff/) for a line-by-line review of non-sensitive files when comments and formatting matter.
