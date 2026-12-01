## How to find duplicate files in a folder

Select **Choose folder** to scan a folder and its subfolders. Try it on a downloads folder, exported photos, or an old backup. The report groups files with identical contents and shows the path to every copy. Use **Copy paths** to save the list for each group while you review the files in your file manager. The scan runs in your browser and leaves the files on your device.

## How are file duplicates detected?

Files with the same size are candidates. The tool reads each candidate in chunks and compares its SHA-256 checksum with the other candidates of that size. For example, `Downloads/photos/beach.jpg` and `Downloads/backup/beach-copy.jpg` appear in the same group if they contain the same bytes. A resized photo, an edited document, or a file that only shares the same name can have different contents.

## What does the size of extra copies mean?

The tool counts the files you could remove if you kept one copy from each group. A group with three copies of a 4 MiB file has two extra copies totaling 8 MiB. Groups with the largest extra copies come first. Choose which path to keep based on where you use the file. Any moves or deletions happen in your file manager.
