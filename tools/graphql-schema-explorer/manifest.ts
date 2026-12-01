import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "network",
  tags: [
    "graphql",
    "schema",
    "sdl",
    "introspection",
    "viewer",
    "explorer",
    "api",
  ],
  relatedGroups: ["graphql"],
  relatedTools: [
    "openapi-viewer",
    "json-schema-validator",
    "prettier-code-formatter",
  ],
})
