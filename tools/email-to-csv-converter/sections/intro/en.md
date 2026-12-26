## How to turn saved emails into a spreadsheet

Select or drop EML, Apple Mail EMLX or Outlook MSG files together. Each readable message becomes one row, in selection order. Review the preview, then download the full UTF-8 CSV for Excel or Google Sheets. Skipped files are listed separately. Choosing new files replaces the current batch.

## What does each row contain?

For example, an email saved as **quote.eml** with the subject **Revised quote** and two PDF attachments gives you one row with an attachment count of **2**. The file name helps you find the original. The table also includes the date, sender, recipients, Cc and available attachment names. Inline images can count as attachments. A note flags potentially incomplete messages.

Dates retain the message’s own format when available. Missing fields stay blank. Sort by sender or filter the subject to find related messages. To review the original content, open the file in the [Email Viewer](/tools/email-viewer/).

## What stays out of the CSV?

The export omits Bcc, message bodies and attachment contents. Addresses and subjects can still be sensitive, so review the CSV before sharing. Formula-like cells receive a leading apostrophe to reduce the risk of spreadsheet execution. To save the actual files, use the [Email Attachment Extractor](/tools/email-attachment-extractor/).
