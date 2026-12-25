import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  secondaryCategories: ["web"],
  icon: "goal",
  relatedGroups: ["pricing-calculations"],
  relatedTools: [
    "ctr-calculator",
    "cpm-calculator",
    "roas-calculator",
    "ab-test-significance-calculator",
  ],
  tags: [
    "CPC calculator",
    "CPA calculator",
    "cost per click",
    "cost per action",
    "cost per acquisition",
    "conversion rate",
    "ad spend",
    "campaign performance",
  ],
})
