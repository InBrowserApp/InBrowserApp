## How many characters fit in one SMS?

Paste a draft to see the encoding and estimated number of SMS segments. A phone may display several segments as one message, while your provider may charge for each segment.

| Encoding         | One SMS | Each segment of a longer SMS |
| ---------------- | ------: | ---------------------------: |
| GSM-7            |     160 |                          153 |
| Unicode (UTF-16) |      70 |                           67 |

The limits are in encoded units. A longer message needs a header in every segment so the phone can put the pieces back together. For example, 161 plain English letters take two segments, leaving 145 units in the second.

## Why an emoji or a curly quote can change the count

Most English letters, digits and spaces use one GSM-7 unit. Extension characters such as `€`, `^`, `{` and `}` use two. A message with 159 copies of `A` followed by `€` needs two segments.

One character outside GSM-7 switches the entire draft to Unicode. For example, replacing the straight apostrophe in an 80-character English message with `’` can turn one segment into two. Each Chinese character in `你好` uses one UTF-16 unit. The emoji 🙂 uses two, and a joined emoji can use more.

Select a listed character to find its first occurrence. The counter lists up to six distinct examples. For hidden spaces, try the [Unicode Invisible Character Checker](/tools/unicode-invisible-character-checker/).

## What the estimate includes

The counter keeps two-unit characters together and counts each line break in the editor once. The character count uses Unicode code points. The segment calculation uses the default GSM alphabet or UTF-16 units. Providers may handle joined emoji differently, replace punctuation, append opt-out text or use different headers. Check the final message with your provider before a bulk send.
