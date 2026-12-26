import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  secondaryCategories: ["spreadsheet"],
  icon: "camera",
  relatedGroups: ["image-metadata"],
  relatedTools: [
    "exif-viewer",
    "photo-gps-map",
    "image-metadata-cleaner",
    "csv-editor",
  ],
  tags: [
    "EXIF to CSV",
    "photo metadata",
    "EXIF export",
    "batch EXIF extractor",
    "camera settings",
    "photo inventory",
    "GPS coordinates",
    "Excel",
  ],
})
