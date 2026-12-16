import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "web",
  icon: "columns-2",
  tags: [
    "CSS",
    "flexbox",
    "display flex",
    "justify-content",
    "align-items",
    "flex-wrap",
    "gap",
    "layout",
    "generator",
  ],
  relatedGroups: ["css-effects"],
  relatedTools: ["css-grid-generator", "css-clamp-calculator"],
})
