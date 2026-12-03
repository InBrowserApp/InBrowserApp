## Convert an Outlook PST folder to MBOX

Choose or drop an Outlook Data File (`.pst`), select a mail folder such as Inbox or Sent Items, and click **Export to MBOX**. Download the resulting `.mbox` file when it is ready. Each MBOX contains the messages directly in the selected folder. To migrate a subfolder, select it and repeat the export. You can start with a small folder and check it in your new mail app before moving the rest.

If you still need a PST, open classic Outlook for Windows and choose **File → Open & Export → Import/Export → Export to a file → Outlook Data File (.pst)**. Choose the folder to back up. Include subfolders if you want to export them individually later. If you already have a PST backup, open it directly here.

## Import the MBOX into Apple Mail or Thunderbird

- **Apple Mail on Mac:** In Mail, choose **File → Import Mailboxes**, select **Files in mbox format**, then select the downloaded file. Find the imported messages under **Import** in the sidebar and move them to the mailbox you want.
- **Thunderbird:** Install the [ImportExportTools NG add-on](https://addons.thunderbird.net/en-US/thunderbird/addon/importexporttools-ng/). Under **Local Folders**, right-click the destination folder, open the add-on’s menu and choose the option to import an MBOX file.

You can also open the result in the [MBOX Viewer](../mbox-viewer/) to check the messages before importing. If you need individual email files, use the [MBOX to EML Converter](../mbox-to-eml-converter/).

## What the mail export keeps

MBOX stores multiple messages in a single file. The converter rebuilds each email from the PST, including saved dates where available, readable plain text and HTML, and file attachments saved with the message. Contacts, calendar entries and tasks stay in the PST. Outlook categories and rules stay with Outlook. Saved timestamps are written in UTC. Embedded Outlook items and messages saved only with an RTF body may be incomplete. If the converter reports missing content, compare the affected folder with the original before relying on the export as a backup.

The browser reads the PST and creates the MBOX on your device. You can convert an existing archive without signing in or installing Outlook. For a large archive, start with one smaller mail folder. If you have an OST cache, export a PST from Outlook first.
