import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  relatedGroups: ["number-notation"],
  relatedTools: [
    "chinese-uppercase-number-converter",
    "roman-numeral-converter",
    "number-extractor",
  ],
  icon: "languages",
  tags: [
    "number to words",
    "English numbers",
    "amount in words",
    "US check writing",
    "dollars and cents",
    "British English",
    "spell numbers",
  ],
})
