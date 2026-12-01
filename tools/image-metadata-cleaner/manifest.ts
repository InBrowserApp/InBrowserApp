import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "image",
  tags: [
    "image",
    "metadata",
    "exif",
    "privacy",
    "xmp",
    "iptc",
    "icc",
    "cleaner",
    "strip",
  ],
  relatedGroups: ["image-metadata", "image-privacy"],
  relatedTools: ["exif-viewer", "image-redactor"],
})
