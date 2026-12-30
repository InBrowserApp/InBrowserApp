## How to export Instagram messages to CSV

In Accounts Center, open **Your information and permissions** and request an export to your device for the Instagram profile you need. Select messages, check the date range and choose **JSON**. An HTML download cannot be converted here.

Open the ZIP or extract it and select the numbered files for a conversation together. Look for a path such as `messages/inbox/alex_123/message_1.json`. Include `message_2.json` and later parts if present. Avoid overlapping exports because duplicate messages are kept.

## What does each row contain?

One message becomes one row. For example, `timestamp_ms` of `1704067200000` becomes `2024-01-01T00:00:00.000Z`. Sort the UTC column to read in time order. Filter by conversation or source file to separate chats with the same title.

A photo can have an empty message and a path in the media column. Shared links and media paths stay as text. Keep the original archive for the files themselves. Records without a usable sender or timestamp are counted separately. The converter cannot restore deleted messages.

## Check the preview before sharing

Some exports store UTF-8 bytes as Latin-1 characters. If you see `cafÃ©` instead of `café`, enable text repair. Leave it off to preserve the original strings. The UTF-8 CSV quotes fields and adds an apostrophe before potential spreadsheet formulas.

The conversion runs locally. Remove private details with the [CSV column redactor](../csv-column-redactor/) before sharing. To compare accounts you follow, use the [Instagram followers checker](../instagram-followers-checker/).
