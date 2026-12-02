## How to check digital signatures in a PDF

Choose a PDF you received, such as a contract, invoice, or report. The check starts automatically and shows a result for each embedded digital signature or document timestamp. The PDF stays in your browser. Use **Try a signed PDF** to see how a certificate-based signature looks in the results.

## Understand the integrity result

**Signed content intact** means the cryptographic signature matches the current PDF. **Changes after signing** means an earlier signed version matches and the file contains data added later. Another signer, a form update, or additional validation information can create a later version. Review the results for each signature in a document signed several times.

**Signature does not match** means the signed bytes or signature data failed the integrity check. A separate result identifies an unsupported signature or missing verification data. If you see **No digital signatures found**, the PDF can still contain the visible image of a signature or a blank field for signing.

## Read the signing certificate and fingerprint

Open **Signature details** to see the certificate holder, issuer, validity dates, and SHA-256 fingerprint when available. A certificate is included in the signed file. To establish who owns it or whether it has been revoked, compare it with a certificate from a source you trust and follow your organization's certificate checks. A signing time recorded in the PDF can come from the signer's clock.

## Which PDF signature formats can I check?

The tool checks detached CMS or PKCS#7 signatures, PAdES signatures using `ETSI.CAdES.detached`, and RFC 3161 document timestamps. A document timestamp binds a PDF version to a time recorded by a timestamp service. Certificate trust and revocation require separate verification.
