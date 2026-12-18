## Calculate a missing check digit

Choose the format of the finished number. Paste one identifier per line, including any leading zeros. For example, select **GTIN-13 (EAN-13) / GLN** and enter `400638133393`. The calculator adds `1` to give `4006381333931`. Enter the full number to check its final digit instead.

A 12-digit number can be a complete UPC-A or the first 12 digits of an EAN-13. The selected format determines which operation to perform. For a list of mixed formats, check each format separately.

## Which GS1 format should I choose?

- **GTIN-8 (EAN-8)** uses 7 digits plus a check digit. A compressed UPC-E code follows different rules.
- **GTIN-12 (UPC-A)** uses 11 digits plus a check digit.
- **GTIN-13 (EAN-13)** and **GLN** use 12 digits plus a check digit. A GLN identifies a party or location.
- **GTIN-14** uses 13 digits plus a check digit and often identifies a case of products.
- **SSCC** uses 17 digits plus a check digit to identify a logistics unit such as a pallet. Leave out the application identifier `(00)`.

## How the GS1 check digit works

Starting at the rightmost digit **before** the check digit, multiply alternately by 3 and 1, then add the products. For `400638133393`, the sum is 89. Adding 1 reaches 90, the next multiple of ten. If the sum already ends in zero, the check digit is 0.

A mismatch can come from any position. Compare the entire number with the source before changing it. A correct checksum does not prove that GS1 issued the number or that it belongs to a particular company.

When pasting the results into a spreadsheet, format the destination column as text to preserve leading zeros and long numbers. Use the [Barcode Generator](/tools/barcode-generator/) to draw a barcode or the [GS1 Barcode Parser](/tools/gs1-barcode-parser/) to separate fields from a scan.
