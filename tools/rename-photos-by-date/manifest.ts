import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "image",
  icon: "camera",
  relatedGroups: ["image-metadata"],
  relatedTools: [
    "batch-file-renamer",
    "exif-viewer",
    "exif-to-csv-converter",
    "photo-date-stamp",
    "image-metadata-cleaner",
  ],
  tags: [
    "rename photos",
    "date taken",
    "EXIF renamer",
    "photo organizer",
    "DateTimeOriginal",
    "bulk rename",
    "timestamp",
    "ZIP",
  ],
})
