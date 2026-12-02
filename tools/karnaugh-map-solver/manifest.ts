import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "layout-grid",
  tags: [
    "Karnaugh map",
    "K-map",
    "truth table",
    "Boolean algebra",
    "logic minimization",
    "SOP",
    "POS",
  ],
  relatedGroups: ["electronics-design"],
  relatedTools: ["logic-circuit-simulator"],
})
