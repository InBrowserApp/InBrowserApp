import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "text",
  icon: "layout-grid",
  relatedGroups: ["chinese-text-tools"],
  relatedTools: ["chinese-to-pinyin", "chinese-text-converter"],
  tags: [
    "chinese handwriting",
    "worksheet",
    "tian zi ge",
    "hanzi",
    "pinyin",
    "mandarin",
    "printable",
    "田字格",
    "字帖",
    "拼音",
  ],
})
