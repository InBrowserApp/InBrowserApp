## How to turn a spreadsheet into an Anki deck

Copy two columns from Excel or Google Sheets and paste them here. The first column becomes the front of each card and the second becomes the back. You can also open a UTF-8 CSV or TSV file. If the first row contains column names, select the option to skip it.

For example, `Capital of Japan?,Tokyo` creates a card that asks for Japan’s capital and reveals Tokyo. In a comma-separated file, wrap a field containing a comma in double quotes, as in `"Paris, France",Europe`. To include a line break inside a field, quote the whole field. Check the preview before downloading.

## Import the .apkg file

Name the deck and download the package. Open it in Anki or choose **File → Import** in Anki Desktop. The package contains one basic card per data row. The front and back are already mapped, so you do not need to choose a separator in Anki.

Each new download creates a separate set of notes. Importing newly generated packages with the same content can create duplicates. This converter handles plain text only. It does not embed media, render HTML or create reverse cards. Keep the input within 256 KiB and 5000 cards.

To choose two columns from a larger table, use the [CSV editor](../csv-editor/). To study immediately in your browser, try the [flashcard maker](../flashcard-maker/).
