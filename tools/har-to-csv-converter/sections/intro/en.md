## Open a HAR file in Excel or Google Sheets

Open the Network panel in your browser’s developer tools. Reload the page or repeat the action you want to measure, then export the recording as a HAR file. Use the sanitized export option when available. Drop the file here, check the preview and download the UTF-8 CSV. Choose a comma as the separator when importing it into a spreadsheet.

A HAR (HTTP Archive) stores network requests as nested JSON. Each item in `log.entries` becomes one CSV row in its original order. Repeated requests and redirects stay separate. The limits are 20 MiB and 20000 requests.

## Find slow or large requests

Sort `duration_ms` in descending order to find the slowest requests. To compare traffic, sum the available `transfer_bytes` values for each `host` and sort the totals from largest to smallest. For example, if a request took 850 ms and `wait_ms` was 700, most of its time was spent waiting for the response to start.

- **Timing**. The phase columns use milliseconds. TLS time in `ssl_ms` is included in `connect_ms`. Adding both counts it twice. Requests may overlap, so summing their durations can overstate page load time.
- **Size**. `body_bytes` measures the recorded response body and `content_bytes` its decoded size. `transfer_bytes` is available when the browser recorded `_transferSize`. Missing measurements and negative placeholders are blank. Zero stays zero.
- **Status**. A status of 0 means no HTTP response status was recorded. Use the [HAR Network Analyzer](../har-analyzer/) to inspect a request on the waterfall.

## What the CSV leaves out

The export omits headers, cookies, request and response bodies, URL credentials, query strings and fragments. Host and path are filled only for valid HTTP and HTTPS URLs. Paths can still contain names or account IDs. Review the CSV before sharing it. A leading apostrophe protects text that spreadsheet software might interpret as a formula.

To share a recording in HAR format, use the [HAR Sanitizer](../har-sanitizer/). To compare two page loads, use [Compare HAR Files](../har-compare/).
