## How to verify a file checksum

Choose the installer, ISO image, archive, or backup you want to check. Copy its checksum from the publisher’s release page or checksum file, paste it into **Published checksum**, and select **Verify checksum**. The tool detects the algorithm and compares the checksum against the bytes of your file. It reads the file on your device without uploading it.

## Which checksum formats can I paste?

The verifier accepts hexadecimal MD5, SHA-1, SHA-256, SHA-384, and SHA-512 values in uppercase or lowercase. You can also paste a line such as `SHA256 (release.zip) = …` or the digest and filename from `sha256sum`. If you paste a list such as `SHA256SUMS`, the tool looks for the entry for the selected filename. If you renamed the download, paste its original line on its own.

## Verify a folder against SHA256SUMS

Select **Multiple files** and choose the folder containing your downloads. Open the publisher’s UTF-8 checksum file or paste the list, then select **Verify files**. You can also select individual files if the list contains only filenames. Processing stays in your browser.

For example, if the list contains `images/disk.iso` and `docs/guide.pdf`, choose the folder that contains both `images` and `docs`. Paths are case-sensitive and use forward slashes. A leading `./` is optional. Files with the same name in different folders are checked separately. Blank lines and comments starting with `#` are ignored.

The report lists one result per path and algorithm. A missing entry means no selected file matched the path. An unreadable file could not be checked. Files outside the list are counted and skipped, including the checksum file itself if you selected it. Use **Show issues only** to review differences or **Download CSV report** for all listed checksums and calculated values.

## What does a checksum match mean?

A match confirms that the file produces the same digest as the reference you entered. For download verification, get the reference from the publisher and prefer SHA-256 or stronger when available. MD5 and SHA-1 are useful for checking older files against existing records. If the publisher signs its checksums, verify that signature to establish where the reference came from. [Ubuntu’s download verification guide](https://ubuntu.com/tutorials/how-to-verify-ubuntu) shows how the signature and checksum checks work together.

## Why don’t my checksums match?

Make sure the reference is for the same release, operating system, and architecture. Compare the file as downloaded, before extracting or editing it. If you have the correct reference, download the file again from the publisher and repeat the check. A repeated mismatch means the downloaded bytes still differ from the reference.
