import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  icon: "table-2",
  relatedGroups: ["data-statistics"],
  relatedTools: [
    "fishers-exact-test-calculator",
    "chi-square-test-calculator",
    "confusion-matrix-calculator",
    "paired-t-test-calculator",
  ],
  tags: [
    "McNemar's test",
    "exact McNemar test",
    "matched pairs",
    "paired proportions",
    "binary outcomes",
    "before and after",
    "discordant pairs",
    "2x2 contingency table",
    "binomial test",
  ],
})
