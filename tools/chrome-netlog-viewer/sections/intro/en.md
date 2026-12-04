## Export a Chrome NetLog

Open `chrome://net-export` in Chrome, choose **Start Logging to Disk**, and reproduce the network problem. Stop logging to finish the JSON file. Open that file here, or try the example to see a DNS error, a refused connection, and an HTTP error. The viewer reads the export in your browser.

## Find DNS, connection, and request failures

Chrome assigns related events to the same source. Filter **Sources** by **Requests**, **DNS**, or **Connections**, and search for a URL, host, or error name. Turn on **Failures only** to find sources with Chrome network errors or HTTP responses with a 4xx or 5xx status. Chrome error names come from the export when available.

## Follow the events behind a source

Open a source to read its events in capture order. Times are shown in milliseconds from the beginning of the log. Expand **Parameters** to inspect the recorded fields, or follow a related source when Chrome recorded a link. The viewer accepts complete NetLog JSON exports up to 100 MiB. Chrome's default logging mode is enough for most DNS and connection checks.
