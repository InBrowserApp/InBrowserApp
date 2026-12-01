## Check a PEM certificate chain

Open a PEM certificate bundle such as `fullchain.pem`, or paste the certificate blocks. Put your leaf certificate first, followed by the intermediate CA certificates in issuer order. You can include a root certificate as the last block if you have it. Select **Check chain** to see each certificate’s issuer, validity dates in UTC, and the result of checking its signature.

## Find a missing or mismatched issuer

Each certificate is checked against the next certificate in the bundle. If the issuer name differs, check the order and look for a missing intermediate. If the names match but signature verification fails, you may have an issuer with the same name and a different key. The analyzer also checks the issuer’s CA basic constraint, certificate-signing key usage when present, and path length limit.

TLS servers usually send the leaf and intermediates. If the last certificate’s issuer is outside the bundle, check whether the missing certificate is an intermediate your server needs to send or a root your clients already trust. A valid self-signature describes the supplied certificate. Trust in that certificate comes from the client’s configured trust anchors.

## Interpret validity and trust

The validity period is compared with your device’s current time. These checks help diagnose the contents of the PEM bundle. The client’s trust store, hostname and certificate purpose, revocation information, and additional path policies affect whether a specific application accepts the chain. The bundle stays in your browser. See [RFC 5280](https://www.rfc-editor.org/rfc/rfc5280.html) for certificate profiles and [OpenSSL verify](https://docs.openssl.org/master/man1/openssl-verify/) for checks with an explicit trust store.
