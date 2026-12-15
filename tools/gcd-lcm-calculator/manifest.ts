import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  relatedGroups: ["numeric-calculations"],
  relatedTools: ["fraction-calculator", "aspect-ratio-calculator"],
  icon: "divide",
  tags: [
    "gcd",
    "lcm",
    "gcf",
    "hcf",
    "greatest common divisor",
    "greatest common factor",
    "highest common factor",
    "least common multiple",
    "lowest common multiple",
    "common denominator",
    "Euclidean algorithm",
  ],
})
