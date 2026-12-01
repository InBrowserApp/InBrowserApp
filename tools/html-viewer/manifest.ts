import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  icon: "file-text",
  tags: ["html", "htm", "xhtml", "document", "report", "viewer"],
  relatedGroups: ["html-document"],
  relatedTools: ["html-to-pdf-converter"],
})
