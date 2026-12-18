import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  secondaryCategories: ["developer"],
  icon: "table-2",
  relatedGroups: ["digital-logic"],
  relatedTools: [
    "karnaugh-map-solver",
    "logic-circuit-simulator",
    "equation-editor",
  ],
  tags: [
    "truth table generator",
    "truth table calculator",
    "propositional logic",
    "Boolean expression",
    "logical operators",
    "tautology",
    "contradiction",
    "logical equivalence",
    "implication",
    "XOR",
  ],
})
