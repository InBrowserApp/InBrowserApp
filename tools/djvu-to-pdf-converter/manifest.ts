import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "ebook",
  secondaryCategories: ["pdf"],
  icon: "scan-text",
  tags: ["djvu", "djv", "pdf", "converter", "scanned", "searchable", "book"],
  relatedGroups: ["djvu"],
  relatedTools: ["djvu-viewer"],
})
