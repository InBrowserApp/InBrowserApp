import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "misc",
  relatedGroups: ["math-calculators"],
  relatedTools: ["fraction-calculator", "linear-regression-calculator"],
  icon: "layout-grid",
  tags: [
    "matrix calculator",
    "matrix multiplication",
    "determinant",
    "inverse matrix",
    "matrix rank",
    "rref",
    "linear algebra",
  ],
})
