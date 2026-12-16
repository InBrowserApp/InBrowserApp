import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "text",
  relatedGroups: ["text-encoding"],
  relatedTools: [
    "number-base-converter",
    "base64-encoder-decoder",
    "base16-encoder",
  ],
  icon: "binary",
  tags: [
    "text to binary",
    "binary to text",
    "binary translator",
    "ASCII",
    "UTF-8",
    "Unicode",
    "binary code",
    "bits",
    "bytes",
  ],
})
