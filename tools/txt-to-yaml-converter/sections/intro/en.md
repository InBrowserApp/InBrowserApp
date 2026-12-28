## Turn a column of text into a YAML list

Paste a column of names, product codes or test inputs, or open a UTF-8 TXT file. The default mode creates a YAML sequence, with one string per nonblank line. It keeps the order, duplicate entries and spaces within each line, including spaces at either end.

For example, paste these three lines.

```text
001
true
North: blue
```

A YAML reader will see three strings, equivalent to `["001", "true", "North: blue"]`. The converter adds quotes where needed so the leading zeros survive, `true` stays text and the colon does not create a key. You can copy the result into a configuration file or download it as `.yaml`.

## Keep a message or template together

Choose the single string option for an email template, release notes or a paragraph. The entire input becomes one YAML value. Blank lines and the final line break are significant. Windows and older Mac line endings are normalized to LF in both modes.

## What if my text already has keys?

This tool treats every line as data. It does not infer a configuration structure from punctuation. To preserve existing keys and values, use the [JSON to YAML converter](/tools/json-to-yaml-converter/), [TOML to YAML converter](/tools/toml-to-yaml-converter/) or [.env converter](/tools/env-converter/).
