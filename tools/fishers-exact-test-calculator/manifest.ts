import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  icon: "table-2",
  relatedGroups: ["data-statistics"],
  relatedTools: [
    "chi-square-test-calculator",
    "ab-test-significance-calculator",
    "probability-distribution-calculator",
  ],
  tags: [
    "Fisher exact test",
    "2x2 contingency table",
    "odds ratio",
    "p-value",
    "hypergeometric distribution",
    "small samples",
  ],
})
