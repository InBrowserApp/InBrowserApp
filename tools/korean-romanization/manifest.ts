import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "text",
  relatedTools: ["chinese-to-pinyin", "slug-generator"],
  icon: "languages",
  tags: [
    "korean",
    "hangul",
    "romanization",
    "revised romanization",
    "pronunciation",
    "transliteration",
    "한글",
    "로마자 표기",
    "韩语罗马音",
    "韓文羅馬字",
    "韓国語 ローマ字",
  ],
})
