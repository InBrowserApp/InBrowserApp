## How to keep or remove lines containing text

Paste a log, a column of order IDs or a list of paths. Enter the text to look for and choose **Keep** to extract matching lines or **Remove** to exclude them. The original stays intact. Copy the filtered lines or save them as a UTF-8 text file.

For example, search for `error` in these three lines.

```text
09:00 INFO  start
09:01 ERROR timeout
09:02 INFO  no errors
```

The default search keeps the last two lines because `error` also occurs in `errors`. Search for `ERROR` with **Match case** on to keep only the timeout.

## Match the beginning or end of a line

Select **Remove** and **Starts with** and `#` to remove comment lines. A space before `#` prevents a match. Select **Keep** and **Ends with** and `.pdf` to keep PDF paths. The dot is literal, and a trailing space after the extension matters.

The filter keeps the order, spacing and duplicates of the selected lines. Blank lines count, but a final line break does not add another line. To remove duplicates or sort the result, use the [Text Line Sorter](/tools/text-line-sorter/).
