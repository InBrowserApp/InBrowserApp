## How to convert ChatGPT history to Markdown

Request a data export from ChatGPT under **Settings → Data Controls → Export Data**. Download the archive from the email when it is ready. Open the ZIP here or extract it and select `conversations.json`. If the export is split into files such as `conversations-000.json` and `conversations-001.json`, select the JSON files together.

Search by title to find a conversation. Copy its Markdown or save a single **.md** file. The ZIP download includes **all readable conversations** in the files you opened, even when a search is active. Each note has a number in its filename so two chats with the same title stay separate.

## What the notes contain

Each note starts with the conversation title, followed by headings for your messages and ChatGPT’s replies. Markdown lists, links and fenced code blocks in the message text are preserved. The preview displays plain text so links and embedded images do not load here. Review sensitive content and external links before opening a note in another app or sharing it.

Editing a question or regenerating an answer can create multiple branches. For example, if you requested two versions of an itinerary, the note follows the branch selected at export time. It does not combine the two versions. If the active message is missing, the converter accepts a single unambiguous path. Broken chains, ambiguous chats and conversations without visible text are counted as skipped.

## Limits of the export

The converter reads user and assistant text. It omits hidden messages, tool calls, attachments and image data. Some ChatGPT citation markers may remain as text. Keep the original archive if you need the files or alternate replies.

Each JSON file may be up to 64 MiB, with 256 MiB of conversation JSON and 10,000 conversations per batch. For a ZIP containing another ZIP, use the [archive viewer](../archive-viewer/) to locate the conversation files first. To print a saved note, open it in the [Markdown to PDF converter](../markdown-to-pdf-converter/).
