import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  secondaryCategories: ["text"],
  icon: "file-text",
  tags: [
    "hwp",
    "hwpx",
    "hangul",
    "hancom",
    "txt",
    "text",
    "extractor",
    "copy",
    "unicode",
  ],
  relatedGroups: ["hwp"],
  relatedTools: [
    "hwp-viewer",
    "hwp-to-pdf-converter",
    "hwp-to-image-converter",
    "image-to-text-converter",
  ],
})
