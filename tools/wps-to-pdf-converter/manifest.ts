import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  secondaryCategories: ["pdf"],
  icon: "file-text",
  tags: ["wps", "wpt", "wps writer", "pdf", "document", "converter"],
  relatedGroups: ["wps-document"],
  relatedTools: ["wps-viewer"],
})
