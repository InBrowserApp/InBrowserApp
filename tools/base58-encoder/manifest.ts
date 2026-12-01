import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "crypto",
  icon: "binary",
  tags: [
    "base58",
    "encoder",
    "encoding",
    "bitcoin",
    "ripple",
    "text",
    "file",
    "crypto",
  ],
  relatedGroups: ["base58-encoding"],
  relatedTools: ["base58-decoder", "base64-encoder-decoder"],
})
