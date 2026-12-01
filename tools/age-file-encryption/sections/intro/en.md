## Encrypt a file in the age format

Open **Encrypt** and choose a file. Select **Passphrase** to protect it with a passphrase you can remember, or use **Recipient public keys** to encrypt it for someone with an age key. Enter one recipient per line or choose a recipient file. Each listed recipient can decrypt the resulting `.age` file with their own secret key. After encryption, choose **Download file**.

## Decrypt an age file in your browser

Open **Decrypt** and choose a binary or ASCII-armored age file. Enter the original passphrase, or choose **Secret key** and enter the key or select its identity file. The browser checks the encrypted file before making the result available. The decrypted filename is suggested based on the selected filename, since age stores the file contents.

## Use the same files with the age command line

The tool supports native `age1` and hybrid `age1pq1` public keys and their corresponding secret keys. For example, `age -p -o report.pdf.age report.pdf` creates a passphrase-encrypted file, and `age -d -i key.txt -o report.pdf report.pdf.age` opens a recipient-encrypted file. Passphrase files that use a work factor above 18 require the age CLI. The browser processes the file and credentials locally.
