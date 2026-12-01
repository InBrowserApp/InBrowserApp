import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "web",
  icon: "binary",
  tags: ["base32", "decode", "decoder", "binary", "text", "file", "rfc4648"],
  relatedGroups: ["base32-encoding"],
  relatedTools: ["base32-encoder", "base64-encoder-decoder"],
})
