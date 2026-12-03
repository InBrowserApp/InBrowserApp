import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  secondaryCategories: ["science"],
  icon: "network",
  tags: [
    "digital logic",
    "logic gates",
    "combinational circuit",
    "half adder",
    "full adder",
    "simulation",
  ],
  relatedGroups: ["digital-logic"],
  relatedTools: [
    "karnaugh-map-solver",
    "timing-diagram-editor",
    "number-base-converter",
  ],
})
