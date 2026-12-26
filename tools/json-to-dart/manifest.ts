import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "json",
  icon: "braces",
  tags: [
    "JSON to Dart",
    "Flutter",
    "Dart model",
    "fromJson",
    "toJson",
    "null safety",
    "API response",
  ],
  relatedTools: [
    "json-to-kotlin",
    "json-to-java",
    "json-to-typescript-zod",
    "json-schema-generator",
  ],
})
