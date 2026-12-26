import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "pdf",
  secondaryCategories: ["math"],
  icon: "ruler",
  relatedTools: [
    "online-ruler",
    "printer-test-page-generator",
    "feet-and-inches-calculator",
    "graph-paper-generator",
  ],
  tags: [
    "printable tape measure",
    "printable measuring tape",
    "paper ruler",
    "sewing tape measure",
    "metric ruler",
    "inch ruler",
    "actual size PDF",
  ],
})
