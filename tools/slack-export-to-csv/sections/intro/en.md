## Combine Slack channels into one spreadsheet

Open a Slack workspace export ZIP to combine daily JSON files such as `general/2024-01-01.json`. The folder identifies the conversation. A direct message folder may show an ID. Only conversations included in your export are available.

You can also select daily JSON files together. Include `users.json` or `org_users.json` from the same workspace to look up sender names. Without the folder, the channel column uses the message’s channel ID if present and otherwise stays blank. Without a matching profile, check the sender ID.

## Find replies in a thread

Each row represents a message. Filter by channel and compare a reply’s `thread_ts` with the parent’s `ts`. For example, a reply with `thread_ts` of `1704067200.000100` belongs to the message with that timestamp in the same channel. Import both columns as text in Excel to keep every digit. The readable time column uses UTC.

The CSV keeps exported text, including Slack mention codes, and file names when present. Bot posts and file shares are included. Administrative events, edit and deletion records, unsupported subtypes and malformed entries are counted as omitted. Rich layouts and reactions are not reconstructed. Rows follow file order. Overlapping files can repeat messages.

## Before sharing the CSV

The conversion runs locally. Links and attachments are not opened. The UTF-8 CSV adds an apostrophe before possible spreadsheet formulas. Review message text for private details and use the [CSV column redactor](../csv-column-redactor/) to remove identifiers. For other JSON structures, try the [JSON to CSV converter](../json-to-csv-converter/).
