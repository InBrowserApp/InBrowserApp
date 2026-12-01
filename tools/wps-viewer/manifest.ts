import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  icon: "file-text",
  tags: ["wps", "wpt", "wps writer", "document", "template", "viewer"],
  relatedGroups: ["wps-document"],
  relatedTools: ["wps-to-pdf-converter"],
})
