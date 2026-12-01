import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "web",
  icon: "ruler",
  tags: ["css", "px", "rem", "em", "length", "typography", "converter"],
  relatedGroups: ["css-sizing"],
  relatedTools: ["css-clamp-calculator", "unit-converter"],
})
