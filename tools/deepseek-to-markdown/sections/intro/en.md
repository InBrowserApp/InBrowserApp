## How to convert a DeepSeek export to Markdown

Open the ZIP from your DeepSeek data export. You can also open one JSON file at a time. In newer archives, choose a conversation inside `chat_sessions`. The file `chat_session_index.json` lists chats but lacks the messages. For older exports, choose `conversations.json`.

Search by title and select a conversation to preview its Markdown as plain text. Copy it or save a single **.md** file. The ZIP button downloads **all readable conversations**, even when a search is active. Numbered filenames keep notes with identical titles separate.

## Which replies appear in a note?

A note starts with the conversation title, then headings for your questions and DeepSeek’s replies. Lists and code fences in the original text are preserved. Thinking blocks, web search results, tool calls and attachments are left out.

If you asked for two versions of a travel plan, only the branch selected in the export is included. The converter follows parent links from `current_message_id` or `current_node`. Without a selection, it accepts a single unambiguous path. It skips ambiguous or broken chains and conversations without readable text. Keep your original archive for alternate replies and files.

## Limits and privacy

Processing stays in your browser. Each JSON file can be up to 64 MiB, with 256 MiB of JSON and 10,000 conversations in total. If the ZIP contains another archive, use the [archive viewer](../archive-viewer/) to find the chat files.

The preview does not load remote images or links. Review sensitive text and external references before sharing a note or opening it in another app. For a printable copy, use the [Markdown to PDF converter](../markdown-to-pdf-converter/).
