## Which Discord messages can I export?

Your [Discord data package](https://support.discord.com/hc/en-us/articles/360004957991-Your-Discord-Data-Package) contains messages **you sent** in direct messages, group chats and server channels. Request your messages under User Settings → Data & Privacy in Discord. The archive omits other people's replies and messages you deleted, so it cannot reconstruct a conversation.

## Combine channels or export just one

Open the ZIP to combine the channel folders. Only the message JSON files are read. For one channel, extract its `messages.json` and open that file instead. Older packages with `messages.csv` already contain CSV files and are outside the scope of this converter.

Choose a ZIP of up to 512 MiB. The converter accepts up to 32 MiB per message file, 512 MiB of message files in total and 500,000 records. For a larger archive, extract one channel first.

Each row keeps the original timestamp, message ID, text and attachment links. For example, a message in `Messages/c123456789012345678/messages.json` gets `123456789012345678` in the `channel_id` column. A standalone JSON file has no folder information, so that column stays blank. Attachment links can expire. The CSV includes the links without downloading any files.

## Keep long IDs intact in Excel

Use **Data → From Text/CSV** and set both ID columns to **Text** before loading. Opening a CSV directly can round IDs longer than 15 digits. The UTF-8 file uses commas and quotes to keep line breaks inside a message. A leading apostrophe protects cells that could be interpreted as formulas.

Filter by channel in the [CSV editor](../csv-editor/). Before sharing an extract, check message text for private details and [remove sensitive columns](../csv-column-redactor/) such as attachment links.
