## Export a mailbox to a spreadsheet

Choose one MBOX file to create a searchable index of your mail. The preview shows up to ten messages. Download the CSV to filter the entire mailbox by sender or find every reply with a particular subject. Each recognized message gets its own row in file order, even when several belong to the same conversation.

- **Gmail:** Extract the Google Takeout archive and choose a `.mbox` file in the Mail folder.
- **Thunderbird:** For an MBOX folder, select the file named, for example, `Inbox`. The matching `Inbox.msf` is only an index.
- **Apple Mail:** Open the exported `.mbox` folder and choose the file named `mbox`.

## What the CSV contains

The five column names stay the same across languages. `Date` keeps the header text and its time zone. `From` and `To` contain names and addresses. `Subject` contains the decoded subject, and `Message-ID` can help identify copies of the same email. Missing values stay blank. For example, a message sent to two people has both recipients in one cell.

Import the file as UTF-8 with a comma separator. Choose text columns to preserve dates as written. An apostrophe protects text that could be read as a spreadsheet formula. The CSV can still reveal private addresses and subjects.

If the count looks low, compare it with individual messages in your mail app. Damaged message separators can hide a message. The converter reads up to 64 KiB of headers per message.

Bodies and attachments are excluded. To read the full email, use the [MBOX Viewer](../mbox-viewer/). For separate EML, EMLX or MSG files, use the [Email to CSV Converter](../email-to-csv-converter/).
