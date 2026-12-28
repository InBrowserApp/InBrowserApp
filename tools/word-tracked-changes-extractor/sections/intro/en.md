## Export tracked changes from Word to Excel

Choose a Word `.docx` file that still contains revisions. Search for a reviewer, a phrase or a change type. **Copy list** copies the matching edits as plain text. **Download CSV** saves every match, including rows you have not expanded. Open the CSV in Excel to sort by author or date. Your document stays on this device and remains unchanged.

For example, suppose a reviewer replaces **30 days** with **45 days** in a contract. Word can store that as a deletion of “30 days” and an insertion of “45 days”. Search for **days** to see both entries together. A move can also produce two entries, one at each location.

## How to read the revision list

Each row represents a tracked text fragment. Word can split one edit across several fragments. The author and date appear as stored and may be blank. The document part is the internal file name, such as `word/document.xml`. Paragraphs are counted from one within each part, including table cells and empty paragraphs. These numbers are independent of page and list numbering.

The extractor reads text in the main document, headers, footers, footnotes and endnotes. Formatting, structural changes such as a deleted table row, and comments are outside its scope. An empty list does not prove that the file has no revisions. For written feedback, use the [Word Comment Extractor](/tools/word-comment-extractor/).

## Can I recover accepted changes?

Once you accept or reject a change and save the document, Word usually removes its revision record. If you have both drafts, [compare the Word documents](/tools/compare-word-documents/) to see how the wording differs. To prepare a separate copy for sharing, review the options in [Word Document Cleaner](/tools/word-document-cleaner/).

CSV fields that could trigger spreadsheet formulas may include a protective apostrophe. The export can contain deleted text and reviewer names. Check it before sharing.
