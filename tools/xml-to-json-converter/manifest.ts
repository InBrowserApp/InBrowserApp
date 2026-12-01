import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "json",
  icon: "file-json-2",
  tags: ["code", "xml", "json", "converter"],
  relatedGroups: ["json-xml"],
  relatedTools: [
    "json-to-xml-converter",
    "xml-schema-validator",
    "json-formatter",
  ],
})
