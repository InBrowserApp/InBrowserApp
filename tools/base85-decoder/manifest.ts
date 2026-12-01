import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "web",
  icon: "binary",
  tags: [
    "base85",
    "ascii85",
    "z85",
    "decode",
    "decoder",
    "binary",
    "text",
    "file",
    "web",
  ],
  relatedGroups: ["base85-encoding"],
  relatedTools: ["base85-encoder", "base64-encoder-decoder"],
})
