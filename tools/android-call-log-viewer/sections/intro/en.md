## How to view an Android call history backup

In **SMS Backup & Restore** by SyncTech, include call logs when making a backup. Copy the call log XML file to this device and open it here. If you have a ZIP archive, extract it first. Choose a UTF-8 XML file up to 32 MiB with at most 100000 calls. For the separate message file, use [SMS Backup to CSV](/tools/sms-backup-to-csv-converter/).

## Find missed calls or total time on the phone

Calls appear newest first. Search by contact name or phone number and select a call type. For example, choose missed calls to check unanswered calls from one number. Declined and blocked calls are separate. A hidden number may be blank or appear as a negative code in an older backup.

The count and total duration cover all matches, including repeated entries. Durations are hours, minutes and seconds. Two outgoing calls lasting 90 and 45 seconds add up to `00:02:15`. The total uses recorded durations, not your carrier’s billing rules. Times are shown in UTC, so the date may differ from the date on your phone.

## Export call logs to a spreadsheet

Download the filtered list as a UTF-8 CSV. Each row includes the UTC timestamp, original Unix time in milliseconds, number, contact name, call type and code, duration in seconds and caller ID presentation code when present. SIM identifiers and post-dial digits are omitted. See [SyncTech’s XML field definitions](https://www.synctech.com.au/sms-backup-restore/fields-in-xml-backup-files/) for the source fields.

Import phone numbers as text to keep leading zeros. An apostrophe protects cells that could be read as formulas, including numbers starting with a plus sign. Processing stays in this browser. Keep the downloaded file private or [redact sensitive columns](/tools/csv-column-redactor/) before sharing.
