import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  secondaryCategories: ["pdf"],
  icon: "file-text",
  tags: ["hwp", "hwpx", "hangul", "hancom", "pdf", "document", "converter"],
  relatedGroups: ["hwp"],
  relatedTools: ["hwp-text-extractor", "hwp-to-image-converter", "hwp-viewer"],
})
