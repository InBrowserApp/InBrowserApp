import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "image",
  icon: "camera",
  tags: [
    "photo date stamp",
    "add date to photo",
    "timestamp photos",
    "EXIF",
    "date taken",
    "batch",
    "camera",
    "watermark",
  ],
  relatedTools: [
    "exif-viewer",
    "image-watermark",
    "photo-gps-map",
    "image-metadata-cleaner",
  ],
})
