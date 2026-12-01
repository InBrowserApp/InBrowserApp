import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  icon: "file-text",
  tags: ["mhtml", "mht", "archive", "webpage", "document", "viewer"],
  relatedGroups: ["mhtml-document"],
  relatedTools: ["mhtml-to-html-converter", "mhtml-to-pdf-converter"],
})
