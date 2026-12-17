import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "text",
  secondaryCategories: ["diagram"],
  icon: "text",
  relatedGroups: ["text-analysis"],
  relatedTools: [
    "text-statistics",
    "bar-chart-maker",
    "find-and-replace-text",
    "rich-text-cleaner",
  ],
  tags: [
    "word cloud generator",
    "word cloud maker",
    "tag cloud",
    "word frequency",
    "word counts",
    "survey responses",
    "stop words",
    "text visualization",
  ],
})
