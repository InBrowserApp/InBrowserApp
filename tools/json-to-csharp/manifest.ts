import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "json",
  icon: "braces",
  tags: [
    "JSON to C# Classes",
    "JSON to C#",
    "System.Text.Json",
    ".NET",
    "JsonPropertyName",
    "C# model generator",
    "API response",
  ],
  relatedTools: [
    "json-schema-generator",
    "json-to-typescript-zod",
    "json-to-go-struct",
    "json-to-pydantic",
  ],
})
