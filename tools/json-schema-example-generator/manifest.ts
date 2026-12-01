import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "json",
  icon: "file-json-2",
  tags: [
    "json schema",
    "sample json",
    "example data",
    "mock data",
    "test fixtures",
    "generator",
  ],
  relatedGroups: ["json-schema"],
  relatedTools: [
    "json-schema-validator",
    "json-schema-generator",
    "json-formatter",
  ],
})
