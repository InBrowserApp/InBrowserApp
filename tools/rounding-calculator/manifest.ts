import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  relatedGroups: ["numeric-calculations"],
  relatedTools: [
    "significant-figures-calculator",
    "scientific-notation-converter",
    "fraction-calculator",
  ],
  icon: "hash",
  tags: [
    "round numbers",
    "decimal places",
    "nearest multiple",
    "rounding calculator",
    "round to nearest integer",
    "round up",
    "round down",
    "ceiling",
    "floor",
    "half even",
    "banker's rounding",
    "truncate decimals",
    "batch rounding",
  ],
})
