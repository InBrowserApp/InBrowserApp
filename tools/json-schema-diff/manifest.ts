import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "json",
  icon: "file-diff",
  tags: ["json", "schema", "diff", "compare", "api", "required", "enum"],
  relatedGroups: ["json-schema", "json-inspection"],
  relatedTools: [
    "json-schema-validator",
    "json-diff-path",
    "json-schema-example-generator",
  ],
})
