## How to add a date stamp to photos

Choose one or more still JPEG, PNG or WebP photos. The preview uses each photo’s original capture date when available. Choose a corner, text size and color, then decide whether to include the time. Switch between photos to check that the stamp leaves faces and important details visible.

Download the selected photo or get the whole batch as a ZIP. For example, if a trip spans three days, keep each photo’s camera date and apply the same style to all the pictures. For scans from a single event, enter one date and apply it to the batch.

## Where does the date come from?

The tool reads the EXIF field `DateTimeOriginal`. A camera reading of `2024:06:15 18:30:12` can appear as **2024-06-15 18:30**. The time stays on the camera’s clock, even when your browser is in a different time zone. If the camera clock was wrong, edit the date or time before exporting.

Messaging apps and screenshots often leave out the capture date. The file modification date can simply be the day you copied it, so the tool leaves missing dates blank. Use the [EXIF viewer](/tools/exif-viewer/) to inspect the original metadata.

## What changes in the downloaded copy?

The stamp becomes part of the image pixels. The original stays unchanged. The copy keeps the displayed dimensions and orientation. JPEG photos are re-encoded as JPEG, which may slightly reduce quality. PNG and WebP inputs produce PNG copies with transparency preserved. Original metadata is not copied. For a name, copyright notice or logo, use the [image watermark tool](/tools/image-watermark/).
