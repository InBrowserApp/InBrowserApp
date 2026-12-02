import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "text",
  icon: "layers",
  relatedGroups: ["japanese-text-tools"],
  relatedTools: [
    "kana-romaji-converter",
    "chinese-handwriting-worksheet-generator",
  ],
  tags: [
    "japanese",
    "kana",
    "hiragana",
    "katakana",
    "romaji",
    "flashcards",
    "printable",
    "ひらがな",
    "カタカナ",
    "仮名",
  ],
})
