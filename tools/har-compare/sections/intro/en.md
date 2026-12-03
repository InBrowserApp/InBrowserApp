## Compare network activity before and after a release

Compare two HTTP Archive (HAR) exports to see what changed while loading the same page or completing the same action. Find extra requests after a deployment, identify a slower API call, or check whether a new asset increased the bytes sent over the network. Both captures are read in your browser.

## Capture two HAR files

1. Open your browser’s developer tools and go to **Network**. Clear the request list and reload the page or repeat the action you want to measure.
2. Export the network log as a HAR file. In Chrome, use **Export HAR (sanitized)**.
3. Repeat after the change with the same cache and throttling settings. Load the original capture under **Before** and the second under **After**.

## Read the comparison

Requests are matched by HTTP method and full URL, including its query string. When the same request occurs multiple times, its first occurrence is paired with the first in the other capture, then the second with the second. A new asset filename or query string will appear as an addition and a removal.

Each row shows the before and after duration, response transfer size, and HTTP status. A duration change from 120 ms to 340 ms is shown as +220 ms. Choose **Largest slowdown** to find increases first, or **Largest transfer increase** to find responses that grew. Transfer size uses the recorded transfer value when available, otherwise it uses the recorded response headers and body sizes together. A dash means a value is unavailable or the request is absent.

Individual requests can overlap. Compare captures from the same workflow and repeat the recording if cache, network conditions, or background traffic could explain a difference.
