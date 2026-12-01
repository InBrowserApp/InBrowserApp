import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "text",
  relatedGroups: ["japanese-text-tools"],
  relatedTools: ["unicode-normalizer"],
  icon: "languages",
  tags: [
    "japanese",
    "kana",
    "romaji",
    "hiragana",
    "katakana",
    "hepburn",
    "transliteration",
  ],
})
