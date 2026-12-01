import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "web",
  icon: "layout-grid",
  tags: ["css", "grid", "layout", "html", "responsive", "generator"],
  relatedGroups: ["css-effects"],
  relatedTools: ["css-gradient-generator", "css-box-shadow-generator"],
})
