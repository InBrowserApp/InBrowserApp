## Combine ICS calendar files

Add one or more `.ics` files from Google Calendar, Apple Calendar, Outlook, or another calendar app. Check the entry count for each file, then download one merged ICS. If an app exported a ZIP archive, extract it before selecting the calendar files inside. Try the example to see how a newer event replaces a copy from an older export.

## How duplicate events and updates are handled

The merger matches an event by its calendar identifier (UID) and, for a recurring event, the identifier of the edited occurrence. The copy with the highest revision number is kept. When revisions match, the newer modification or timestamp wins. An exact tie keeps the first copy in file order. Events with the same title can stay separate, and an edited occurrence stays separate from its repeating series.

## Keep calendar dates and times intact

The new calendar retains all-day dates, repeating rules, edited occurrences, reminders, and embedded time-zone definitions used by the saved entries. If two retained entries depend on conflicting definitions for the same time zone, remove a conflicting file before downloading. This keeps the merger from changing an event’s local time.

## Import the merged calendar

Use **Settings → Import & export** in Google Calendar or **File → Import** in Apple Calendar. To check the merged schedule first, open it in the [ICS Calendar File Viewer](../ics-calendar-viewer/). The merger creates a file on your device and leaves the source calendars unchanged.
