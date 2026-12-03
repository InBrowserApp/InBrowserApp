import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "layers",
  tags: [
    "photo",
    "similar",
    "duplicate photos",
    "image compare",
    "resized",
    "recompressed",
  ],
  relatedGroups: ["image-inspection"],
  relatedTools: [
    "duplicate-file-finder",
    "image-comparator",
    "photo-contact-sheet-generator",
  ],
})
