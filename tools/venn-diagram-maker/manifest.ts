import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "diagram",
  secondaryCategories: ["math", "text"],
  icon: "blend",
  relatedTools: ["list-comparer", "bar-chart-maker", "pie-chart-maker"],
  tags: [
    "venn diagram maker",
    "venn diagram generator",
    "two sets",
    "three sets",
    "compare lists",
    "set intersection",
    "union",
    "overlap",
    "PNG",
    "SVG",
  ],
})
