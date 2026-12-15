import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  relatedGroups: ["numeric-calculations"],
  relatedTools: ["gcd-lcm-calculator", "fraction-calculator"],
  icon: "network",
  tags: [
    "prime factors",
    "prime decomposition",
    "factorization",
    "factorisation",
    "divisors",
    "prime number",
    "factor tree",
  ],
})
