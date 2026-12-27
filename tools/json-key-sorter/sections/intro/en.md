## Sort JSON keys before comparing files

Paste JSON or open a UTF-8 file. Keys are sorted in ascending order by default. Choose descending order to reverse the comparison in every object. Copy the formatted result or download a JSON file. Processing stays in your browser.

For example, `{"z":2,"a":[{"y":1,"b":0},3]}` becomes `{"a":[{"b":0,"y":1},3],"z":2}` with indentation added. The object inside the array is sorted too. The number `3` stays in second position because array order can carry meaning.

Apply the same order to both versions of a configuration file before using [Text Diff](../text-diff/). This makes changed values easier to spot. To change only the spacing, use the [JSON Formatter](../json-formatter/).

## How are property names compared?

The sorter compares decoded names by UTF-16 code unit, case sensitively. In ascending order, `"10"` comes before `"2"` and `"Z"` comes before `"a"`. The order stays the same across interface languages. Strings retain their escape sequences, and numbers such as `9007199254740993`, `-0` and `1.20e+3` keep their original spelling.

## Why was the input rejected?

Duplicate names can cause a JSON reader to discard a value. In the same object, `"a"` and `"\u0061"` name the same key. Resolve duplicates before sorting. Each object in an array can still have its own `"a"` key.

Use strict JSON with double quotes. For comments, trailing commas or missing quotes, review the changes suggested by [JSON Repair](../json-repair/). The limits are 1 MiB of input, 50,000 values including containers, 64 nesting levels and 2 MiB of formatted output. Indentation can make deeply nested files much larger.
