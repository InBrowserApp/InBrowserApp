## How to read a JUnit XML report

Download the XML artifact from your CI job or choose a local test report. For example, Maven Surefire often writes `TEST-*.xml` under `target/surefire-reports`. With pytest, run `pytest --junitxml=report.xml` and open the resulting file. Choose one UTF-8 report at a time.

Select a status count to filter the results. Search by test name, class or suite. Expand a case with details to inspect its message, stack trace or captured output. Copy only what you need and check logs for secrets before sharing them.

## What do the test statuses mean?

The viewer reads `testcase` elements under a single `testsuite` or a `testsuites` collection, including nested suites. For example, a case named `test_total` with `<failure message="Expected 42"/>` counts as one failed test. A `time` value of `0.25` means a quarter of a second.

- A `failure` usually indicates an assertion that did not hold.
- An `error` often indicates an unexpected exception or setup problem.
- A `skipped` element marks a test that did not run.
- A case without any of these three child elements counts as passed. If several occur, error takes precedence over failure, then skipped.

## Why can totals differ from the CI dashboard?

Counts come from the cases in this file, not the totals in suite attributes. Duplicate names count separately. A CI dashboard may merge multiple files or group retries. Runner-specific status attributes and retry extensions are not interpreted. Only output attached directly to a case is shown. A report with only suite totals has no individual results to display.

To search a separate console log, use the [text log viewer](/tools/text-log-viewer/). For the underlying XML structure, use [XML to JSON](/tools/xml-to-json-converter/).
