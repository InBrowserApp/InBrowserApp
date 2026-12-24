import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  secondaryCategories: ["math"],
  icon: "atom",
  relatedTools: [
    "scientific-calculator",
    "scientific-notation-converter",
    "periodic-table",
    "unit-converter",
  ],
  tags: [
    "half-life calculator",
    "half life",
    "exponential decay",
    "radioactive decay",
    "decay constant",
    "mean lifetime",
    "remaining amount",
  ],
})
