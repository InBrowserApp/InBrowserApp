import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "finance",
  icon: "chart-line",
  relatedGroups: ["interest-calculations"],
  relatedTools: [
    "cagr-calculator",
    "xirr-calculator",
    "stock-profit-calculator",
    "roas-calculator",
  ],
  tags: [
    "return on investment",
    "ROI calculator",
    "investment return",
    "ROI formula",
    "net gain",
    "net loss",
    "break-even value",
    "investment fees",
  ],
})
