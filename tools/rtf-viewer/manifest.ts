import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  icon: "file-text",
  tags: ["rtf", "rich-text", "viewer", "reader", "document", "offline"],
  relatedGroups: ["rtf"],
  relatedTools: ["rtf-to-pdf-converter"],
})
