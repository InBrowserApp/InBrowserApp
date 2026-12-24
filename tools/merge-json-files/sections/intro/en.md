## Combine JSON files in order

Choose two or more UTF-8 JSON files. Each file must contain one complete JSON value. Move files up or down to set their order, or sort by filename to put `part2.json` before `part10.json`. Check the preview, then copy the result or download `merged.json`. Processing stays in your browser.

## Merge arrays and nested objects

For separate pages of an API response, merging `[1, 2]` and `[2, 3]` gives `[1, 2, 2, 3]`. The order and duplicates are preserved. Arrays inside objects follow the same rule.

For configuration files, objects merge key by key. Combining `{"ui":{"theme":"light","size":12}}` with `{"ui":{"theme":"dark"}}` keeps `size` at 12 and changes `theme` to `"dark"`. When matching values are neither two arrays nor two objects, the later value wins. This includes `null`, which replaces the earlier value rather than deleting the key. Check the replacement count before downloading.

## Keep each document separate

Choose **one array item per file** to keep each root value intact, including strings, numbers and mixed types. For instance, `[1, 2]` and `[3]` become `[[1, 2], [3]]`. Large numeric IDs retain their digits.

For a file with one JSON value per line, use the [JSON and JSONL converter](/tools/json-jsonl-converter/) first. To inspect changes between two versions, use the [JSON comparison tool](/tools/json-diff-path/).
