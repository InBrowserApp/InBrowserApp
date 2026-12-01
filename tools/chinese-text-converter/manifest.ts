import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "text",
  relatedGroups: ["chinese-text-tools"],
  relatedTools: ["chinese-text-formatter", "chinese-to-pinyin"],
  icon: "languages",
  tags: [
    "Chinese",
    "simplified",
    "traditional",
    "OpenCC",
    "Taiwan",
    "Hong Kong",
    "简繁转换",
    "繁简转换",
    "简体转繁体",
    "繁体转简体",
    "繁簡轉換",
    "簡體轉繁體",
    "繁體轉簡體",
  ],
})
