## Organize photos by the date they were taken

Select JPEG, HEIC, PNG or TIFF photos from one or more cameras. Choose a date format, check the proposed filenames and download the ZIP. Extract it into a new folder and sort by filename to see your photos in capture order. Your original files stay in place.

For example, a photo named `IMG_4081.JPG` taken on 5 March 2024 at 14:07:09 becomes `2024-03-05_14-07-09.JPG`. Keep the original name to get `2024-03-05_14-07-09_IMG_4081.JPG`. If several shots would have the same name, the tool adds `_002`, `_003` and so on in selection order. Long names may be shortened and unsafe characters replaced for extraction.

## Why some photos are skipped

The tool reads the EXIF `DateTimeOriginal` tag as recorded by the camera, without converting time zones. Check that the camera clocks agree before combining collections. A file’s modification date can change when you copy or edit it, so it is never used as a substitute.

Screenshots, edited images and photos from messaging apps often lack a complete capture time. Check a file in the [EXIF viewer](/tools/exif-viewer/) or use the [batch file renamer](/tools/batch-file-renamer/) to number files without dates.

The ZIP contains the original file contents, including any location data. Use the [image metadata cleaner](/tools/image-metadata-cleaner/) on the renamed copies before sharing if you want to remove that information.
