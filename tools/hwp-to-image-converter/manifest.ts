import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  secondaryCategories: ["image"],
  icon: "file-image",
  tags: [
    "hwp",
    "hwpx",
    "hangul",
    "hancom",
    "image",
    "png",
    "jpg",
    "jpeg",
    "webp",
    "zip",
  ],
  relatedGroups: ["hwp"],
  relatedTools: ["hwp-text-extractor", "hwp-viewer", "hwp-to-pdf-converter"],
})
