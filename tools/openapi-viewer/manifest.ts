import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "book-open",
  tags: [
    "openapi",
    "swagger",
    "api",
    "documentation",
    "viewer",
    "yaml",
    "json",
  ],
  relatedGroups: ["openapi"],
  relatedTools: ["openapi-to-typescript-converter", "json-schema-validator"],
})
