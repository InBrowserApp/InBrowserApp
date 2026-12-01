import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "json",
  icon: "route",
  tags: ["xml", "xpath", "xpath 1.0", "query", "selector", "tester"],
  relatedGroups: ["json-xml"],
  relatedTools: [
    "xml-schema-validator",
    "xml-to-json-converter",
    "jsonpath-tester",
  ],
})
