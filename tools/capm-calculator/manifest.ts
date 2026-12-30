import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "finance",
  icon: "chart-line",
  relatedGroups: ["interest-calculations"],
  relatedTools: [
    "wacc-calculator",
    "dcf-calculator",
    "npv-calculator",
    "sharpe-ratio-calculator",
  ],
  tags: [
    "CAPM",
    "capital asset pricing model",
    "cost of equity",
    "required return",
    "beta",
    "risk-free rate",
    "market risk premium",
    "expected market return",
  ],
})
