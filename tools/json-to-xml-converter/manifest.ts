import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "json",
  icon: "file-json-2",
  tags: ["code", "json", "xml", "converter"],
  relatedGroups: ["json-xml"],
  relatedTools: ["xml-to-json-converter", "json-formatter"],
})
