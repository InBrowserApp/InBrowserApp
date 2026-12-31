## Make a birthday calendar from your contacts

Export your address book as a **vCard (.vcf)** file. Open it here and review the birthdays in calendar order. Uncheck anyone you want to leave out, then download the ICS file. Each selected contact creates one annual all-day event that leaves your calendar free.

For example, a contact named Alex with a birthday on March 5 creates an event on March 5 every year. The calendar uses the contact’s display name and the month and day. It leaves out the original birth year, age, phone numbers, email addresses and notes.

## Which birthdays are recognized?

The converter reads the first **BDAY** field on each contact. Supported dates include `1990-03-05`, `19900305` and dates without a year such as `--0305` or `--03-05`. A missing display name falls back to the given and family names. Contacts without a name or a usable birthday are skipped. Duplicate cards stay separate.

The series starts in the current calendar year. February 29 starts in the next applicable leap year and repeats only in leap years. The tool does not move it to February 28 or March 1.

## Import birthdays into your calendar

Import the downloaded file into Google Calendar, Apple Calendar or Outlook. A separate birthday calendar makes it easier to replace the list later. Importing twice can create duplicates. Notifications depend on your calendar settings.

This is a snapshot. Later changes to contacts do not update the calendar. You can inspect the file in the [ICS calendar viewer](../ics-calendar-viewer/) or [merge VCF files](../vcf-merger/) before converting.
