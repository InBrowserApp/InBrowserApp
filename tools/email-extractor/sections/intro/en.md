## How to extract email addresses from text

Paste the recipient line of a message, meeting notes or cells from a spreadsheet. The list updates as you type. Names, angle brackets and surrounding punctuation are left out. Copy the addresses or download a plain text file with one address per line.

For example, `Ana <Ana@example.org>, sam+team@events.example.com, Ana@EXAMPLE.ORG` contains three matches. With **Remove duplicates** on, the list contains two addresses in their original order.

- `Ana@example.org`
- `sam+team@events.example.com`

## Which addresses count as duplicates?

Domain names ignore case, so the first spelling of `Ana@example.org` is kept. The part before the @ sign can be case-sensitive. The extractor keeps `Ana@example.org`, `ana@example.org` and `Ana+work@example.org` separate. It does not apply provider-specific rules for dots or plus tags. Turn off duplicate removal to keep every occurrence.

## What does the extractor recognize?

It looks for common ASCII email addresses with a dotted domain, including subdomains and plus tags. Quoted local parts, non-ASCII addresses and obfuscated forms like `name [at] example.com` are outside its scope. Review the list before using it, especially when the source includes code or URLs.

The text stays in your browser. The tool does not open links or contact mail servers. Finding an address does not prove that the mailbox exists. Use the [Email Validator](/tools/email-validator/) to inspect the syntax of one address.
