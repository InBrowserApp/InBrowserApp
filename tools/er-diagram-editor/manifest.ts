import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "diagram",
  secondaryCategories: ["developer"],
  icon: "database",
  tags: [
    "erd",
    "er diagram",
    "entity relationship",
    "database schema",
    "data model",
    "foreign key",
  ],
  relatedTools: [
    "mermaid-previewer",
    "graphql-schema-explorer",
    "sqlite-viewer",
  ],
})
