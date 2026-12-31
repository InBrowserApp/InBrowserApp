import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  icon: "bike",
  tags: [
    "bike chain length calculator",
    "bicycle chain size",
    "chain link count",
    "chainstay length",
    "chainring",
    "cassette",
    "derailleur",
    "quick link",
  ],
  relatedTools: [
    "bike-gear-calculator",
    "spoke-length-calculator",
    "belt-length-calculator",
    "unit-converter",
  ],
})
