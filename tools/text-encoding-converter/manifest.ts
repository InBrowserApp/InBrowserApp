import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "text",
  relatedGroups: ["text-encoding"],
  relatedTools: ["base64-encoder-decoder", "unicode-normalizer"],
  icon: "binary",
  tags: [
    "text",
    "encoding",
    "utf-8",
    "gbk",
    "gb18030",
    "big5",
    "bom",
    "charset",
    "mojibake",
    "line-endings",
  ],
})
