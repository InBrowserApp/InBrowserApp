## How to fix invalid JSON

Paste the text or open a UTF-8 file, then select **Repair JSON**. Compare the result with your input. Turn on **Show changes** to see additions underlined and removals crossed out. **Copy JSON** and **Download JSON** always use the clean result, even when the comparison is visible. The repair runs locally in your browser.

## Which JSON errors can be repaired?

For example, `{name: 'Ada', active: True,}` becomes `{"name": "Ada", "active": true}`. The tool quotes the keys, changes single quotes to double quotes, converts the Boolean and removes the last comma. It can also remove comments and Markdown code fences, insert missing commas and close some unfinished arrays or objects.

If an API response ends halfway through an array, a closing bracket can make it valid again. It cannot recover the missing records. Check the last item against the source before importing the result. If you see a line and column number, check that spot and the preceding value in the original, then try again.

## Will repair change my data?

Valid JSON passes through unchanged. A number such as `9007199254740993` keeps its digits because the tool returns the text instead of rebuilding it from JavaScript numbers. Other applications may round large identifiers when they read the file.

For invalid input, [jsonrepair](https://github.com/josdejong/jsonrepair) infers a possible correction. The tool checks that the result parses as JSON. A string is valid JSON too, and a repeated key can pass this check. Review the values and structure before relying on them. If a system requires specific fields or types, validate the result against its JSON Schema.
