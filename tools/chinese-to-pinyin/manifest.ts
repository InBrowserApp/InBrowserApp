import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "text",
  relatedGroups: ["chinese-text-tools"],
  relatedTools: ["chinese-text-converter", "chinese-text-formatter"],
  icon: "languages",
  tags: [
    "chinese",
    "hanzi",
    "mandarin",
    "pinyin",
    "pronunciation",
    "romanization",
    "transliteration",
    "汉字",
    "中文转拼音",
    "漢字",
    "中文轉拼音",
    "拼音",
  ],
})
