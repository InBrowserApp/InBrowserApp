## Copy the original email headers

Open the message source and copy the full headers, or open a saved EML file. In Gmail, choose **Show original** from the message’s More menu. Outlook provides the internet headers in its message details. The analyzer uses the header section of the message and processes it locally in your browser. See the instructions for [Gmail](https://support.google.com/mail/answer/29436?hl=en) and [Outlook](https://support.microsoft.com/en-us/outlook/view-internet-message-headers-in-outlook).

## Read the SMTP delivery path

Mail servers add a `Received` header at the top as they accept a message. The timeline reverses those fields so the oldest recorded hop appears first. Each hop shows the sending and receiving servers, protocol when present, and recorded time in UTC. Open **Received header** to compare the parsed details with the original field. See [RFC 5321](https://www.rfc-editor.org/rfc/rfc5321.html#section-4.4) and [RFC 5322](https://www.rfc-editor.org/rfc/rfc5322.html).

## Interpret delays between hops

The delay is the difference between two adjacent recorded times. In the example, the sending relay and the receiving relay log the message 42 seconds apart. Missing timestamps leave gaps. If a timestamp precedes the previous hop, check for differences between server clocks. The headers describe the route recorded in this copy of the message. Use your mail provider’s logs to confirm where a delay occurred or whether a message reached an inbox.
