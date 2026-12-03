import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  secondaryCategories: ["text"],
  relatedGroups: ["math-notation"],
  relatedTools: ["latex-to-mathml-converter", "latex-previewer"],
  icon: "calculator",
  tags: ["equation", "formula", "latex", "math", "png", "svg", "pdf"],
})
