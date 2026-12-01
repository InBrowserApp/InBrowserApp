import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "braces",
  tags: ["code", "openapi", "typescript", "schema", "converter", "api"],
  relatedGroups: ["typescript-generation"],
  relatedTools: ["json-to-typescript-zod", "prettier-code-formatter"],
})
