## Turn a Claude export into Markdown notes

In the Claude web or desktop app, go to **Settings → Privacy → Export data**. Follow the link in your email to download the ZIP, then open it here. If you already unpacked it, choose `conversations.json`. Your chat history stays in your browser.

If you only received `manifest.json`, use the links inside it to download your data while signed in to Claude. Open each conversation ZIP separately. Extract each set of notes into its own folder to avoid overwriting files with matching names.

Search by conversation title and select a match. Copy the Markdown into a note, or save the conversation as a `.md` file. Download all as ZIP saves every readable conversation, even when a search is active. Extract the notes into an Obsidian vault or a folder you can search offline.

## What ends up in each file?

A chat named **Trip plan** becomes a note headed `# Trip plan`. Your question appears under `## You` and the answer under `## Claude`. Each filename starts with a number so two chats with the same name stay separate. Line breaks, lists and fenced code blocks remain in the text.

Messages follow the order in `chat_messages`. The converter uses text blocks from `content` or the older `text` field, without repeating both. It does not reconstruct branches. Attachments, thinking blocks and tool calls are excluded. Conversations without readable messages are skipped. Keep separate copies of the files you uploaded to Claude. Neither the data export nor the Markdown notes include those originals.

## Privacy and file limits

The uncompressed `conversations.json` file can contain up to 10,000 conversations and be up to 64 MiB in size.

The preview shows Markdown source and does not load linked images. Review private details and external links before sharing a note or rendering it elsewhere. For OpenAI exports, use [ChatGPT to Markdown](../chatgpt-to-markdown/). To check the formatting of a note, open the [Markdown previewer](../markdown-previewer/).
