## Export Google Tasks to Excel or Google Sheets

In [Google Takeout](https://takeout.google.com/), deselect all products, select Google Tasks and create an export. Download and unpack the archive, then open `Tasks.json` from the Tasks folder here. Check the preview and download the CSV. The conversion runs in your browser without access to your Google account.

## How lists and subtasks become rows

Each task gets its own row in file order. For example, if “Book a room” is a subtask of “Plan a workshop”, both appear in the spreadsheet. The subtask has “Plan a workshop” in the `Parent task` column. Parent IDs are matched within the same list. If the parent is missing or its ID is ambiguous, the title stays blank and the parent ID is still exported.

The CSV uses English headers and preserves status codes such as `needsAction` and `completed`. It includes completed tasks and keeps deleted or hidden entries when present. Filter the `Deleted` and `Hidden` columns to exclude them. Entries without a title, notes or ID are skipped.

## Due dates and scheduled time

A deadline and a planned start can differ. The CSV keeps `Due` separate from `Scheduled start`, using the current start if marked or the first available start otherwise. Date strings keep their original time zones. The file is a snapshot and does not recreate recurring reminders.

Import the CSV as UTF-8 and set ID and date columns to text to avoid automatic changes. Potential formulas get a leading apostrophe. Review private notes in the [CSV editor](/tools/csv-editor/) before sharing, or [convert the CSV to XLSX](/tools/csv-to-xlsx-converter/) for an Excel workbook.
