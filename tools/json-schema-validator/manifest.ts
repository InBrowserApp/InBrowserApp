import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "json",
  icon: "braces",
  tags: ["json", "schema", "validator", "developer", "api"],
  relatedGroups: ["json-inspection", "json-schema"],
  relatedTools: [
    "json-schema-example-generator",
    "json-schema-generator",
    "json-formatter",
  ],
})
