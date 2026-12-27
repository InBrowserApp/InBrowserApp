## How to export Android text messages to a spreadsheet

Choose the **message XML** created by SyncTech’s SMS Backup & Restore. If the backup is zipped, extract the XML first. Call logs, phone databases and screenshots use other formats. This tool reads a local UTF-8 XML file up to 64 MiB and 100,000 messages.

Check the preview and download the CSV. Import it as UTF-8 with a comma separator. Set phone number and timestamp columns to **text** to keep leading zeros, plus signs and long numbers. You can also open it in the [CSV Editor](/tools/csv-editor/).

## What does each row contain?

The converter follows the [SyncTech XML field definitions](https://www.synctech.com.au/sms-backup-restore/fields-in-xml-backup-files/). Each SMS or MMS becomes one row in file order. Repeated messages are kept.

- `date_ms` is the original timestamp in milliseconds. For example, `1704067200000` becomes `2024-01-01T00:00:00.000Z` in `date_utc`.
- `kind` distinguishes SMS from MMS. `box` uses the Android mailbox code, including 1 for received, 2 for sent and 3 for drafts. `read` uses 1 for read and 0 for unread.
- `address` and `contact_name` come from the backup. Names may be missing. For group MMS, use the separate sender and recipient columns. Contact names may not match addresses by position.

## Why can an MMS have no text?

The converter joins plain text parts with line breaks. A photo-only MMS still gets a row with an empty body. Media and presentation data are excluded. For large backups, create a smaller backup without media or select fewer conversations.

Processing stays in this browser. A protective apostrophe is added to cells that might be interpreted as spreadsheet formulas. Keep the original XML for restoration and protect the downloaded CSV like the original messages.
