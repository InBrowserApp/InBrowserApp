import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  relatedGroups: ["number-notation"],
  relatedTools: ["roman-numeral-converter"],
  icon: "binary",
  tags: ["converter", "number", "chinese", "uppercase", "currency", "rmb"],
})
