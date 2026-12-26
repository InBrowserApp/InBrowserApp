## Export photo metadata to a spreadsheet

Choose several original photos or drop them together. Review the table, decide whether to include GPS coordinates and download the UTF-8 CSV. Each file gets its own row in selection order, even when two files have the same name. In Excel or another spreadsheet, filter by camera model or sort by capture date to organize a shoot.

## Reading camera settings in the CSV

The date taken comes from the EXIF `DateTimeOriginal` tag. A camera time of `2025:04:12 16:30:00` is written as `2025-04-12 16:30:00` without changing time zones. File modification dates are never substituted.

Exposure time is in seconds, so a shutter speed of 1/250 s becomes `0.004`. A photo taken at f/2.8 with a 50 mm lens has an F-number of `2.8` and a focal length of `50`. Camera make, model, lens, ISO and file size in bytes are separate columns.

## Why are some cells blank?

A readable image can lack some or all selected tags. Screenshots and messaging apps often omit EXIF data. An unreadable file may be damaged or in an unsupported format. Both remain in the CSV so you can check the list against the originals. Use the [EXIF viewer](../exif-viewer/) for a detailed look at one file.

Coordinates are excluded by default. Enable them only if you want to share the recorded locations. The CSV uses decimal degrees, with negative values for south and west. Check filenames and capture times before sharing too. To remove metadata from the photos themselves, use the [image metadata cleaner](../image-metadata-cleaner/).
