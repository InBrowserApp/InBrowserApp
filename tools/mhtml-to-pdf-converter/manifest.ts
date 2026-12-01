import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  secondaryCategories: ["pdf"],
  icon: "file-text",
  tags: ["mhtml", "mht", "pdf", "web archive", "document", "converter"],
  relatedGroups: ["mhtml-document"],
  relatedTools: ["mhtml-viewer", "mhtml-to-html-converter"],
})
