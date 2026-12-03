## Convert a batch of EML files to MBOX

An EML file stores one email. A MBOX file holds a mailbox of messages, so you can move a set of exported emails together. Choose or drop your `.eml` files, select **Convert to MBOX**, and download one `.mbox` file. The conversion runs in your browser.

## What the archive contains

The tool keeps the message headers, body, and MIME attachments of each readable email in the selected order. It uses the mboxrd format, which quotes lines in message bodies that might look like separators between emails. If any files are unreadable, the result lists the skipped filenames so you can account for every email before importing.

## Import the MBOX file

In Apple Mail, choose **File → Import Mailboxes**, then choose **Files in mbox format**. In Thunderbird, the [ImportExportTools NG](https://addons.thunderbird.net/en-US/thunderbird/addon/importexporttools-ng/) add-on can import MBOX files into local folders. Compare the imported message count with the count in the download panel.
