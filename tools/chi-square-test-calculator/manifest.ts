import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  icon: "table-2",
  relatedGroups: ["data-statistics"],
  relatedTools: [
    "ab-test-significance-calculator",
    "two-sample-t-test-calculator",
    "probability-distribution-calculator",
  ],
  tags: [
    "chi-square test",
    "chi squared",
    "Pearson chi-square",
    "χ²",
    "contingency table",
    "test of independence",
    "Cramér's V",
    "p-value",
    "expected frequencies",
  ],
})
