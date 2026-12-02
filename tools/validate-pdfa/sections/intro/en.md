## How to validate a PDF/A file

Choose or drop a PDF to start the conformance check. **Automatic** follows the PDF/A declaration detected in the file and uses **PDF/A-2b** when it finds none. If your archive, filing system, or submission portal specifies a profile, select it under **Validate against**. The tool checks your original document locally with veraPDF.

## What does a PDF/A conformance check verify?

PDF/A is the ISO 19005 family of PDF standards for long-term preservation. The rules depend on the profile and cover details such as embedded fonts, color management, metadata, encryption, and permitted attachments. The result gives the declaration detected in the PDF and the profile used for validation. A PDF/A label in the file is a claim, and the conformance check tests that claim against the rules.

## Read the results and download a report

A conforming result means the file passed the rules that veraPDF could check for the selected profile. If there are failures, start with the listed ISO clauses. Expand a rule to see examples of the checks that failed and where veraPDF found them. One rule can fail in many places, such as across several pages or fonts. Open any parser messages to see problems encountered while reading the file. Download the JSON report to keep the profile, counts, and available diagnostic details with your records.

## Which PDF/A profiles can I validate?

You can check **PDF/A-1a and 1b**, **PDF/A-2a, 2b, and 2u**, **PDF/A-3a, 3b, and 3u**, and **PDF/A-4, 4e, and 4f**. Use the exact profile your recipient accepts. If you generate a new archive copy with the related PDF/A converter, validate that copy before submitting it.
