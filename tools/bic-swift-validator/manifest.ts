import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "finance",
  relatedGroups: ["bank-identifiers"],
  icon: "file-text",
  tags: ["bic", "swift", "validator", "bank", "finance"],
})
