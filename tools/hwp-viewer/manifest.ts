import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  icon: "file-text",
  tags: ["hwp", "hwpx", "hangul", "hancom", "viewer", "document", "offline"],
  relatedGroups: ["hwp"],
  relatedTools: [
    "hwp-text-extractor",
    "hwp-to-image-converter",
    "hwp-to-pdf-converter",
  ],
})
