## How to create an email link

Enter a recipient such as `hello@example.com`. Add a subject or a plain-text message if you want to start a draft for the sender. Separate multiple addresses with commas. You can also leave the recipient blank to make a reusable template.

- **Mailto link** goes in the URL field of a website editor, a button or a signature. For example, `mailto:hello@example.com?subject=Order%20status` fills in the recipient and the subject “Order status”.
- **HTML code** goes in a page’s HTML source. Choose the visible link text, such as “Ask about an order”. The text does not appear in the email.

## Spaces, special characters and line breaks

In a mailto URL, a space becomes `%20`, a plus sign becomes `%2B` and a line break becomes `%0D%0A`. Enter the original text once. For example, `A & B` becomes `A%20%26%20B`. The HTML version uses `&amp;` between fields so the browser reads the correct URL. Use the [URL Component Encoder and Decoder](/tools/url-component-encoder-decoder/) to inspect a single encoded value.

## What happens when someone opens the link?

A configured email app can open an editable draft. The sender reviews it and chooses whether to send it. Some apps ignore Cc or Bcc, shorten long drafts or require a default mail handler. Keep messages short and test the finished link on your intended devices. Attachments cannot be added through a standard mailto link.

Every field is visible in the link, even Bcc. Keep private addresses and confidential details out of public links. This tool accepts common ASCII email addresses without display names. The [Email Validator](/tools/email-validator/) can check the structure of an address, but it cannot confirm that a mailbox exists.
