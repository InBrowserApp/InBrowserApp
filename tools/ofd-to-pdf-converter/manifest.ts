import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  secondaryCategories: ["pdf"],
  icon: "file-text",
  tags: ["ofd", "pdf", "document", "converter", "invoice"],
  relatedGroups: ["ofd-document"],
  relatedTools: ["ofd-viewer"],
})
