import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "json",
  icon: "braces",
  tags: [
    "JSON to Java",
    "POJO",
    "Java classes",
    "Jackson",
    "JsonProperty",
    "Java model generator",
    "API response",
    "DTO",
  ],
  relatedTools: [
    "json-to-csharp",
    "json-to-typescript-zod",
    "json-to-go-struct",
    "json-schema-generator",
  ],
})
