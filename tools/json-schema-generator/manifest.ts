import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "json",
  icon: "braces",
  tags: ["json", "schema", "generator", "developer"],
  relatedGroups: ["json-schema"],
  relatedTools: ["json-schema-validator", "json-to-typescript-zod"],
})
