import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  icon: "waves-ladder",
  relatedTools: [
    "pool-volume-calculator",
    "electricity-cost-calculator",
    "pipe-flow-rate-calculator",
    "pool-salt-calculator",
  ],
  tags: [
    "pool pump run time calculator",
    "pool turnover time",
    "pool pump runtime",
    "swimming pool circulation",
    "variable speed pump",
    "filtration time",
    "GPM",
    "pool timer",
  ],
})
