import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "web",
  icon: "calculator",
  tags: ["css", "selectors", "specificity", "cascade", "calculator"],
  relatedGroups: ["css-effects"],
  relatedTools: ["css-grid-generator", "css-clamp-calculator"],
})
