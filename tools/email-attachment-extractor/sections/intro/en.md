## Extract saved email attachments

Open an EML, EMLX or MSG email to see its embedded files. Download an individual attachment or select several files and create a ZIP. Everything stays in your browser; there is no upload and no remote content is loaded.

## Choose the files you need

Ordinary attachments, inline message resources and attached emails have distinct labels. Inline resources start unselected, but you can include them. Empty attachments remain valid empty files. Adjusted download names avoid unsafe names and collisions, while original names remain visible.

Attached RFC 822 emails are downloaded as EML files. Attached Outlook messages are saved as standalone MSG files. Attachments are downloaded as files; their contents are not previewed or executed by this tool.

## Export attachments from an MBOX archive

Open an `.mbox` file from a Gmail Google Takeout download, Thunderbird, or Apple Mail. If the download is a ZIP, extract the MBOX first. The tool reads the whole mailbox and puts each message’s attached files in its own folder in the ZIP. Folder names include the message's position and subject so that files with the same name in different messages stay distinct.

The ZIP includes ordinary attachments and attached emails. Inline resources such as signature images stay with the original message. The result shows how many emails were skipped because they could not be read completely. To check individual messages first, open the archive in the [MBOX Viewer](../mbox-viewer/).

## Supported emails and limits

Use a complete, unencrypted email with its attachments embedded. Detached Apple Mail resources, externally linked files, incomplete messages and unreadable attachments cannot be extracted. An unreadable email body does not prevent extraction when its attachments can be read. Sender identity, delivery and digital signatures are not verified.

Browser memory and supported formats determine what can be processed; there is no fixed file-size or attachment-count quota. To read the message, use the [Email Viewer](/tools/email-viewer/). To save the message body instead, use the [Email to HTML / Text Converter](/tools/email-content-export/).
