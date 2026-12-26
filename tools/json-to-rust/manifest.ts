import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "json",
  icon: "braces",
  tags: [
    "JSON to Rust",
    "Serde",
    "Rust struct generator",
    "serde_json",
    "Deserialize",
    "Serialize",
    "API response",
    "Rust types",
  ],
  relatedTools: [
    "json-to-go-struct",
    "json-to-typescript-zod",
    "json-schema-generator",
    "json-formatter",
  ],
})
