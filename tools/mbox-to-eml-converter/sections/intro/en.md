## Convert an MBOX mailbox to EML

Choose or drop a mailbox to split it into one `.eml` file per message. Download the ZIP and extract it to get the individual emails. Each EML keeps the message headers, body, and embedded attachments together. Files are numbered in mailbox order and include the subject when one is available.

MBOX stores many messages in one archive. EML stores one message in each file, which makes it easier to open, share, or file individual emails. Applications such as Thunderbird, Apple Mail, and Outlook can open EML files.

## Find the right file to convert

- **Gmail / Google Takeout:** Unzip your Takeout download and look for the `.mbox` file in the Mail folder.
- **Thunderbird:** Choose the mailbox file, which may have no extension. The matching `.msf` file is an index.
- **Apple Mail:** Open the exported `.mbox` folder and choose the file named `mbox` inside it.

Use the [MBOX Viewer](../mbox-viewer/) to search and read a mailbox before converting it. Use the [Email Viewer](../email-viewer/) to open a converted EML file.

## Where the conversion happens

The browser reads the mailbox and creates the ZIP on your device. There is no upload. For a large archive, work with smaller mailbox exports if the browser runs out of memory.
