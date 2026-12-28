## How to export Apple Health data to CSV

1. On your iPhone, open Health, tap your profile picture or initials and choose **Export All Health Data**. Save the ZIP file.
2. Unzip the archive and open `export.xml` from the extracted Apple Health folder. Leave `export_cda.xml` and the route files aside.
3. Preview the records. Choose all types or a single type such as `StepCount` or `HeartRate`, then download the CSV. For a large history, keep the tab open while the browser reads the file.

## What does each row contain?

Each top-level `Record` becomes a row with its full HealthKit type, value, unit, start and end dates, creation date, source name and source version when available. Original timestamps retain their time zone offsets. For example, a `HKQuantityTypeIdentifierStepCount` record with value `240` and unit `count` represents 240 steps over the recorded interval. Category values such as sleep stages may be text, with no unit.

The CSV groups rows by type and keeps their original order within each type. It omits nested metadata, workout summaries, activity rings, routes and clinical documents. It does not include the personal profile. Keep the downloaded file private.

## Why can step totals differ from the Health app?

An iPhone and an Apple Watch can record the same walk. This converter preserves both samples without resolving overlaps or prioritizing sources. Filter by source and check the intervals before adding values.

The UTF-8 CSV uses commas and protects cells that resemble spreadsheet formulas with a leading apostrophe. Import date columns as text to retain the original offsets. Use the [CSV editor](/tools/csv-editor/) for small extracts or [convert CSV to Excel](/tools/csv-to-xlsx-converter/) for a workbook.
