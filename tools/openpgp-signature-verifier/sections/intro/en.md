## How to verify a PGP or GPG file signature

Choose the downloaded file, then choose its **Detached signature**. Common signature filenames end in `.asc`, `.sig`, or `.gpg`. Use **Public key** to select the publisher's public key file or paste its ASCII-armored text. Choose **Verify signature**. The browser processes all three inputs locally.

## Find the signature that goes with the file

A detached signature is a separate OpenPGP file, such as `release.tar.gz.asc` next to `release.tar.gz`. Select the same release and platform for both files. For example, the matching GnuPG command is `gpg --verify release.tar.gz.asc release.tar.gz`. Text-mode signatures normalize line endings as part of verification. Use the original download as provided.

## Check the signer and the public key fingerprint

A valid signature matches the file and a supplied public key. Compare the public key fingerprint with one published through a source you trust. If there is no matching public key, obtain the public key used to sign that release. If a signature fails with the expected key, check that both files are the matching download and detached signature.
