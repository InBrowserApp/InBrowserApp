import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "web",
  icon: "binary",
  tags: [
    "base16",
    "hex",
    "hexadecimal",
    "decode",
    "decoder",
    "binary",
    "text",
    "file",
  ],
  relatedGroups: ["base16-encoding"],
  relatedTools: ["base16-encoder", "base64-encoder-decoder"],
})
