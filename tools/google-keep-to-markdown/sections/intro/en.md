## Export Google Keep notes with Google Takeout

In Google Takeout, deselect all products, select Keep and request a ZIP export. Download the archive and open it here. You can also select individual JSON files from the extracted Keep folder. The ZIP is the best choice when your notes contain images or voice recordings.

Search by title to check a note, then copy the Markdown or download one `.md` file. Download the ZIP for the entire batch. A search only changes the preview. The files are processed locally in your browser.

## What the Markdown contains

Each note gets a numbered filename so that two notes with the same title stay separate. The title becomes a heading. A checked item becomes `- [x] Pack` and an unchecked item becomes `- [ ] Pack`. The checklist keeps the order in the JSON export. Labels, available dates in UTC and pinned or archived status appear in the YAML front matter.

Archived notes are included. Trashed notes and unreadable records are skipped. The converter uses plain text and checklist data. Rich formatting, reminders, collaborators and sharing permissions do not transfer.

## Move the files into Obsidian

Extract the downloaded ZIP into a folder in your vault. Keep the `media` folder beside the Markdown files so relative links work. Supported images and audio recordings must be in the same archive folder as their note. A standalone JSON file contains references to attachments, not their contents.

Check the counts before deleting any originals. If attachments are missing, look for them in the other parts of your Takeout export. You can use the [Markdown Local Link Checker](../markdown-local-link-checker/) after reorganizing folders or the [Markdown Previewer](../markdown-previewer/) to inspect a note.
