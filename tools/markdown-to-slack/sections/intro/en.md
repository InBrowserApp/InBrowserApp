## Format a Slack app notification

Paste Markdown from a release note, issue or report. Copy the mrkdwn text for a Slack API field that accepts it, or choose **Section JSON** for a single Block Kit section. Add that object to the `blocks` array in your payload. The converter runs locally. It does not post messages or open links.

Slack uses different formats in different places. The message composer may show API syntax literally. If your app already uses a [Markdown block](https://docs.slack.dev/reference/block-kit/blocks/markdown-block/), it can accept standard Markdown directly.

## What changes in mrkdwn?

- `**Ready**` becomes `*Ready*`. Headings become bold lines, italics use underscores and strikethrough uses a single tilde on each side.
- `[Docs](https://example.org/guide)` becomes `<https://example.org/guide|Docs>`. HTTP, HTTPS and mailto links use Slack syntax. Relative links need an absolute URL to be clickable.
- Lists use bullets, numbers or task symbols. Tables become plain text in a code block. Images use their alternative text and link. Raw HTML is displayed as text.

The converter escapes literal `&`, `<` and `>` so that text such as `<@U123>` does not turn into a manual mention. Slack has no exact match for every Markdown feature. Check nested emphasis, literal formatting characters and code containing backticks before sending.

## How long can a section be?

A [section block](https://docs.slack.dev/reference/block-kit/blocks/section-block/) accepts up to 3,000 characters of text. The counter measures converted mrkdwn, including escape sequences, before JSON encoding. The JSON option sets `verbatim` to `true` to limit automatic parsing. See [Slack text formatting](https://docs.slack.dev/messaging/formatting-message-text/) for details.

For a longer message, split the Markdown at paragraph boundaries. Use the [Markdown to text converter](/tools/markdown-to-text-converter/) for a plain-text fallback, or inspect the source in the [Markdown previewer](/tools/markdown-previewer/).
