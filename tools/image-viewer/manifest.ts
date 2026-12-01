import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "image",
  tags: [
    "image",
    "viewer",
    "tiff",
    "heic",
    "heif",
    "jxl",
    "jpeg2000",
    "ico",
    "animation",
  ],
  relatedGroups: ["image-inspection"],
  relatedTools: ["exif-viewer", "image-comparator"],
})
