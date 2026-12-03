import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  relatedTools: ["linear-regression-calculator", "equation-editor"],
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
