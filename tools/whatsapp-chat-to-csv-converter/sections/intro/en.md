## Export a WhatsApp chat to Excel or Google Sheets

Open the conversation in WhatsApp. On Android, tap the three dots, then **More → Export chat**. On iPhone, tap the contact or group name and choose **Export Chat**. Choose **Without media** for a smaller file. Save the TXT or ZIP export and open it here. See [WhatsApp’s export instructions](https://faq.whatsapp.com/1180414079177245/) for details.

Check the preview and download the CSV. In Excel, use **Data → From Text/CSV** and select UTF-8 and a comma delimiter. In Google Sheets, import the CSV as a file. Import the sender and message columns as text to preserve phone numbers and leading zeros.

## What each row contains

The CSV uses four fixed headers. A message from Alex at 09:30 on 14 May 2026 produces these values.

```text
Date,Time,Sender,Message
2026-05-14,09:30,Alex,Hi!
```

Times stay in the export’s local time. The date order selector appears only when the file leaves the order of day and month unclear. For example, `04/05/2026` could mean 4 May or 5 April. If the selector appears, choose the order used by the phone before downloading. Check the first rows against the original chat.

Line breaks within a message stay in one cell. System notices without a sender leave that cell blank. Text that could start a spreadsheet formula gets a leading apostrophe. Use the [CSV editor](../csv-editor/) to inspect the rows or [redact columns](../csv-column-redactor/) before sharing.

## Which files can I convert?

Use one exported conversation at a time. A ZIP can include media, but the converter only reads the chat text. Attachment references remain text. It cannot open encrypted backups or recover deleted messages. Unusual timestamp formats and pasted message headers can affect how lines are grouped.

Conversion runs in your browser. The downloaded file can contain private messages and phone numbers. To search the conversation or print an excerpt instead, open the [WhatsApp chat viewer](../whatsapp-chat-viewer/).
