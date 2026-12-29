import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "finance",
  icon: "chart-line",
  tags: [
    "Sharpe ratio",
    "risk adjusted return",
    "annualized Sharpe ratio",
    "excess return",
    "portfolio volatility",
    "risk free rate",
    "monthly returns",
    "sample standard deviation",
  ],
  relatedTools: [
    "cagr-calculator",
    "portfolio-rebalancing-calculator",
    "stock-profit-calculator",
  ],
})
