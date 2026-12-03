import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  secondaryCategories: ["text"],
  relatedGroups: ["math-notation"],
  relatedTools: ["latex-previewer", "markdown-previewer"],
  icon: "calculator",
  tags: ["latex", "tex", "mathml", "formula", "equation", "mathematics", "xml"],
})
