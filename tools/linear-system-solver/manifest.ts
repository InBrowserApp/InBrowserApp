import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  relatedGroups: ["numeric-calculations"],
  relatedTools: [
    "matrix-calculator",
    "quadratic-equation-solver",
    "fraction-calculator",
    "equation-editor",
  ],
  icon: "calculator",
  tags: [
    "system of equations calculator",
    "linear system solver",
    "simultaneous equations",
    "2x2",
    "3x3",
    "Gauss-Jordan elimination",
    "linear equations",
    "augmented matrix",
  ],
})
