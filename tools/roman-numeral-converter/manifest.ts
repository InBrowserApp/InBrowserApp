import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "misc",
  relatedGroups: ["number-notation"],
  relatedTools: ["chinese-uppercase-number-converter", "number-base-converter"],
  icon: "binary",
  tags: [
    "roman numeral",
    "arabic number",
    "number converter",
    "history",
    "education",
  ],
})
