## How to split a VCF file into individual contacts

A phone or email app can export an entire address book as one VCF file. If another app imports only the first person, split the export before importing it. Choose the file, leave **Contacts per file** at 1 and select **Split VCF**. Download a numbered file for a specific contact or extract the ZIP to get all the files.

## Create smaller batches for import

Set the number of contacts per file to match the destination app's import limit. With **105 contacts** and a group size of **50**, the files contain contacts 1–50, 51–100 and 101–105 in the original order. File numbers refer to the order in the export, which can differ from the order in your contacts app.

## What happens to photos and phone numbers?

The splitter keeps complete vCard records, including multiple phone numbers, embedded photos and custom fields. It preserves repeated contacts. To remove identical copies or recombine files, use the [VCF Merger](/tools/vcf-merger/). To review contact details in a spreadsheet, use the [vCard to CSV converter](/tools/vcard-csv-converter/).

The file must contain complete vCards with a version of 2.1, 3.0 or 4.0. Each card starts with `BEGIN:VCARD` and ends with `END:VCARD`. If the export ends partway through a card, export the address book again. Processing stays in your browser. The downloaded files contain personal data, so share only the cards you intend to send.
