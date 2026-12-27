import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  secondaryCategories: ["developer"],
  icon: "table-2",
  relatedGroups: ["data-statistics"],
  tags: [
    "confusion matrix",
    "classification metrics",
    "precision and recall",
    "F1 score",
    "sensitivity and specificity",
    "false positive rate",
    "balanced accuracy",
    "machine learning",
  ],
  relatedTools: [
    "bayes-theorem-calculator",
    "chi-square-test-calculator",
    "fishers-exact-test-calculator",
    "percentage-calculator",
  ],
})
