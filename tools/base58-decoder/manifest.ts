import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "web",
  icon: "binary",
  tags: [
    "base58",
    "decode",
    "decoder",
    "decoding",
    "text",
    "file",
    "converter",
    "binary",
    "web",
  ],
  relatedGroups: ["base58-encoding"],
  relatedTools: ["base58-encoder", "base64-encoder-decoder"],
})
