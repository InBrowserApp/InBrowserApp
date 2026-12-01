## How to split a file into parts

Choose one file under **Split file** and set the maximum part size. A 250 MiB file split at 100 MiB produces two 100 MiB parts and one 50 MiB part. Download the parts individually, or use **Download parts as ZIP** to save them together. Extract the ZIP to get the separate pieces for transfer.

## How to join numbered file parts

Open **Join parts** and select all pieces of one file. The tool reads part numbers from filenames and puts the pieces in numeric order. It supports names such as `backup.bin.part001-of-003` and plain numbered suffixes such as `backup.bin.001`. When the set is ready, select **Download joined file** to get `backup.bin` back.

## Check that all parts are present

Keep each generated filename with its number and total. In a set of three, `backup.bin.part001-of-003` and `backup.bin.part002-of-003` tell the tool that part 3 is missing. The names of plain `.001` parts give their order. When joining that format, select the complete set, including the final part. Splitting and joining work with raw bytes and run on your device.
