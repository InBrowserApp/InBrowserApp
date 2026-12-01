## Generate a DMARC TXT record

Enter the domain you use in your email From addresses, choose a policy, and add any mailboxes that should receive aggregate reports. The generator builds the DNS record as you edit. Copy the name and value separately into a TXT record at your DNS provider. For `example.com`, the full name is `_dmarc.example.com`. If your provider appends the zone name, omit that suffix. For example, the relative name for `_dmarc.news.example.com` in the `example.com` zone is `_dmarc.news`. Update the existing DMARC record if one is already published.

## Choose a DMARC policy

Start with `p=none` when you need to observe which senders pass DMARC. An aggregate report address adds the `rua` tag. For example, this record requests reporting without requesting quarantine or rejection.

```text
v=DMARC1; p=none; rua=mailto:reports@example.com
```

Review your reports and check that legitimate senders pass with aligned SPF or DKIM. `p=quarantine` asks receivers to treat failing mail as suspicious. `p=reject` asks them to refuse it and is generally suited to domains with tightly controlled sending. Use it only once legitimate mail is signed with aligned DKIM. Receivers apply their own delivery policies. Use the advanced settings to set a different policy for subdomains or require an exact domain match for DKIM or SPF alignment.

## Publish and verify the record

Save the TXT record in your DNS provider and look up the full name once the change has propagated. If your provider requires a 255-byte limit per string, split a longer value into multiple quoted strings within the same TXT record. If an aggregate report address is on a different organization’s domain, the receiving domain may need to authorize reports. The generator creates the record in your browser. Publishing, DNS verification, and receiving reports happen through your DNS and email providers. See [RFC 9989 for DMARC policy](https://www.rfc-editor.org/rfc/rfc9989.html) and [RFC 9990 for aggregate reporting](https://www.rfc-editor.org/rfc/rfc9990.html).
