## How to read an lcov.info report

Open the LCOV text file from a local test run or a CI artifact. For example, a JavaScript project using Istanbul may write it to `coverage/lcov.info`. The viewer reads it in your browser without fetching any source files. Search for a path or show only files with uncovered lines. Copy the line numbers to a review comment and open the matching revision in your editor.

## What counts as a covered line?

An `SF:` record starts a source file. In `DA:5,0`, the first number is the line number and the second is the execution count. Line 5 was never hit. A positive count covers the line once, even if the test ran it thousands of times. A range like `5-6, 9` means lines 5, 6 and 9 were missed.

The example covers 3 of 6 lines, 3 of 4 and 2 of 2 across three files. Overall coverage is 8 ÷ 12 ≈ 66.67%. Each reported line has equal weight. Averaging the three file percentages would give 75% and overstate coverage.

## Why might the result differ from CI?

Only lines listed in `DA:` records count. Files without them are omitted. Repeated entries for the same path and line count once, with a hit in any test counting as covered. Different path spellings stay separate. Use a single source revision. A version or checksum mismatch stops the calculation.

This view excludes function and branch coverage. Executing a line does not prove that every condition was tested or that the tests passed. To inspect failures and skipped tests, open the corresponding test results in the [JUnit XML viewer](/tools/junit-xml-viewer/).
