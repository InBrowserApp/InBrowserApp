import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  icon: "file-text",
  tags: ["mhtml", "mht", "html", "archive", "document", "converter"],
  relatedGroups: ["mhtml-document"],
  relatedTools: ["mhtml-viewer", "mhtml-to-pdf-converter"],
})
