## Import spreadsheet questions into Moodle

Use [Aiken format](https://docs.moodle.org/en/Aiken_format) for multiple-choice questions with one correct answer. Paste cells from Excel or Google Sheets, including the header, or open a UTF-8 CSV or TSV file. The questions and answer key stay in this browser.

1. Use the literal header `Question,A,B,C,Answer`. Keep the first and last labels in English. Use 2 to 26 consecutive choice columns starting at `A`.
2. Put one question on each row. Enter the correct letter in `Answer`. Leave unused choices empty at the right, before the answer key.
3. Review the preview and download the TXT file. In the Moodle question bank, choose **Import**, select **Aiken format**, upload the file and check the answers before using the quiz.

## How a row becomes a question

With the header above, `What is 6 × 7?,42,36,,A` leaves C empty. Moodle reads the answer letter against the order in the file, even if choices are shuffled later.

```text
What is 6 × 7?
A) 42
B) 36
ANSWER: A
```

## Fix common import errors

- Separate columns with commas, tabs or semicolons. In comma-separated files, put double quotes around a question containing a comma. Use the [CSV Editor](/tools/csv-editor/) to inspect shifted columns.
- Keep questions and choices on one line. Moodle reads a line starting with `A)` or `B.` as a choice and `ANSWER:` as the key. Reword questions that start that way.
- Record numbers count the header as 1 and skip blank lines. Fix the indicated record to enable export. Use GIFT or Moodle XML for multiple correct answers or feedback.

For two-column study notes, use the [Flashcard Maker](/tools/flashcard-maker/) to practice in your browser.
