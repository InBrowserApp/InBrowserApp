import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "science",
  icon: "paw-print",
  tags: [
    "pet food dry matter calculator",
    "dry matter basis",
    "as fed to dry matter",
    "dog food comparison",
    "cat food comparison",
    "guaranteed analysis",
    "wet food",
    "kibble",
    "crude protein",
  ],
  relatedTools: [
    "percentage-calculator",
    "unit-price-calculator",
    "ratio-calculator",
  ],
})
