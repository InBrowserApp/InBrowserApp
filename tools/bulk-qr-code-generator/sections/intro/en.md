## Generate QR codes from a list or spreadsheet

Paste one link, ticket number or asset ID per line. In Excel or Google Sheets, copy two columns together to name the files. Put the name in the first column and the content to scan in the second. Leave out the header row. The tab between the two cells separates the name from the value.

For example, a row with `Desk 7` and `https://example.org/7` produces `001-Desk 7.png` as the first PNG file. Scanning it returns only the URL. A single column of values produces numbered files such as `001.png`. Numbering keeps repeated names distinct. Blank lines are skipped and unsafe filename characters are replaced.

## Should I choose PNG or SVG?

PNG images are 768 × 768 pixels and work well in documents and slides. Choose SVG to resize codes for print without blurring the edges. Keep the white border around each code. For a printable sheet with captions, use the [Bulk Barcode & QR Code Label Maker](/tools/bulk-barcode-label-generator/).

## Check the codes before sharing

These are static QR codes. The browser encodes the supplied text directly without opening links or creating redirects. Changing the encoded address requires generating a new image. Anyone with the image can read the value.

Each batch supports up to 500 rows to limit memory use. Use one line per value without tabs. With error correction level M, the byte limit is 2,331 per code. Non-ASCII characters can use several UTF-8 bytes each. Shorter values make less dense codes. Test a few images at their final size with the [QR Code Reader](/tools/qr-code-reader/) before printing the whole batch.
