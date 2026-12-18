import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "text",
  icon: "keyboard",
  relatedGroups: ["unicode-text"],
  relatedTools: [
    "emoji-picker",
    "html-entity-encoder-decoder",
    "unicode-escape-unescape",
    "ipa-keyboard",
  ],
  tags: [
    "special characters",
    "symbol picker",
    "copy and paste symbols",
    "character map",
    "Unicode code point",
    "check mark",
    "arrows",
    "math symbols",
    "currency symbols",
    "superscript",
    "punctuation",
  ],
})
