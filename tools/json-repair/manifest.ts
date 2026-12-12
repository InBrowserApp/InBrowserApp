import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "json",
  icon: "braces",
  tags: [
    "json",
    "repair",
    "fix invalid json",
    "trailing comma",
    "missing quotes",
    "json syntax",
    "jsonrepair",
  ],
  relatedGroups: ["json-inspection"],
  relatedTools: ["json-formatter", "json-schema-validator", "json-diff-path"],
})
