import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  relatedGroups: ["interest-calculations"],
  icon: "chart-pie",
  relatedTools: [
    "compound-interest-calculator",
    "retirement-calculator",
    "inflation-calculator",
  ],
  tags: [
    "expense ratio calculator",
    "ETF fees",
    "fund fees",
    "mutual funds",
    "investment costs",
    "total expense ratio",
    "TER",
    "index funds",
  ],
})
