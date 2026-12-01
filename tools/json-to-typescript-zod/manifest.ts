import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "json",
  icon: "braces",
  tags: ["json", "typescript", "zod", "api", "type", "schema", "validation"],
  relatedGroups: ["typescript-generation"],
  relatedTools: ["openapi-to-typescript-converter", "json-schema-generator"],
})
