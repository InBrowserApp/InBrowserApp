import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  icon: "radius",
  relatedGroups: ["numeric-calculations"],
  relatedTools: [
    "quadratic-equation-solver",
    "unit-circle",
    "fraction-calculator",
    "vector-calculator",
  ],
  tags: [
    "complex number calculator",
    "imaginary numbers",
    "complex conjugate",
    "modulus",
    "argument",
    "polar form",
    "rectangular form",
    "complex plane",
    "complex division",
  ],
})
