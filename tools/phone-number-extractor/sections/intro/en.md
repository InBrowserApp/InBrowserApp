## How to extract phone numbers from text

Paste contact details, meeting notes or email signatures into **Source text**. By default, the extractor looks for international numbers starting with `+`. To include national numbers, choose the country or region they belong to. International numbers with a calling code still work when you select a region.

For example, choose the United Kingdom to recognize `020 7946 0958`. It becomes `+442079460958`, the same result as `+44 20 7946 0958`. If your list contains national numbers from several countries, process each group separately or add the correct international calling codes first.

## Which numbers are kept?

Results follow the source order. Spaces, parentheses and hyphens are removed. With **Remove duplicates** enabled, only the first occurrence of each normalized number is listed. Recognized extensions stay separate. For example, `+1 202-555-0148 ext. 23` becomes `+12025550148 ext. 23`.

Use one number per line or separate entries with commas, semicolons or tabs. Mark extensions explicitly with `ext.` or `x`. Short codes and unusual formats may be missed. Some IDs can resemble phone numbers. A match does not confirm that a line is active or identify its owner.

## Copy or save the list

Review the results before copying or downloading the list as a UTF-8 text file. When pasting into a spreadsheet, format the destination column as text first to keep the leading `+`. Processing stays in your browser. Paste up to 50,000 characters at a time.

For email addresses in the same text, use the [Email Extractor](../email-extractor/). To hide personal details before sharing a document, use the [Sensitive Text Redactor](../text-redactor/).
