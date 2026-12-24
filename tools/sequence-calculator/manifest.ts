import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  icon: "list-ordered",
  tags: [
    "arithmetic sequence",
    "geometric sequence",
    "arithmetic progression",
    "geometric progression",
    "nth term",
    "finite series",
    "sum of terms",
    "common ratio",
    "common difference",
  ],
  relatedGroups: ["numeric-calculations"],
  relatedTools: [
    "fraction-calculator",
    "scientific-calculator",
    "compound-interest-calculator",
  ],
})
