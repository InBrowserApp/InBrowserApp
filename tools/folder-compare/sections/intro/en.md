## How to compare two folders online

Choose the older backup or delivery as the **Baseline folder** and the newer version as the **Current folder**. Select **Compare folders** to check files in both folders and their subfolders. The comparison runs in your browser and keeps your files on your device.

## Read and export the differences

**Added** files exist only in the current folder. **Removed** files exist only in the baseline. **Modified** files have the same relative path but different contents. For example, an updated `reports/budget.xlsx` is marked as modified, even if its size stayed the same.

Filter by change type to review a shorter list. **Download all changes as CSV** includes every change with its relative path and status, even while a filter is active. Open the report in a spreadsheet or attach it to a delivery checklist.

## What the comparison checks

Paths are case-sensitive and relative to the selected folders, so the top-level folder names can differ. Files with matching paths are compared byte for byte. Timestamps and empty subfolders have no effect on the result. A renamed or moved file appears as a removal at the old path and an addition at the new path. Choose folders that contain files. The comparison covers the files made available by your browser’s folder picker. Some browsers skip symbolic links.
