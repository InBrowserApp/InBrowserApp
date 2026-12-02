## How to fill a Word template from CSV

In a Word document, type a placeholder such as `{{Name}}` where a value goes. In your CSV, use `Name` as the column header and enter each recipient’s value on a separate row. Choose the **Word template** and **CSV data**, then select **Generate Word files** and **Download ZIP**.

For example, put `Congratulations, {{Name}}!` in a certificate template. A CSV with `Name` as its header and rows for `Alex` and `Mina` creates two Word files with the corresponding names filled in. The files are numbered in CSV row order.

## Prepare your template and data

Save the template as an unencrypted DOCX. Text placeholders can go in paragraphs, tables, headers, and footers. The inserted text takes the formatting of each placeholder, so you can style the fields in Word first.

Use the first CSV row for unique column names. Match the case of each placeholder, including spaces inside names such as `{{First name}}`. Extra columns can stay in the CSV. Empty cells fill with blank text. Save spreadsheets as UTF-8 CSV to keep accented and non-Latin characters. Text values such as `00123` keep their leading zeroes.

## Open and check the filled Word files

Unzip the batch and check a generated DOCX before sending the rest. Your template, data, and generated files stay in your browser. The [Microsoft Word Viewer](../microsoft-word-viewer/) can open a result, and [Compare Word Documents](../compare-word-documents/) can check wording between two files.
