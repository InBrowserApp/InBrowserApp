import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "json",
  icon: "braces",
  tags: [
    "JSON to Kotlin",
    "Kotlin data class",
    "kotlinx.serialization",
    "SerialName",
    "Android",
    "API response",
    "Kotlin model generator",
  ],
  relatedTools: [
    "json-to-java",
    "json-to-typescript-zod",
    "json-to-csharp",
    "json-schema-generator",
  ],
})
