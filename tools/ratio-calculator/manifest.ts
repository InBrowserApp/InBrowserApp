import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  relatedGroups: ["numeric-calculations"],
  relatedTools: [
    "fraction-calculator",
    "gcd-lcm-calculator",
    "aspect-ratio-calculator",
  ],
  icon: "scale",
  tags: [
    "simplify ratios",
    "equivalent ratios",
    "proportion calculator",
    "solve for x",
    "cross multiplication",
    "missing value",
    "recipe scaling",
    "ratio simplifier",
  ],
})
