import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "web",
  icon: "binary",
  tags: [
    "base85",
    "ascii85",
    "z85",
    "encoder",
    "encoding",
    "text",
    "file",
    "binary",
    "web",
  ],
  relatedGroups: ["base85-encoding"],
  relatedTools: ["base85-decoder", "base64-encoder-decoder"],
})
