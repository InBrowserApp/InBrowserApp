import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "json",
  icon: "braces",
  tags: [
    "JSON to Swift",
    "Codable",
    "struct",
    "CodingKeys",
    "JSONDecoder",
    "iOS",
    "Xcode",
    "API response",
  ],
  relatedTools: [
    "json-to-kotlin",
    "json-to-dart",
    "json-to-typescript-zod",
    "json-schema-generator",
  ],
})
