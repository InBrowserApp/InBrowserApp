import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "misc",
  relatedGroups: ["number-notation"],
  relatedTools: ["roman-numeral-converter", "number-base-converter"],
  icon: "binary",
  tags: ["converter", "number", "chinese", "uppercase", "currency", "rmb"],
})
