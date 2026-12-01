import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "json",
  icon: "file-check",
  tags: ["xml", "xsd", "xml schema", "validator", "validation", "developer"],
  relatedGroups: ["json-xml"],
  relatedTools: [
    "xpath-tester",
    "xml-to-json-converter",
    "json-schema-validator",
  ],
})
