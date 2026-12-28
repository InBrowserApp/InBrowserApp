## How do I export a Telegram chat to CSV?

In Telegram Desktop, open the conversation, use the three-dot menu and choose **Export chat history**. Select JSON as the format. You can deselect media if you only need message text. Once the export finishes, open `result.json` here.

If your account export contains multiple conversations in `chats.list`, choose a chat. The preview and download include only that conversation. Open the UTF-8 file in the [CSV editor](/tools/csv-editor/) or [convert CSV to Excel](/tools/csv-to-xlsx-converter/).

## What does each row contain?

One message can contain plain text and formatted fragments. For example, `["Meet at ", {"type":"bold","text":"10"}]` becomes `Meet at 10` in a single cell. The CSV keeps line breaks and visible link text. It omits styling and never downloads linked files.

Each row includes the chat and message IDs, original date, sender, message text and any reply ID or media path. Service events record the actor and action. A photo without a caption may have a path but no text. Dates stay as exported without time zone conversion.

## Why are some records skipped?

Entries without a message ID or date, or with an unrecognized message type, are skipped. The spreadsheet excludes the account address book, but names, IDs and file paths can still identify people. [Redact sensitive columns](/tools/csv-column-redactor/) before sharing. Values that could run as spreadsheet formulas get a leading apostrophe.
