## How to export a Trello board to CSV

Open the board menu in Trello, choose **Print, export, and share**, then export JSON. Save the file and open it here. Check the preview and download the CSV. If you have a Workspace ZIP, extract the JSON file for one board first.

[Trello’s export guide](https://support.atlassian.com/trello/docs/exporting-data-from-trello/) explains that board members can export JSON. Trello’s built-in CSV export requires a Premium Workspace. This converter reads the file locally without connecting to your account.

## What each row contains

Each row represents one card in file order. For example, a card assigned to Ana and Sam in the Review list stays on one row. The member names share a cell, separated by semicolons. Lists and members are matched by ID. An unmatched ID stays visible. Unnamed labels use their color when available.

The CSV uses English column headings. It includes descriptions, card IDs, links, start and due dates, due date completion and last activity. Dates keep their original time zone. Archived cards are included. Filter `Card archived` and `List archived` separately to exclude archived cards and those in archived lists.

## Before sharing the spreadsheet

Cards without a usable name are skipped. Comments, attachments, custom fields and checklist items are excluded. The CSV is for reporting and cannot restore the board. Text that could be read as a spreadsheet formula gets a leading apostrophe.

Review private descriptions and member names in the [CSV editor](../csv-editor/) or [remove sensitive columns](../csv-column-redactor/) before sharing. To make an Excel workbook, [convert the CSV to XLSX](../csv-to-xlsx-converter/).
