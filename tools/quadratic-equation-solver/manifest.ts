import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  relatedGroups: ["numeric-calculations"],
  relatedTools: ["dynamic-geometry", "equation-editor", "fraction-calculator"],
  icon: "calculator",
  tags: [
    "quadratic formula",
    "quadratic equation",
    "discriminant",
    "parabola",
    "complex roots",
    "second degree equation",
    "polynomial roots",
  ],
})
