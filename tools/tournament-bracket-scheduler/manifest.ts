import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "misc",
  icon: "list-tree",
  tags: [
    "tournament bracket generator",
    "tournament schedule maker",
    "single elimination bracket",
    "round robin schedule generator",
    "knockout bracket",
    "fixture generator",
    "match schedule csv",
  ],
  relatedGroups: ["sports-diagrams"],
})
