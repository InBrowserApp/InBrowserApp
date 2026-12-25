import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "json",
  icon: "braces",
  tags: [
    "JSON to Go",
    "JSON to Golang",
    "Go struct generator",
    "JSON tags",
    "encoding/json",
    "Go types",
    "API response",
  ],
  relatedTools: [
    "json-to-typescript-zod",
    "json-schema-generator",
    "json-formatter",
  ],
})
