## Compare two JSON language files

Paste the original text in the source field and the translated text in the translation field, or open two UTF-8 JSON files. On small screens, the source comes first. The report updates as you edit. Choose a category to narrow the list, then copy all matching findings, including those beyond the visible rows. Both files stay in your browser.

## Find missing translation keys

If the source contains `{"menu":{"save":"Save"}}` and the translation contains `{"menu":{}}`, the missing path is `$["menu"]["save"]`. A key named `menu.save` appears as `$["menu.save"]`. Capitalization matters. Arrays use indexes starting at zero. If an entire group is missing, the report lists the group once.

An extra key appears only in the translation. A blank translation is an empty or whitespace-only string where the source has text. Replacing a string with a number, object, array or `null` changes its type. Duplicate keys in the same object must be fixed before comparison.

## Check placeholders in translated messages

Changing `Hello, {{name}}!` to `Bonjour, {{nom}} !` also changes the variable the app looks up. The checker compares simple tokens such as `{{name}}`, `{count}` and `{0}`. Tokens may move, but their names, brace style and number of occurrences must match.

Ordinary wording changes are ignored. Review grammar, plural rules and complex ICU messages separately. For a full comparison of values, use [JSON Diff Path](/tools/json-diff-path/). For bilingual translation files, use the [XLIFF / PO Translation Checker](/tools/xliff-po-translation-checker/).
