## Find duplicate contacts in a VCF file

Export your address book as a vCard file from your contacts app. Choose the UTF-8 `.vcf` file above to check it locally. To compare two exports, first combine them with the [VCF Merger](../vcf-merger/). Turn off removal of identical cards there if you want to review every copy.

Each group shows a phone number or email address found on at least two different cards. Compare the names, organizations and contact details. For example, two versions of a contact might share an email while only one has a mobile number. Exclude the older card only after checking that it has no information you still need.

## Which details count as a match?

- Email addresses are compared without regard to case. Dots and plus tags are kept.
- Phone numbers need at least seven digits. Spaces, parentheses, periods and hyphens are ignored. For example, `+1 (202) 555-0142` matches `+12025550142`. A leading plus sign matters. Country codes are never inferred. Numbers with extensions or extra dialing instructions are skipped.
- Secondary email addresses and phone numbers are checked too. A name alone does not create a match.

A family can share a landline, and several colleagues may use one inbox. Keep both cards in these cases. A card can appear in more than one group. Its number is its position in the original file, and its exclusion applies everywhere.

## What happens to the original contacts?

All contacts start out included. The download contains every card you keep, including contacts without matches, in the original order. Photos and custom fields stay with their cards. Details from excluded cards are not merged into other records. Keep a backup and check the new file before importing it. Importing into an address book that still contains the originals may create new duplicates.

For a spreadsheet overview of the primary fields, use the [vCard and CSV Converter](../vcard-csv-converter/).
